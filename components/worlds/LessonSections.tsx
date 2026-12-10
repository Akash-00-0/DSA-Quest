import { useState } from "react";
import type { LearningContent, PracticeQuestion } from "./lessonTypes";
import styles from "./LessonView.module.css";

export type Tab = "Learn" | "Notes" | "Practice" | "Questions";
export const tabs: Tab[] = ["Learn", "Notes", "Practice", "Questions"];

type Props = {
  tab: Tab;
  lessonId: string;
  content: LearningContent | undefined;
  secondQuestion: PracticeQuestion | undefined;
};

export default function LessonSections({ tab, lessonId, content, secondQuestion }: Props) {
  const [notes, setNotes] = useState(() => {
    try {
      return { text: localStorage.getItem(`dsa-quest-notes-${lessonId}`) ?? "", error: "" };
    } catch {
      return { text: "", error: "Could not load notes from this browser. Check your browser storage settings." };
    }
  });

  function updateNotes(text: string) {
    try {
      localStorage.setItem(`dsa-quest-notes-${lessonId}`, text);
      setNotes({ text, error: "" });
    } catch {
      setNotes({ text, error: "Your notes could not be saved. Copy them somewhere safe and check your browser storage settings." });
    }
  }


  return (
    <>
      {tab === "Learn" && (
        <section className={styles.content} aria-label="Learn">
          {content ? (
            <>
              <h3>What you&apos;ll learn</h3>
              <p>{content.overview}</p>
              <h3>Key concepts</h3>
              {content.concepts.map((concept) => <p key={concept}>{concept}</p>)}
              <h3>Example</h3>
              <pre><code>{content.code}</code></pre>
              <p>{content.walkthrough}</p>
              <h3>More examples</h3>
              {[content.question, secondQuestion].filter((question) => question !== undefined).map((question) => (
                <article key={question.title} className={styles.question}>
                  <h4>{question.title}</h4>
                  <p>{question.prompt}</p>
                  <pre>{question.example}</pre>
                  <p>{question.hint}</p>
                </article>
              ))}
              <h3>Watch out for</h3>
              <p>{content.pitfalls}</p>
            </>
          ) : <p>Study material for this topic has not been added yet.</p>}
        </section>
      )}

      {tab === "Notes" && (
        <section className={styles.content} aria-label="Notes">
          <h3>Your notes</h3>
          <p>Notes are saved automatically for this topic in this browser on this device. Clearing browser data can remove them.</p>
          <label htmlFor="lesson-notes">Write your notes</label>
          <textarea
            id="lesson-notes"
            value={notes.text}
            onChange={(event) => updateNotes(event.target.value)}
            placeholder="Write what you learned, questions, or examples..."
          />
          {notes.error ? <p className={styles.error} role="alert">{notes.error}</p> : <p className={styles.noteStatus} aria-live="polite">Notes save automatically.</p>}
        </section>
      )}

      {tab === "Practice" && (
        <section className={styles.content} aria-label="Practice">
          <h3>Java practice workspace</h3>
          <p>The in-app editor and Java compiler are not available yet. For now, write and run your code in VS Code using your installed JDK, then try the exercises in the Questions tab.</p>
        </section>
      )}

      {tab === "Questions" && (
        <section className={styles.content} aria-label="Questions">
          <h3>Try it yourself</h3>
          {content ? [content.question, secondQuestion].filter((question) => question !== undefined).map((question) => (
            <article key={question.title} className={styles.question}>
              <h4>{question.title}</h4>
              <p>{question.prompt}</p>
              <pre>{question.example}</pre>
              <details><summary>Show hint</summary><p>{question.hint}</p></details>
            </article>
          )) : <p>Practice questions for this topic have not been added yet.</p>}
          <h3>Practice on LeetCode</h3>
          {content && content.links.length ? (
            <>
              <p>These problems use this topic; medium and hard problems can require concepts from later lessons.</p>
              <ul className={styles.links}>
                {content.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.title} ↗</a>
                    <span>{link.difficulty}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : <p>No LeetCode problems are listed for this topic yet.</p>}
        </section>
      )}

    </>
  );
}
