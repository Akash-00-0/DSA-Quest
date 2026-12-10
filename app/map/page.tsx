
"use client";

import "./Map.module.css";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState } from "react";
import { worlds, World, Lesson } from "@/data/curriculum";
import {
  INITIAL_PROGRESS,
  SavedProgress,
  loadProgress,
  saveProgress,
  completeLesson,
  completeChallenge,
} from "@/lib/progress";
import { zones, zoneForWorld } from "@/lib/zones";
import { useClientReady } from "@/lib/useClientReady";
import LessonView from "@/components/worlds/WorldLessonView";

const WeatherScene = dynamic(() => import("@/components/WeatherScene"), { ssr: false });

const weatherClasses = ["sunny", "cloudy", "rainy", "stormy"];

function getWeather(worldId: number) {
  return weatherClasses[zoneForWorld(worldId)];
}

const weatherLabels: Record<number, string> = Object.fromEntries(
  zones.map((zone) => [zone.firstWorld, `${zone.icon} ${zone.name} · ${zone.range}`])
);

export default function AdventureMap() {
  return (
    <Suspense fallback={null}>
      <AdventureMapRoute />
    </Suspense>
  );
}

function AdventureMapRoute() {
  const ready = useClientReady();
  const requestedWorld = useSearchParams().get("world");
  return (
    <AdventureMapContent
      key={`${ready}-${requestedWorld}`}
      ready={ready}
      requestedWorld={requestedWorld}
    />
  );
}

