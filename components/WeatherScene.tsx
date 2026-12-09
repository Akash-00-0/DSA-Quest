"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { zones, zoneForWorld } from "@/lib/zones";
import styles from "./WeatherScene.module.css";

type SkyClock = {
  period: "dawn" | "day" | "dusk" | "night";
  label: string;
};

type SceneController = {
  setZone: (zone: number) => void;
  dispose: () => void;
};

// Distance between neighbouring world islands and the full voyage from World 1 to World 20.
const WORLD_SPACING = 18;
const TRACK = WORLD_SPACING * 19;
const SIDE_ISLANDS = 10;
const WORLD_SIZE = 0.75;

type WorldState = "open" | "complete" | "locked" | "hidden";

function worldZ(index: number, count: number) {
  return 1 - index * (TRACK / Math.max(count - 1, 1));
}

// Worlds alternate left/right of the camera path; narrow screens pull them inward and shrink them.
function worldSpot(index: number, aspect: number) {
  const side = index % 2 ? 1 : -1;
  return {
    x: side * 6 * Math.max(Math.min(1, aspect), 0.42),
    scale: WORLD_SIZE * Math.max(0.5, Math.min(1, aspect * 1.05)),
  };
}

function setMapCamera(camera: THREE.PerspectiveCamera, travel: number, bob: number) {
  // Looking down at the water keeps the horizon near the top of the map.
  camera.position.set(0, 13 + bob, 25 - travel * TRACK);
  camera.lookAt(0, bob * 0.4, camera.position.z - 42);
}

function mapStops(map: HTMLElement) {
  return [...map.querySelectorAll<HTMLElement>("[data-world]")]
    .sort((a, b) => Number(a.dataset.world) - Number(b.dataset.world));
}

function zoneForTravel(travel: number, count: number) {
  return zoneForWorld(Math.round(travel * Math.max(count - 1, 0)) + 1);
}

function travelFromScroll(map: HTMLElement) {
  // World 1 sits at the bottom, so scrolling up sails forward.
  const range = map.scrollHeight - map.clientHeight;
  return range > 0 ? THREE.MathUtils.clamp(1 - map.scrollTop / range, 0, 1) : 0;
}

const projected = new THREE.Vector3();
const projectedCenter = new THREE.Vector3();

/** Pins each world's HTML signboard to the shore of its 3D island. */
function placeSigns(stops: HTMLElement[], camera: THREE.PerspectiveCamera, width: number, height: number) {
  camera.updateMatrixWorld();
  stops.forEach((stop, index) => {
    const { x, scale } = worldSpot(index, camera.aspect);
    const z = worldZ(index, stops.length);
    const distance = camera.position.z - z;
    projectedCenter.set(x, 0, z).project(camera);
    projected.set(x + 5 * scale, 0, z).project(camera);
    const islandWidth = Math.abs(projected.x - projectedCenter.x) * width;
    projected.set(x, 0, z + 3.9 * scale).project(camera);
    const fade = distance < 4 ? 0 : 1 - THREE.MathUtils.smoothstep(distance, 52, 72);
    stop.style.transform = `translate3d(${((projected.x + 1) / 2 * width).toFixed(1)}px, ${((1 - projected.y) / 2 * height).toFixed(1)}px, 0)`;
    stop.style.setProperty("--island-w", `${islandWidth.toFixed(1)}px`);
    stop.style.setProperty("--sign-scale", THREE.MathUtils.clamp(islandWidth / 260, 0.7, 1).toFixed(3));
    stop.style.opacity = fade.toFixed(3);
    stop.style.visibility = fade < 0.03 ? "hidden" : "";
    stop.style.zIndex = String(1000 - Math.round(distance));
    stop.dataset.placed = "";
  });
}

/** Without WebGL the voyage still works: signboards follow the same camera over a static sky. */
function createStaticVoyage(map: HTMLElement, onWeather: (zone: number) => void): SceneController {
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 230);
  const stops = mapStops(map);
  let zone = -1;
  function update() {
    camera.aspect = innerWidth / Math.max(innerHeight, 1);
    camera.updateProjectionMatrix();
    const travel = travelFromScroll(map);
    setMapCamera(camera, travel, 0);
    placeSigns(stops, camera, innerWidth, innerHeight);
    const next = zoneForTravel(travel, stops.length);
    if (next !== zone) onWeather(zone = next);
  }
  map.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
  return {
    setZone: () => {},
    dispose() {
      map.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    },
  };
}

function getLocalSky() {
  const date = new Date();
  const hours = date.getHours() + date.getMinutes() / 60;
  const period: SkyClock["period"] = hours < 6 || hours >= 19
    ? "night" : hours < 8 ? "dawn" : hours >= 17 ? "dusk" : "day";
  return {
    period,
    label: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    daylight: THREE.MathUtils.smoothstep(hours, 6, 8) * (1 - THREE.MathUtils.smoothstep(hours, 17, 19)),
  };
}

