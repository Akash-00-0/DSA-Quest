import { useState } from "react";
import type { LessonViewProps } from "../LessonViewProps";
import LessonSections, { tabs, type Tab } from "../LessonSections";
import styles from "../LessonView.module.css";
import { worldSeventeenLessons } from "./lessons";

export default function WorldSeventeenLessonView({ lesson, world, done, onComplete, onBack }: LessonViewProps) {
  const content = worldSeventeenLessons[lesson.id];
  const secondQuestion = content?.secondQuestion;
  const [tab, setTab] = useState<Tab>("Learn");

  return (
    <div className={styles.lesson}>
      <button type="button" className={styles.back} onClick={onBack}>← All World {world.id} topics</button>
      <p className={styles.eyebrow}>WORLD {world.id} · {world.title.toUpperCase()}</p>
      <h2>{lesson.title}</h2>
      <nav className={styles.tabs} aria-label="Lesson sections">
        {tabs.map((item) => (
          <button key={item} type="button" aria-pressed={tab === item} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </nav>

      <LessonSections tab={tab} lessonId={lesson.id} content={content} secondQuestion={secondQuestion} />

      <div className={styles.complete}>
        <button type="button" className={done ? "done-button" : "lesson-button"} disabled={done} onClick={onComplete}>
          {done ? "Completed" : `Mark complete +${lesson.xp} XP`}
        </button>
      </div>
    </div>
  );
}
