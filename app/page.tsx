"use client";
import "./Home.module.css";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { worlds } from "@/data/curriculum";
import { INITIAL_PROGRESS, loadProgress, saveProgress } from "@/lib/progress";
import { useClientReady } from "@/lib/useClientReady";
import { zones, zoneForWorld } from "@/lib/zones";
import IslandArt from "@/components/IslandArt";
import accountStyles from "@/components/auth/AccountLink.module.css";
import legalStyles from "@/components/legal/LegalLinks.module.css";

const WeatherScene = dynamic(() => import("@/components/WeatherScene"), { ssr: false });

export default function Home() {
  const ready = useClientReady();
  return <HomeContent key={String(ready)} ready={ready} />;
}

function HomeContent({ ready }: { ready: boolean }) {
  const [progress, setProgress] = useState(() => ready ? loadProgress() : INITIAL_PROGRESS);
  const [progressMessage, setProgressMessage] = useState("");

  function resetProgress() {
    if (!window.confirm("Reset XP, completed lessons, challenges, and unlocked worlds? Your notes will be kept.")) return;
    try {
      saveProgress(INITIAL_PROGRESS);
      setProgress(INITIAL_PROGRESS);
      setProgressMessage("Progress reset. Your notes were kept.");
    } catch {
      setProgressMessage("Progress could not be reset. Check your browser storage settings.");
    }
  }

  function unlockAllWorlds() {
    try {
      const next = { ...progress, unlockedWorlds: worlds.map((world) => world.id) };
      saveProgress(next);
      setProgress(next);
      setProgressMessage("All worlds unlocked for testing. XP and completion are unchanged.");
    } catch {
      setProgressMessage("Worlds could not be unlocked. Check your browser storage settings.");
    }
  }

  const level = Math.floor(progress.xp / 200) + 1;
  const progressPercent = Math.min(100, (progress.xp % 200) / 2);
  const currentWorldId = Math.max(...progress.unlockedWorlds);
  const currentWorld = worlds.find((world) => world.id === currentWorldId) ?? worlds[0];
  const zone = zones[zoneForWorld(currentWorld.id)];
  const lessonsDone = currentWorld.lessons.filter((lesson) =>
    progress.completedLessons.includes(lesson.id)
  ).length;
  const lessonPercent = currentWorld.lessons.length
    ? (lessonsDone / currentWorld.lessons.length) * 100
    : 0;
  const started = progress.xp > 0 || currentWorld.id > 1;

  return (
    <main className="home-page" data-zone={zone.index}>
      <WeatherScene zone={zone.index} />

      <header className="topbar glass">
        <Link href="/" className="brand">
          🧭 DSA <b>QUEST</b>
        </Link>

        <div className="player-stats">
          <div className="stat-pill">⭐ Level {level}</div>
          <div className="stat-pill">⚡ {progress.xp} XP</div>
          <div className="stat-pill">
            🏝️ {progress.unlockedWorlds.length}/20 Worlds
          </div>
          <Link href="/account" className={accountStyles.link}>Account</Link>
        </div>
      </header>

      <section className="home-hero">
        <div className="hero-copy glass">
          <p className="zone-chip">
            {zone.icon} {zone.name} · {zone.difficulty}
          </p>

          <h1>
            {zone.headline} <span>{zone.highlight}</span>
          </h1>

          <p>{zone.description}</p>

          <div className="hero-actions">
            <Link href={`/map?world=${currentWorld.id}`} className="cta-button">
              ⛵ {started ? `Continue to World ${currentWorld.id}` : "Start your voyage"}
            </Link>
            <span className="hero-meta">{zone.range} · {zone.weather}</span>
          </div>
        </div>

        <Link
          href="/map"
          className="current-island glass"
          style={{ "--island-color": currentWorld.color } as React.CSSProperties}
        >
          <p className="eyebrow">MAP</p>
          <IslandArt seed={currentWorld.id} color={currentWorld.color} state="open" />
          <strong>
            {currentWorld.emoji} World {currentWorld.id}: {currentWorld.title}
          </strong>
          <span>
            {lessonsDone}/{currentWorld.lessons.length} lessons complete
          </span>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${lessonPercent}%` }} />
          </div>
        </Link>
      </section>

      <section className="voyage glass">
        <div className="voyage-heading">
          <div>
            <p className="eyebrow">YOUR VOYAGE</p>
            <h2>The Great DSA Ocean</h2>
          </div>
          <div className="progress-controls">
            <button type="button" disabled={!ready} onClick={unlockAllWorlds}>Unlock all worlds</button>
            <button type="button" disabled={!ready} onClick={resetProgress}>Reset progress</button>
          </div>
        </div>
        {progressMessage && <p className="progress-message" role="status">{progressMessage}</p>}

        <ol className="zone-track">
          {zones.map((item) => {
            const conquered = progress.completedChallenges.filter(
              (id) => zoneForWorld(id) === item.index
            ).length;
            const status =
              item.index < zone.index ? "passed" : item.index === zone.index ? "active" : "ahead";

            return (
              <li className={`zone-step zone-${status}`} key={item.name}>
                <span className="zone-icon">{item.icon}</span>
                <span className="zone-text">
                  <b>{item.name}</b>
                  <small>
                    {item.difficulty} · {conquered}/5 islands
                  </small>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="level-progress">
          <div className="progress-label">
            <strong>Level {level}</strong>
            <span>{progress.xp % 200}/200 XP to level {level + 1}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </section>
      <footer className={legalStyles.links}>
        <nav aria-label="Legal information">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
      </footer>
    </main>
  );
}