function seeded(start: number) {
  let seed = start;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function paint(geometry: THREE.BufferGeometry, from: string, to = from, axis: "x" | "y" = "y") {
  const a = new THREE.Color(from);
  const b = new THREE.Color(to);
  const position = geometry.attributes.position;
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const min = box.min[axis];
  const span = Math.max(box.max[axis] - min, 0.0001);
  const colors = new Float32Array(position.count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    const value = axis === "x" ? position.getX(i) : position.getY(i);
    color.copy(a).lerp(b, (value - min) / span).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function createFrond(length: number) {
  const segments = 16;
  const geometry = new THREE.PlaneGeometry(1, 1, segments, 2);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const base = new THREE.Color("#245c35");
  const tip = new THREE.Color("#6cb552");
  const color = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i) + 0.5;
    const v = position.getY(i);
    const edge = Math.abs(v) > 0.25;
    const column = Math.round(u * segments);
    let width = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08)), 0.55) * 0.55;
    // Alternating short edge vertices create separate leaflets.
    if (edge && column % 2 === 1) width *= 0.35;
    const droop = Math.sin(u * Math.PI * 0.55) * 0.7 - u * u * 1.45 * (length / 2.4);
    position.setXYZ(i, u * length - (edge ? 0.18 : 0), droop + (edge ? -0.16 : 0.04), v * 2 * width);
    color.copy(base).lerp(tip, u * 0.9).multiplyScalar(edge ? 0.86 : 1).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function createPalmGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.15, 2.5, 0),
    new THREE.Vector3(1.15, 4.4, 0),
  );
  const segments = 10;
  for (let i = 0; i < segments; i++) {
    const start = curve.getPoint(i / segments);
    const end = curve.getPoint((i + 1) / segments);
    const radius = 0.25 - (i / segments) * 0.12;
    const segment = new THREE.CylinderGeometry(radius * 0.85, radius, start.distanceTo(end) * 1.04, 8, 1);
    segment.applyMatrix4(new THREE.Matrix4().compose(
      start.clone().add(end).multiplyScalar(0.5),
      new THREE.Quaternion().setFromUnitVectors(up, end.clone().sub(start).normalize()),
      new THREE.Vector3(1, 1, 1),
    ));
    parts.push(paint(segment, i % 2 ? "#7b5b3a" : "#a6845a", i % 2 ? "#8d6a45" : "#b8956a"));
  }
  const top = curve.getPoint(1);
  for (let i = 0; i < 4; i++) {
    const coconut = new THREE.SphereGeometry(0.17, 8, 6);
    coconut.translate(top.x + Math.cos(i * 1.7) * 0.22, top.y - 0.22, top.z + Math.sin(i * 1.7) * 0.22);
    parts.push(paint(coconut, "#4c331b", "#6b4a29"));
  }
  const fronds = 10;
  for (let i = 0; i < fronds; i++) {
    const frond = createFrond(2.3 + (i % 3) * 0.35);
    frond.rotateZ(0.12 + (i % 2) * 0.18);
    frond.rotateY((i / fronds) * Math.PI * 2 + Math.sin(i * 3.1) * 0.2);
    frond.translate(top.x, top.y, top.z);
    parts.push(frond);
  }
  const merged = mergeGeometries(parts);
  parts.forEach((part) => part.dispose());
  return merged;
}

