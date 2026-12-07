
"use client";

import "./Map.module.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { worlds, World } from "@/data/curriculum";
import {
  INITIAL_PROGRESS,
  SavedProgress,
  loadProgress,
  saveProgress,
  completeLesson,
  completeChallenge,
} from "@/lib/progress";

function getWeather(worldId: number) {
  if (worldId <= 5) return "sunny";
  if (worldId <= 10) return "cloudy";
  if (worldId <= 15) return "rainy";
  return "stormy";
}

export default function AdventureMap() {
  const mapRef = useRef<HTMLElement>(null);

  const [progress, setProgress] = useState<SavedProgress>(INITIAL_PROGRESS);
  const [selectedWorld, setSelectedWorld] = useState<World | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showChallenge, setShowChallenge] = useState(false);
  const [result, setResult] = useState("");
  const [ready, setReady] = useState(false);

  // Load saved progress
  useEffect(() => {
    setProgress(loadProgress());
    setReady(true);
  }, []);

  // Save progress
  useEffect(() => {
    if (ready) {
      saveProgress(progress);
    }
  }, [progress, ready]);

  // Open the map at the bottom (World 1)
  useEffect(() => {
    if (!ready) return;

    const scrollToBottom = () => {
      if (mapRef.current) {
        mapRef.current.scrollTop = mapRef.current.scrollHeight;
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToBottom);
    });
  }, [ready]);

  const highestUnlocked = Math.max(...progress.unlockedWorlds);
  const visibleThrough = Math.min(20, highestUnlocked + 4);

  function selectWorld(world: World) {
    if (!progress.unlockedWorlds.includes(world.id)) return;

    setSelectedWorld(world);
    setAnswers([]);
    setResult("");
    setShowChallenge(false);
  }

  function markLesson(lessonId: string, xp: number) {
    setProgress((current) => completeLesson(current, lessonId, xp));
  }

  function submitChallenge() {
    if (!selectedWorld || answers.length !== 3) return;

    const passed = selectedWorld.challenge.every(
      (question, index) => question.answer === answers[index]
    );

    if (passed) {
      if (!progress.completedChallenges.includes(selectedWorld.id)) {
        setProgress((current) =>
          completeChallenge(current, selectedWorld.id)
        );
      }

      setResult("success");
    } else {
      setResult("retry");
    }
  }

  return (
    <main className={`adventure-page weather-${getWeather(highestUnlocked)}`}>
      {/* Home Button */}
      <Link href="/" className="map-home-button">
        ← Home
      </Link>

      {/* XP Display */}
      <div className="map-xp-display">
        ⭐ Level {Math.floor(progress.xp / 200) + 1}
        <span>⚡ {progress.xp} XP</span>
      </div>

      {/* Adventure Map */}
      <section className="weather-map" ref={mapRef}>
        <div className="weather-label weather-sunny-label">
          ☀️ Beginner shores · Worlds 1–5
        </div>

        <div className="weather-label weather-cloudy-label">
          🌤️ Windy islands · Worlds 6–10
        </div>

        <div className="weather-label weather-rainy-label">
          🌧️ Stormy ocean · Worlds 11–15
        </div>

        <div className="weather-label weather-stormy-label">
          ⛈️ Expert peaks · Worlds 16–20
        </div>

        <div className="map-sun">☀️</div>
        <div className="map-rain">🌧️</div>
        <div className="map-snow">❄️</div>

        {/* World Path */}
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
                key={world.id}
              >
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
                    <span className="map-world-number">
                      WORLD {world.id}
                    </span>

                    <span className="map-world-emoji">
                      {unlocked ? world.emoji : "🔒"}
                    </span>

                    <strong>{world.title}</strong>

                    <span className="map-world-status">
                      {completed
                        ? "⭐ Challenge passed"
                        : unlocked
                        ? `${lessonsDone}/${world.lessons.length} lessons`
                        : "Locked"}
                    </span>
                  </button>
                ) : (
                  <div className="clouded-world">
                    <span>☁️</span>
                    <strong>Unknown world</strong>
                    <small>Explore further to reveal it</small>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="map-finish">
          🏔️ The summit is waiting for you!
        </div>
      </section>

      {/* World Learning Modal */}
      {selectedWorld && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedWorld(null)}
        >
          <section
            className="world-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedWorld(null)}
            >
              ×
            </button>

            {!showChallenge ? (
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

                        <button
                          className={
                            done ? "done-button" : "lesson-button"
                          }
                          disabled={done}
                          onClick={() =>
                            markLesson(lesson.id, lesson.xp)
                          }
                        >
                          {done
                            ? "Completed"
                            : `Complete +${lesson.xp} XP`}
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
                      Pass one Easy, one Medium and one Hard question to
                      unlock the next world.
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
                  Answer all three questions correctly to unlock the next
                  world.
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
                    🎉 Excellent! Your next world is unlocked!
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
                    disabled={
                      answers.length !== 3 ||
                      answers.some((answer) => answer === undefined)
                    }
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