function AdventureMapContent({ ready, requestedWorld }: { ready: boolean; requestedWorld: string | null }) {
  const mapRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLElement>(null);

  const [progress, setProgress] = useState<SavedProgress>(
    () => ready ? loadProgress() : INITIAL_PROGRESS
  );
  const [initialWorld] = useState<World | null>(() => {
    if (!ready) return null;
    const requested = Number(requestedWorld);
    const world = worlds.find((item) => item.id === requested);
    return world && progress.unlockedWorlds.includes(world.id) ? world : null;
  });
  const [selectedWorld, setSelectedWorld] = useState<World | null>(initialWorld);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showChallenge, setShowChallenge] = useState(false);
  const [result, setResult] = useState("");
  const router = useRouter();

  function closeWorld() {
    setSelectedWorld(null);
    setSelectedLesson(null);
    if (initialWorld) router.push("/");
  }

  // Save progress
  useEffect(() => {
    if (ready) {
      saveProgress(progress);
    }
  }, [progress, ready]);

  // Open the map at the player's current world
  useEffect(() => {
    if (!ready) return;

    const scrollToCurrent = () => {
      const map = mapRef.current;
      if (!map) return;
      // Scrolling up sails forward: World 1 is at the bottom of the voyage.
      const current = Math.max(...progress.unlockedWorlds);
      const range = map.scrollHeight - map.clientHeight;
      map.scrollTop = (1 - (current - 1) / Math.max(worlds.length - 1, 1)) * range;
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToCurrent);
    });
    // Only run once after saved progress loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const highestUnlocked = Math.max(...progress.unlockedWorlds);
  const visibleThrough = Math.min(20, highestUnlocked + 4);

  function selectWorld(world: World) {
    if (!progress.unlockedWorlds.includes(world.id)) return;

    setSelectedWorld(world);
    setSelectedLesson(null);
    setAnswers([]);
    setResult("");
    setShowChallenge(false);
  }

  function markLesson(lessonId: string, xp: number) {
    setProgress((current) => completeLesson(current, lessonId, xp));
  }

  function showLesson(lesson: Lesson | null) {
    setSelectedLesson(lesson);
    modalRef.current?.scrollTo({ top: 0 });
  }

  function submitChallenge() {
    if (!selectedWorld || selectedWorld.challenge.some((_, index) => answers[index] === undefined)) return;

    const passed = selectedWorld.challenge.every(
      (question, index) => question.answer === answers[index]
    );

    if (passed) {
      if (!progress.completedChallenges.includes(selectedWorld.id)) {
        setProgress((current) =>
          completeChallenge(current, selectedWorld.id, worlds.find((world) => world.id === selectedWorld.id + 1)?.id)
        );
      }

      setResult("success");
    } else {
      setResult("retry");
    }
  }

  return (
    <main className={`adventure-page weather-${getWeather(highestUnlocked)}`}>
      <WeatherScene mapRef={mapRef} />
      {/* Home Button */}
      <Link href="/" className="map-home-button">
        ← Home
      </Link>

      {/* XP Display */}
      <div className="map-xp-display">
        ⭐ Level {Math.floor(progress.xp / 200) + 1}
        <span>⚡ {progress.xp} XP</span>
      </div>

      {/* Adventure Map: scrolling sails the 3D camera; each sign is pinned to its island. */}
      <section className="weather-map" ref={mapRef}>
        <div className="vertical-island-path">
          {worlds.map((world) => {
            const unlocked = progress.unlockedWorlds.includes(world.id);
            const visible = world.id <= visibleThrough;
            const completed = progress.completedChallenges.includes(world.id);
            const lessonsDone = world.lessons.filter((lesson) =>
              progress.completedLessons.includes(lesson.id)
            ).length;

            return (
              <div
                className={`map-stop weather-${getWeather(world.id)}`}
                data-world={world.id}
                data-color={world.color}
                data-state={
                  !visible ? "hidden" : completed ? "complete" : unlocked ? "open" : "locked"
                }
                key={world.id}
              >
                {weatherLabels[world.id] && (
                  <div className="weather-label">
                    {weatherLabels[world.id]}
                  </div>
                )}
                {visible ? (
                  <button
                    className={`map-island ${
                      unlocked ? "island-open" : "island-locked"
                    } ${completed ? "island-complete" : ""}`}
                    style={
                      { "--island-color": world.color } as React.CSSProperties
                    }
                    disabled={!unlocked}
                    onClick={() => selectWorld(world)}
                  >
                    <span className="island-hit" aria-hidden="true" />

                    <span className="island-sign">
                      <span className="map-world-number">
                        {unlocked ? world.emoji : "🔒"} WORLD {world.id}
                      </span>

                      <strong>{world.title}</strong>

                      <span className="map-world-status">
                        {completed
                          ? "⭐ Challenge passed"
                          : unlocked
                          ? `${lessonsDone}/${world.lessons.length} lessons`
                          : "Locked"}
                      </span>
                    </span>
                  </button>
                ) : (
                  <div className="clouded-world">
                    <span className="island-hit" aria-hidden="true" />
                    <span className="island-sign">
                      <strong>Unknown island</strong>
                      <small>Sail further to reveal it</small>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div
          className="voyage-track"
          style={{ height: `${100 + (worlds.length - 1) * 45}vh` }}
        />
      </section>

      {/* World Learning Modal */}
      {selectedWorld && (
        <div
          className="modal-backdrop"
          onClick={closeWorld}
        >
          <section
            className="world-modal"
            ref={modalRef}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={closeWorld}
            >
              ×
            </button>

            {selectedLesson ? (
              <LessonView
                key={selectedLesson.id}
                world={selectedWorld}
                lesson={selectedLesson}
                done={progress.completedLessons.includes(selectedLesson.id)}
                onComplete={() => markLesson(selectedLesson.id, selectedLesson.xp)}
                onBack={() => showLesson(null)}
              />
            ) : !showChallenge ? (
              <>
                <div className="modal-world-icon">
                  {selectedWorld.emoji}
                </div>

                <p className="eyebrow">
                  WORLD {selectedWorld.id}
                </p>

                <h2>{selectedWorld.title}</h2>

                <p className="modal-description">
                  {selectedWorld.subtitle}
                </p>

                {/* Lessons */}
                <div className="lesson-list">
                  {selectedWorld.lessons.map((lesson, index) => {
                    const done = progress.completedLessons.includes(lesson.id);

                    return (
                      <div className="lesson-row" key={lesson.id}>
                        <div className="lesson-index">
                          {done ? "✓" : index + 1}
                        </div>

                        <div className="lesson-info">
                          <b>{lesson.title}</b>
                          <span>{lesson.description}</span>
                        </div>

                        <button className="lesson-button" onClick={() => showLesson(lesson)}>
                          {done ? "Review topic" : "Open topic"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Final Challenge */}
                <div className="challenge-entry">
                  <div>
                    <b>🏆 Final world challenge</b>
                    <p>
                      Pass one Easy, one Medium and one Hard question
                      {selectedWorld.id === worlds.length ? " to complete your voyage." : " to unlock the next world."}
                    </p>
                  </div>

                  <button
                    className="primary-button"
                    disabled={
                      selectedWorld.challenge.length !== 3 ||
                      selectedWorld.lessons.some(
                        (lesson) =>
                          !progress.completedLessons.includes(lesson.id)
                      )
                    }
                    onClick={() => {
                      setAnswers([]);
                      setResult("");
                      setShowChallenge(true);
                    }}
                  >
                    Start challenge
                  </button>
                </div>

                {selectedWorld.challenge.length !== 3 && (
                  <p className="coming-soon">
                    Challenge questions for this world will be added
                    with its learning material.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="eyebrow">
                  WORLD {selectedWorld.id} FINAL TEST
                </p>

                <h2>Ready for your challenge? 🏆</h2>

                <p className="modal-description">
                  {selectedWorld.id === worlds.length
                    ? "Answer all three questions correctly to complete your voyage."
                    : "Answer all three questions correctly to unlock the next world."}
                </p>

                {/* Quiz Questions */}
                <div className="quiz-list">
                  {selectedWorld.challenge.map((question, index) => (
                    <div
                      className="quiz-question"
                      key={question.difficulty}
                    >
                      <span
                        className={`difficulty ${question.difficulty.toLowerCase()}`}
                      >
                        {question.difficulty}
                      </span>

                      <h3>
                        {index + 1}. {question.question}
                      </h3>

                      <div className="option-list">
                        {question.options.map((option, optionIndex) => (
                          <button
                            key={option}
                            className={`option-button ${
                              answers[index] === optionIndex
                                ? "selected"
                                : ""
                            }`}
                            onClick={() => {
                              const next = [...answers];
                              next[index] = optionIndex;
                              setAnswers(next);
                              setResult("");
                            }}
                          >
                            {String.fromCharCode(65 + optionIndex)}. {option}
                          </button>
                        ))}
                      </div>

                      {result === "success" && (
                        <p className="answer-explanation">
                          {question.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {result === "success" && (
                  <div className="result success-result">
                    {selectedWorld.id === worlds.length
                      ? "🎉 Excellent! You completed the final world!"
                      : "🎉 Excellent! Your next world is unlocked!"}
                  </div>
                )}

                {result === "retry" && (
                  <div className="result retry-result">
                    Not quite! Review the concepts and try again.
                  </div>
                )}

                {/* Challenge Actions */}
                <div className="challenge-actions">
                  <button
                    className="secondary-button"
                    onClick={() => setShowChallenge(false)}
                  >
                    Back to lessons
                  </button>

                  <button
                    className="primary-button"
                  disabled={selectedWorld.challenge.some((_, index) => answers[index] === undefined)}
                    onClick={submitChallenge}
                  >
                    Submit answers
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