function createRockyGeometry(detail: number, roughness: number, seed: number) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    vertex.fromBufferAttribute(position, i);
    const noise = Math.sin(vertex.x * 3.1 + seed) * Math.cos(vertex.z * 2.7 - seed) + Math.sin(vertex.y * 4.3 + seed * 2) * 0.5;
    vertex.multiplyScalar(1 + noise * roughness);
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function createPuffTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const random = seeded(42);
  if (context) {
    const blob = (x: number, y: number, radius: number, alpha: number) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
      gradient.addColorStop(0.55, `rgba(255,255,255,${alpha * 0.45})`);
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 128, 128);
    };
    blob(64, 66, 50, 0.55);
    for (let i = 0; i < 14; i++) {
      const angle = random() * Math.PI * 2;
      const distance = random() * 24;
      blob(64 + Math.cos(angle) * distance, 64 + Math.sin(angle) * distance * 0.8, 12 + random() * 16, 0.35);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createScene(
  host: HTMLDivElement,
  options: { map?: HTMLElement; zone: number },
  onWeather: (zone: number) => void,
  onUnavailable: () => void,
): SceneController {
  const { map } = options;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  } catch (error) {
    console.error("DSA Quest: WebGL weather could not start.", error);
    onUnavailable();
    return map ? createStaticVoyage(map, onWeather) : { setZone: () => {}, dispose: () => {} };
  }

  host.appendChild(renderer.domElement);
  renderer.setClearColor("#10283f");
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2("#a6ccd1", 0.007);
  const stormColor = new THREE.Color("#172438");
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 230);
  camera.position.set(0, 9, 25);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const random = seeded(1234);
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let targetZone = Math.max(0, Math.min(3, options.zone));
  let zone = targetZone;
  let targetTravel = targetZone / 3;
  let travel = targetTravel;
  let horizontalScale = 1;
  let viewWidth = 1;
  let viewHeight = 1;
  let staticVoyage: SceneController | null = null;
  let daylight = 1;
  let failed = false;
  let disposed = false;

  // Everything that should stay at a fixed distance from the camera.
  const rig = new THREE.Group();
  scene.add(rig);

  const skyUniforms = {
    uDay: { value: 1 },
    uStorm: { value: 0 },
    uFlash: { value: 0 },
  };
  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vPosition;
      void main() {
        vPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vPosition;
      uniform float uDay;
      uniform float uStorm;
      uniform float uFlash;
      void main() {
        float height = smoothstep(-0.15, 0.8, normalize(vPosition).y);
        vec3 night = mix(vec3(0.08, 0.15, 0.25), vec3(0.008, 0.02, 0.07), height);
        vec3 day = mix(vec3(0.78, 0.88, 0.88), vec3(0.16, 0.46, 0.68), height);
        vec3 color = mix(night, day, uDay);
        float twilight = 1.0 - abs(uDay * 2.0 - 1.0);
        color += vec3(0.32, 0.1, 0.02) * twilight * (1.0 - height);
        color = mix(color, vec3(0.09, 0.13, 0.2), uStorm * 0.7);
        color += vec3(0.35, 0.4, 0.6) * uFlash;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
  rig.add(new THREE.Mesh(new THREE.SphereGeometry(170, 32, 20), skyMaterial));

  const stops = map ? mapStops(map) : [];
  const islandData = [
    ...Array.from({ length: SIDE_ISLANDS }, (_, i) => {
      const z = 4 - i * ((TRACK + 160) / SIDE_ISLANDS) - random() * 5;
      return {
        x: (i % 2 ? 1 : -1) * (21 + random() * 9),
        z,
        size: 0.75 + random() * 0.6,
        rotation: random() * Math.PI * 2,
        peak: z < -TRACK * 0.5 || random() < 0.2,
        world: -1,
      };
    }),
    // The map's world islands sit on the camera path, in the water like the scenery.
    ...stops.map((_, k) => ({
      x: 0,
      z: worldZ(k, stops.length),
      size: WORLD_SIZE,
      rotation: -0.4 + random() * 0.8,
      peak: zoneForWorld(k + 1) === 3,
      world: k,
    })),
  ];
  const islandCount = islandData.length;

  const islandUniforms = Array.from({ length: islandCount }, () => new THREE.Vector3());
  const oceanUniforms = {
    uTime: { value: 0 },
    uDay: { value: 1 },
    uStorm: { value: 0 },
    uFlash: { value: 0 },
    uSunX: { value: 23 },
    uFogColor: { value: fog.color },
    uIslands: { value: islandUniforms },
  };
  const oceanMaterial = new THREE.ShaderMaterial({
    defines: { ISLANDS: islandCount },
    uniforms: oceanUniforms,
    vertexShader: `
      uniform float uTime;
      uniform float uStorm;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        float waves = sin(world.x * 0.5 + uTime) * cos(world.z * 0.35 + uTime * 0.6)
                    + sin(world.z * 0.9 - uTime * 1.2) * 0.35
                    + sin((world.x + world.z) * 1.7 + uTime * 1.9) * 0.12;
        world.y += waves * (0.18 + uStorm * 0.32);
        vWorld = world.xyz;
        vWave = waves;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uDay;
      uniform float uStorm;
      uniform float uFlash;
      uniform float uSunX;
      uniform vec3 uFogColor;
      uniform vec3 uIslands[ISLANDS];
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 deep = mix(vec3(0.012, 0.05, 0.1), vec3(0.02, 0.3, 0.38), uDay);
        vec3 lagoon = mix(vec3(0.03, 0.14, 0.16), vec3(0.2, 0.72, 0.66), uDay);
        float shallow = 0.0;
        float foam = 0.0;
        for (int i = 0; i < ISLANDS; i++) {
          vec3 island = uIslands[i];
          float edge = length(vWorld.xz - island.xy) - island.z;
          shallow = max(shallow, 1.0 - smoothstep(-0.5, 5.5, edge));
          float ring = 0.35 + sin(uTime * 1.4 + float(i)) * 0.25;
          foam = max(foam, 1.0 - smoothstep(0.0, 0.45, abs(edge - ring)));
        }
        vec3 base = mix(deep, lagoon, shallow * (1.0 - uStorm * 0.5));
        base = mix(base, vec3(0.04, 0.11, 0.16), uStorm * 0.55);
        float ripple = pow(max(0.0, sin(vWorld.z * 3.2 + sin(vWorld.x * 1.8) + uTime)), 14.0);
        float distanceToCamera = length(vWorld.xz - cameraPosition.xz);
        float reflection = exp(-pow((vWorld.x - uSunX) / (3.0 + distanceToCamera * 0.12), 2.0));
        base += vec3(0.4, 0.7, 0.7) * ripple * (0.06 + reflection * 0.3 * (1.0 - uStorm * 0.7));
        base += vec3(0.04, 0.12, 0.12) * vWave;
        base += vec3(0.85, 0.92, 0.9) * foam * (0.35 + uDay * 0.45);
        base += vec3(0.2, 0.35, 0.55) * uFlash;
        float haze = smoothstep(40.0 - uStorm * 15.0, 140.0 - uStorm * 50.0, distanceToCamera);
        gl_FragColor = vec4(mix(base, uFogColor, haze), 1.0);
      }
    `,
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(320, 280, 120, 100), oceanMaterial);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.z = -95;
  rig.add(ocean);

  const ambient = new THREE.HemisphereLight("#cfe9ff", "#1d4a3f", 2);
  const sunlight = new THREE.DirectionalLight("#ffe0ae", 3);
  sunlight.position.set(20, 35, -40);
  scene.add(ambient, sunlight);

  // Billboarded puffs batched into one draw call form soft, volumetric-looking clouds.
  const puffTexture = createPuffTexture();
  const cloudUniforms = {
    uMap: { value: puffTexture },
    uTime: { value: 0 },
    uCoverage: { value: 0.4 },
    uLower: { value: 0 },
    uLit: { value: new THREE.Color("#ffffff") },
    uShadow: { value: new THREE.Color("#9fb0c2") },
    uFlash: { value: 0 },
    uFogColor: { value: fog.color },
    uFogDensity: { value: fog.density },
  };
  const cloudMaterial = new THREE.ShaderMaterial({
    uniforms: cloudUniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute float aShade;
      attribute float aThreshold;
      attribute float aRotation;
      attribute float aPhase;
      uniform float uTime;
      uniform float uCoverage;
      uniform float uLower;
      varying vec2 vUv;
      varying float vShade;
      varying float vAlpha;
      varying float vDepth;
      void main() {
        vec3 center = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        center.x += sin(uTime * 0.04 + aPhase) * 7.0;
        center.y -= uLower;
        float size = length(instanceMatrix[0].xyz);
        vec4 view = viewMatrix * vec4(center, 1.0);
        view.xy += position.xy * size;
        float c = cos(aRotation);
        float s = sin(aRotation);
        vUv = mat2(c, -s, s, c) * (uv - 0.5) + 0.5;
        vShade = aShade;
        vDepth = -view.z;
        vAlpha = smoothstep(aThreshold - 0.08, aThreshold + 0.08, uCoverage) * smoothstep(4.0, 14.0, vDepth);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uLit;
      uniform vec3 uShadow;
      uniform float uFlash;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying float vShade;
      varying float vAlpha;
      varying float vDepth;
      void main() {
        vec4 puff = texture2D(uMap, vUv);
        float alpha = puff.a * vAlpha;
        if (alpha < 0.01) discard;
        float light = clamp(vShade * 0.7 + (vUv.y - 0.35) * 0.7, 0.0, 1.0);
        vec3 color = mix(uShadow, uLit, light) + vec3(0.5, 0.6, 0.95) * uFlash;
        float fogAmount = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth);
        gl_FragColor = vec4(mix(color, uFogColor, fogAmount * 0.8), alpha * 0.92);
      }
    `,
  });
  const puffMatrices: THREE.Matrix4[] = [];
  const shades: number[] = [];
  const thresholds: number[] = [];
  const rotations: number[] = [];
  const phases: number[] = [];
  const cloudCount = 36;
  for (let i = 0; i < cloudCount; i++) {
    const center = new THREE.Vector3(
      (random() - 0.5) * 120,
      16 + random() * 9,
      12 - i * ((TRACK + 180) / cloudCount) - random() * 6,
    );
    const threshold = random() * 0.92;
    const phase = random() * 6;
    const puffs = 10 + Math.floor(random() * 6);
    const width = 7 + random() * 6;
    for (let j = 0; j < puffs; j++) {
      const across = (random() - 0.5) * 2;
      const height = random() * (1 - Math.abs(across) * 0.6) * 3.2;
      puffMatrices.push(new THREE.Matrix4().compose(
        center.clone().add(new THREE.Vector3(across * width, height, (random() - 0.5) * 5)),
        new THREE.Quaternion(),
        new THREE.Vector3().setScalar(5 + (1 - Math.abs(across)) * 4 + random() * 2),
      ));
      shades.push(height / 3.2);
      thresholds.push(threshold);
      rotations.push(random() * Math.PI * 2);
      phases.push(phase);
    }
  }
  const puffGeometry = new THREE.PlaneGeometry(1, 1);
  const puffTotal = puffMatrices.length;
  // Far puffs are drawn first so transparent layers blend back to front.
  const order = Array.from({ length: puffTotal }, (_, i) => puffTotal - 1 - i);
  puffGeometry.setAttribute("aShade", new THREE.InstancedBufferAttribute(new Float32Array(order.map((i) => shades[i])), 1));
  puffGeometry.setAttribute("aThreshold", new THREE.InstancedBufferAttribute(new Float32Array(order.map((i) => thresholds[i])), 1));
  puffGeometry.setAttribute("aRotation", new THREE.InstancedBufferAttribute(new Float32Array(order.map((i) => rotations[i])), 1));
  puffGeometry.setAttribute("aPhase", new THREE.InstancedBufferAttribute(new Float32Array(order.map((i) => phases[i])), 1));
  const clouds = new THREE.InstancedMesh(puffGeometry, cloudMaterial, puffTotal);
  order.forEach((source, index) => clouds.setMatrixAt(index, puffMatrices[source]));
  clouds.frustumCulled = false;
  clouds.renderOrder = 2;
  scene.add(clouds);

  // Instanced island scenery.
  const windUniforms = { uTime: { value: 0 }, uWind: { value: 0.2 } };
  const palmMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 });
  palmMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime;
    shader.uniforms.uWind = windUniforms.uWind;
    shader.vertexShader = `uniform float uTime;\nuniform float uWind;\n${shader.vertexShader}`.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      float bend = pow(max(position.y, 0.0) / 4.4, 2.0);
      float phase = 0.0;
      #ifdef USE_INSTANCING
        phase = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.21;
      #endif
      transformed.x += sin(uTime * (1.1 + uWind * 1.5) + phase) * bend * (0.1 + uWind * 0.55);
      transformed.z += cos(uTime * (0.8 + uWind) + phase) * bend * (0.05 + uWind * 0.25);`,
    );
  };

  type Part = { island: number; local: THREE.Matrix4 };
  const part = (island: number, position: THREE.Vector3, scale: THREE.Vector3, rotation = new THREE.Euler()) => ({
    island,
    local: new THREE.Matrix4().compose(position, new THREE.Quaternion().setFromEuler(rotation), scale),
  });
  const sandParts: Part[] = [];
  const grassParts: Part[] = [];
  const rockParts: Part[] = [];
  const bushParts: Part[] = [];
  const palmParts: Part[] = [];
  const peakParts: Part[] = [];
  const lanternParts: Part[] = [];
  const poleParts: Part[] = [];
  const flagParts: Part[] = [];
  islandData.forEach((island, i) => {
    sandParts.push(part(i, new THREE.Vector3(0, -0.35, 0), new THREE.Vector3(5.2, 1.3, 4.2)));
    grassParts.push(part(i, new THREE.Vector3((random() - 0.5) * 0.6, 0.3, (random() - 0.5) * 0.4), new THREE.Vector3(3.6, 1.5, 2.7)));
    for (let r = 0; r < 3; r++) {
      const angle = random() * Math.PI * 2;
      const size = 0.45 + random() * 0.5;
      rockParts.push(part(i, new THREE.Vector3(Math.cos(angle) * 4.5, 0.05, Math.sin(angle) * 3.6),
        new THREE.Vector3(size, size * 0.75, size), new THREE.Euler(random(), random() * 3, random())));
    }
    for (let b = 0; b < 4; b++) {
      const size = 0.55 + random() * 0.4;
      bushParts.push(part(i, new THREE.Vector3((random() - 0.5) * 4, 1.45, (random() - 0.5) * 2.4),
        new THREE.Vector3(size, size * 0.7, size)));
    }
    const palms = island.peak ? 2 : 2 + Math.floor(random() * 2);
    for (let p = 0; p < palms; p++) {
      const size = 0.85 + random() * 0.45;
      palmParts.push(part(i, new THREE.Vector3((p - (palms - 1) / 2) * 1.6 + (island.peak ? 1.4 : 0), 1.45, (random() - 0.5) * 1.4),
        new THREE.Vector3(size, size, size), new THREE.Euler(0, random() * Math.PI * 2, (random() - 0.5) * 0.2)));
    }
    if (island.peak) {
      const height = island.world >= 0 ? 4 + random() * 2 : 6 + random() * 5;
      peakParts.push(part(i, new THREE.Vector3(-1.1, height / 2 - 0.2, 0), new THREE.Vector3(2.7, height, 2.4),
        new THREE.Euler(0, random() * 3, 0)));
    }
    lanternParts.push(part(i, new THREE.Vector3(2.6, 1.15, 1.4), new THREE.Vector3(0.2, 0.2, 0.2)));
    if (island.world >= 0) {
      poleParts.push(part(i, new THREE.Vector3(1.3, 1.2, -0.5), new THREE.Vector3(1, 3.3, 1)));
      flagParts.push(part(i, new THREE.Vector3(1.3, 3.95, -0.5), new THREE.Vector3(1, 1, 1),
        new THREE.Euler(0, -island.rotation, 0)));
    }
  });

  const instanced = (geometry: THREE.BufferGeometry, material: THREE.Material, parts: Part[]) => {
    const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, parts };
  };
  const lanternMaterial = new THREE.MeshBasicMaterial({ color: "#ffc070", transparent: true });
  const flagMaterial = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 });
  flagMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime;
    shader.uniforms.uWind = windUniforms.uWind;
    shader.vertexShader = `uniform float uTime;\nuniform float uWind;\n${shader.vertexShader}`.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      transformed.z += sin(uTime * (3.0 + uWind * 4.0) - position.x * 4.0) * position.x * (0.12 + uWind * 0.2);`,
    );
  };
  const flagGeometry = new THREE.PlaneGeometry(1.4, 0.85, 8, 1).translate(0.7, 0, 0);
  const sceneryGroups = [
    instanced(createRockyGeometry(3, 0.06, 1), new THREE.MeshStandardMaterial({ color: "#e9d39a", roughness: 1, flatShading: true }), sandParts),
    instanced(createRockyGeometry(2, 0.1, 4), new THREE.MeshStandardMaterial({ color: "#4f9a5a", roughness: 1, flatShading: true }), grassParts),
    instanced(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: "#6d777b", roughness: 1, flatShading: true }), rockParts),
    instanced(createRockyGeometry(1, 0.12, 7), new THREE.MeshStandardMaterial({ color: "#2f7646", roughness: 1, flatShading: true }), bushParts),
    instanced(createPalmGeometry(), palmMaterial, palmParts),
    instanced(paint(new THREE.ConeGeometry(1, 1, 7, 3), "#4b5359", "#7d8790"), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }), peakParts),
    instanced(new THREE.SphereGeometry(1, 10, 8), lanternMaterial, lanternParts),
    instanced(new THREE.CylinderGeometry(0.06, 0.08, 1, 6).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: "#6b4a29", roughness: 1 }), poleParts),
    instanced(flagGeometry, flagMaterial, flagParts),
  ];
  const FLAGS = 8;

  // Locked worlds are greyed out and undiscovered ones are washed out by sea mist.
  const stateTints: Record<WorldState, THREE.Color> = {
    open: new THREE.Color(1, 1, 1),
    complete: new THREE.Color(1, 1, 1),
    locked: new THREE.Color(0.36, 0.4, 0.46),
    hidden: new THREE.Color(0.8, 0.86, 0.92),
  };
  function applyWorldStates() {
    const tint = new THREE.Color();
    sceneryGroups.forEach(({ mesh, parts }, group) => {
      if (!parts.length) return;
      parts.forEach((item, index) => {
        const world = islandData[item.island].world;
        tint.setRGB(1, 1, 1);
        if (world >= 0) {
          const stop = stops[world];
          const state = (stop.dataset.state as WorldState) ?? "open";
          if (group === FLAGS) tint.set(state === "hidden" ? "#e8eef2" : stop.dataset.color || "#ffffff");
          tint.multiply(stateTints[state] ?? stateTints.open);
        }
        mesh.setColorAt(index, tint);
      });
      mesh.instanceColor!.needsUpdate = true;
    });
    requestDraw();
  }

  function layoutIslands() {
    const islandMatrices = islandData.map((island, i) => {
      const spot = island.world >= 0 ? worldSpot(island.world, camera.aspect) : null;
      const x = spot ? spot.x : island.x * Math.max(horizontalScale, 0.75);
      const size = spot ? spot.scale : island.size;
      islandUniforms[i].set(x, island.z, 4.6 * size);
      return new THREE.Matrix4().compose(
        new THREE.Vector3(x, 0, island.z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, island.rotation, 0)),
        new THREE.Vector3().setScalar(size),
      );
    });
    const matrix = new THREE.Matrix4();
    sceneryGroups.forEach(({ mesh, parts }) => {
      parts.forEach((item, index) => {
        mesh.setMatrixAt(index, matrix.multiplyMatrices(islandMatrices[item.island], item.local));
      });
      mesh.instanceMatrix.needsUpdate = true;
    });
  }

  const celestialGeometry = new THREE.SphereGeometry(2.2, 32, 24);
  const sunMaterial = new THREE.MeshBasicMaterial({ color: "#fff1bd", fog: false, toneMapped: false });
  const moonMaterial = new THREE.MeshStandardMaterial({
    color: "#dce7f1", emissive: "#8096ac", emissiveIntensity: 0.5, roughness: 1, fog: false,
  });
  const sun = new THREE.Mesh(celestialGeometry, sunMaterial);
  const moon = new THREE.Mesh(celestialGeometry, moonMaterial);
  sun.position.set(23, 23, -70);
  moon.position.copy(sun.position);
  if (map) moon.position.y = 19;
  const craterMaterial = new THREE.MeshStandardMaterial({ color: "#9eafbf", roughness: 1, fog: false });
  const craterGeometry = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 9; i++) {
    const crater = new THREE.Mesh(craterGeometry, craterMaterial);
    const angle = i * 2.4;
    const radius = 0.4 + (i % 3) * 0.45;
    crater.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sqrt(4.84 - radius * radius));
    crater.scale.setScalar(0.14 + (i % 3) * 0.1);
    crater.scale.z = 0.15;
    moon.add(crater);
  }
  rig.add(sun, moon);

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const context = glowCanvas.getContext("2d");
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  if (context) {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#fff5caaa");
    gradient.addColorStop(0.3, "#ffdc7f44");
    gradient.addColorStop(1, "#ffdc7f00");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    glowTexture.needsUpdate = true;
  }
  const glowMaterial = new THREE.SpriteMaterial({
    map: glowTexture, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const glow = new THREE.Sprite(glowMaterial);
  glow.position.copy(sun.position);
  glow.scale.set(22, 22, 1);
  rig.add(glow);

  const starPositions = new Float32Array(600 * 3);
  for (let i = 0; i < 600; i++) {
    starPositions.set([(Math.random() - 0.5) * 220, 15 + Math.random() * 90, -90 - Math.random() * 45], i * 3);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMaterial = new THREE.PointsMaterial({ size: 0.18, color: "#dceaff", transparent: true, depthWrite: false, fog: false });
  rig.add(new THREE.Points(starGeometry, starMaterial));

  const dropCount = innerWidth < 640 ? 450 : 1100;
  const rainPositions = new Float32Array(dropCount * 6);
  for (let i = 0; i < dropCount; i++) {
    const offset = i * 6;
    rainPositions[offset] = (Math.random() - 0.5) * 70;
    rainPositions[offset + 1] = Math.random() * 35;
    rainPositions[offset + 2] = 15 - Math.random() * 75;
    rainPositions[offset + 3] = rainPositions[offset] - 0.18;
    rainPositions[offset + 4] = rainPositions[offset + 1] + 0.8;
    rainPositions[offset + 5] = rainPositions[offset + 2];
  }
  const rainGeometry = new THREE.BufferGeometry();
  rainGeometry.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
  const rainMaterial = new THREE.LineBasicMaterial({ color: "#c5e1f4", transparent: true, opacity: 0 });
  const rain = new THREE.LineSegments(rainGeometry, rainMaterial);
  rain.frustumCulled = false;
  rig.add(rain);

  const bolt = new THREE.Group();
  const boltMaterial = new THREE.MeshBasicMaterial({ color: "#d9eaff", fog: false });
  const haloMaterial = new THREE.MeshBasicMaterial({
    color: "#789cff", transparent: true, opacity: 0.18,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  });
  const boltPoints = Array.from({ length: 14 }, (_, i) =>
    new THREE.Vector3(Math.sin(i * 5.3) * 1.3, 20 - i * 1.35, 0));
  const paths = [boltPoints];
  for (const index of [3, 6, 8]) {
    const start = boltPoints[index];
    paths.push(Array.from({ length: 5 }, (_, i) =>
      new THREE.Vector3(start.x + i * (index % 2 ? -0.65 : 0.7), start.y - i * 0.9, Math.sin(i) * 0.3)));
  }
  for (const points of paths) {
    const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0);
    bolt.add(
      new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.045, 5, false), boltMaterial),
      new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.18, 5, false), haloMaterial),
    );
  }
  bolt.position.set(-16, 0, -22);
  bolt.visible = false;
  rig.add(bolt);
  const lightning = new THREE.PointLight("#b5d1ff", 0, 100, 1.4);
  lightning.position.set(-16, 12, -18);
  rig.add(lightning);
  let nextStrike = 4;
  let strikeTime = -10;
  let boltX = -16;

  function updateClock() {
    daylight = getLocalSky().daylight;
    requestDraw();
  }

  function updateWeather() {
    if (!map) return;
    targetTravel = travelFromScroll(map);
    const nearest = zoneForTravel(targetTravel, stops.length);
    if (nearest !== targetZone) {
      targetZone = nearest;
      onWeather(nearest);
    }
    if (staticVoyage) return;
    requestDraw();
  }

  function setZone(next: number) {
    if (map) return;
    targetZone = Math.max(0, Math.min(3, next));
    targetTravel = targetZone / 3;
    onWeather(targetZone);
    requestDraw();
  }

  const lit = new THREE.Color();
  const shadow = new THREE.Color();
  const warm = new THREE.Color("#ffc59a");
  const moonLit = new THREE.Color("#5d6c86");
  const stormLit = new THREE.Color("#6d7585");
  const stormShadow = new THREE.Color("#262c38");

  function render(now: number) {
    frame = 0;
    if (disposed || failed || document.hidden) return;
    const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
    previous = now;
    const still = motion.matches;
    if (!still) elapsed += delta;
    zone = still ? targetZone : THREE.MathUtils.damp(zone, targetZone, 2.2, delta);
    travel = still ? targetTravel : THREE.MathUtils.damp(travel, targetTravel, 3.5, delta);
    const storm = THREE.MathUtils.smoothstep(zone, 0.5, 3);
    const twilight = 1 - Math.abs(daylight * 2 - 1);

    const bob = still ? 0 : Math.sin(elapsed * 0.9) * (0.12 + storm * 0.25);
    if (map) {
      setMapCamera(camera, travel, bob);
    } else {
      camera.position.set(0, 9 + bob, 25 - travel * TRACK);
      camera.lookAt(0, 5 + bob * 0.4, camera.position.z - 50);
    }
    camera.rotation.z = still ? 0 : Math.sin(elapsed * 0.7) * (0.004 + storm * 0.012);
    rig.position.z = camera.position.z - 25;
    if (stops.length) placeSigns(stops, camera, viewWidth, viewHeight);
    if (Math.abs(Number(host.dataset.travel ?? -1) - travel) > 0.005) host.dataset.travel = travel.toFixed(2);

    skyUniforms.uDay.value = oceanUniforms.uDay.value = daylight;
    skyUniforms.uStorm.value = oceanUniforms.uStorm.value = storm;
    fog.color.setRGB(0.08 + daylight * 0.6, 0.15 + daylight * 0.66, 0.25 + daylight * 0.58);
    fog.color.lerp(stormColor, storm * 0.65);
    fog.density = 0.0075 + storm * 0.009;
    cloudUniforms.uFogDensity.value = fog.density;
    oceanUniforms.uTime.value = cloudUniforms.uTime.value = windUniforms.uTime.value = elapsed;
    windUniforms.uWind.value = 0.15 + storm * 0.85;
    ambient.intensity = 0.45 + daylight * 1.5;
    sunlight.intensity = (0.35 + daylight * 2.6) * (1 - storm * 0.6);
    sunlight.color.set(twilight > 0.5 ? "#ffc08a" : "#ffe6bd");

    lit.setRGB(1, 1, 1).lerp(warm, twilight * 0.6).lerp(moonLit, 1 - daylight).lerp(stormLit, storm * 0.8);
    shadow.setRGB(0.6, 0.67, 0.76).multiplyScalar(0.25 + daylight * 0.75).lerp(stormShadow, storm * 0.85);
    cloudUniforms.uLit.value.copy(lit);
    cloudUniforms.uShadow.value.copy(shadow);
    cloudUniforms.uCoverage.value = 0.32 + (zone / 3) * 0.72;
    cloudUniforms.uLower.value = storm * 4;

    sun.visible = daylight > 0.05;
    moon.visible = daylight <= 0.05;
    sun.position.y = glow.position.y = map
      ? (daylight > 0.05 ? 14.5 + daylight * 5 : 19)
      : (daylight > 0.05 ? 10 + daylight * 13 : 23);
    sunMaterial.color.set(daylight < 0.7 ? "#ffc69a" : "#fff1bd");
    oceanUniforms.uSunX.value = sun.position.x;
    glowMaterial.opacity = (1 - storm * 0.85) * (daylight > 0.05 ? 0.9 : 0.22);
    starMaterial.opacity = (1 - daylight) * (1 - storm * 0.9);
    lanternMaterial.opacity = THREE.MathUtils.clamp(1 - daylight * 1.6, 0, 1);
    sceneryGroups[6].mesh.visible = lanternMaterial.opacity > 0.02;

    rainMaterial.opacity = THREE.MathUtils.smoothstep(zone, 1, 2.8) * 0.5;
    rain.visible = rainMaterial.opacity > 0.01;
    if (rain.visible && !still) {
      const fall = delta * (18 + storm * 12);
      for (let i = 0; i < dropCount; i++) {
        const offset = i * 6;
        rainPositions[offset + 1] -= fall;
        rainPositions[offset + 4] -= fall;
        if (rainPositions[offset + 1] < -1) {
          rainPositions[offset + 1] = 34;
          rainPositions[offset + 4] = 34.8;
        }
      }
      rainGeometry.attributes.position.needsUpdate = true;
    }
    if (zone > 2.4 && !still && elapsed >= nextStrike) {
      strikeTime = elapsed;
      nextStrike = elapsed + 6 + Math.random() * 6;
      boltX = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 6);
    }
    const flash = !still && zone > 2.4 ? Math.max(0, 1 - (elapsed - strikeTime) / 0.32) : 0;
    bolt.visible = flash > 0;
    bolt.position.x = lightning.position.x = boltX * horizontalScale;
    lightning.intensity = flash * 90;
    oceanUniforms.uFlash.value = flash * 0.2;
    skyUniforms.uFlash.value = flash * 0.35;
    cloudUniforms.uFlash.value = flash * 0.6;
    host.dataset.lightning = bolt.visible ? "active" : "waiting";
    renderer.render(scene, camera);
    if (!still || Math.abs(travel - targetTravel) > 0.001) requestDraw();
  }

  function requestDraw() {
    if (!frame && !disposed && !failed && !document.hidden) frame = requestAnimationFrame(render);
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    viewWidth = width;
    viewHeight = height;
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 640 ? 1 : 1.5));
    renderer.setSize(width, height);
    camera.aspect = width / Math.max(height, 1);
    // Keep landmarks and lightning inside the narrower portrait frustum.
    horizontalScale = Math.min(1, camera.aspect);
    sun.position.x = moon.position.x = glow.position.x = 23 * horizontalScale;
    layoutIslands();
    camera.updateProjectionMatrix();
    updateWeather();
    requestDraw();
  }

  function onVisibility() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    if (!document.hidden) updateClock();
  }

  function onContextLost(event: Event) {
    event.preventDefault();
    failed = true;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    console.error("DSA Quest: WebGL context lost; using the static weather background.");
    onUnavailable();
    if (map) staticVoyage = createStaticVoyage(map, onWeather);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const stateObserver = new MutationObserver(applyWorldStates);
  if (map) {
    observer.observe(map);
    stateObserver.observe(map, { subtree: true, attributes: true, attributeFilter: ["data-state", "data-color"] });
    map.addEventListener("scroll", updateWeather, { passive: true });
  }
  applyWorldStates();
  document.addEventListener("visibilitychange", onVisibility);
  motion.addEventListener("change", requestDraw);
  renderer.domElement.addEventListener("webglcontextlost", onContextLost);
  onWeather(targetZone);
  updateClock();
  resize();
  const timer = setInterval(updateClock, 60_000);

  return {
    setZone,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      clearInterval(timer);
      observer.disconnect();
      stateObserver.disconnect();
      staticVoyage?.dispose();
      map?.removeEventListener("scroll", updateWeather);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", requestDraw);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          geometries.add(object.geometry);
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
        }
      });
      materials.add(glowMaterial);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      glowTexture.dispose();
      puffTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

type WeatherSceneProps = {
  /** Scrollable adventure map; scrolling sails the camera and changes the weather. */
  mapRef?: RefObject<HTMLElement | null>;
  /** Fixed weather zone (0–3) used when there is no map, e.g. on the home page. */
  zone?: number;
};

export default function WeatherScene({ mapRef, zone = 0 }: WeatherSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const zoneRef = useRef(zone);
  const [unavailable, setUnavailable] = useState(false);
  const [weather, setWeather] = useState(zone);
  const [clock, setClock] = useState<SkyClock>({ period: "day", label: "Local sky" });

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const frame = requestAnimationFrame(() => {
      setClock(getLocalSky());
      timer = setInterval(() => setClock(getLocalSky()), 60_000);
      const host = hostRef.current;
      const map = mapRef?.current ?? undefined;
      if (!host || (mapRef && !map)) return;
      controllerRef.current = createScene(host, { map, zone: zoneRef.current }, setWeather, () => setUnavailable(true));
    });
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, [mapRef]);

  useEffect(() => {
    zoneRef.current = zone;
    controllerRef.current?.setZone(zone);
  }, [zone]);

  const shown = mapRef ? weather : zone;

  return (
    <>
      <div
        className={styles.scene}
        ref={hostRef}
        aria-hidden="true"
        data-period={clock.period}
        data-weather={shown}
        data-renderer={unavailable ? "fallback" : "webgl"}
      />
      <div className={styles.conditions}>
        <span className={styles.indicator} />
        <span>{unavailable ? "Static sky" : zones[shown].weather}</span>
        <span className={styles.time}>{clock.period} / {clock.label}</span>
        {unavailable && <span className={styles.notice} role="status">3D unavailable. Static sky enabled.</span>}
      </div>
    </>
  );
}
