
"use client";
import "./Home.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { INITIAL_PROGRESS, SavedProgress, loadProgress } from "@/lib/progress";

export default function Home() {
  const [progress, setProgress] = useState<SavedProgress>(INITIAL_PROGRESS);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const level = Math.floor(progress.xp / 200) + 1;
  const progressPercent = Math.min(100, (progress.xp % 200) / 2);

  return (
    <main className="home-page">
      <header className="topbar">
        <Link href="/" className="brand">
          🧭 DSA <b>QUEST</b>
        </Link>

        <div className="player-stats">
          <div className="stat-pill">⭐ Level {level}</div>
          <div className="stat-pill">⚡ {progress.xp} XP</div>
          <div className="stat-pill">
            🏝️ {progress.unlockedWorlds.length}/20 Worlds
          </div>
        </div>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">YOUR PERSONAL LEARNING ADVENTURE</p>

          <h1>
            Your DSA journey <span>starts here!</span>
          </h1>

          <p>
            Learn Java, solve puzzles, earn XP and explore 20 exciting worlds.
            Every island brings you one step closer to becoming a DSA expert.
          </p>
        </div>

        <div className="home-character">🧑‍💻</div>
      </section>

      <section className="map-preview-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR NEXT DESTINATION</p>
            <h2>The Great DSA Ocean 🌊</h2>
            <p>Your adventure map is waiting to be explored.</p>
          </div>

          <Link href="/map" className="text-link">
            View full map →
          </Link>
        </div>

        <Link href="/map" className="mini-map">
          <div className="mini-map-sun">☀️</div>
          <div className="mini-island island-a">🌴</div>
          <div className="mini-path">〰️ 〰️ 〰️</div>
          <div className="mini-island island-b">🏝️</div>
          <div className="mini-cloud">☁️ ☁️</div>

          <div className="mini-map-message">
            <strong>20 worlds. One adventure.</strong>
            <span>Click anywhere on the map to continue →</span>
          </div>
        </Link>

        <div className="home-progress">
          <div className="progress-label">
            <strong>Your learning journey</strong>
            <span>{progress.xp} XP earned</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      <footer className="footer-note">
        🌴 Every expert was once a beginner. Keep exploring! 🌊
      </footer>
    </main>
  );
}
