"use client";

import { useState } from "react";
import { INITIAL_PROGRESS, saveProgress } from "@/lib/progress";
import styles from "./Auth.module.css";

export default function ResetProgressButton({ onReset }: { onReset?: () => void }) {
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  function resetProgress() {
    if (!window.confirm("Reset XP, completed lessons, challenges, and unlocked worlds on this browser? Your notes will be kept.")) return;
    try {
      saveProgress(INITIAL_PROGRESS);
      onReset?.();
      setFailed(false);
      setMessage("Progress reset on this browser. Your notes were kept.");
    } catch {
      setFailed(true);
      setMessage("Progress could not be reset. Check your browser storage settings.");
    }
  }

  return (
    <div className={styles.resetProgress}>
      <button className={styles.google} type="button" onClick={resetProgress}>Reset progress</button>
      {message && <p className={failed ? styles.error : styles.success} role={failed ? "alert" : "status"}>{message}</p>}
    </div>
  );
}
