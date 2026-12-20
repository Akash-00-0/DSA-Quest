"use client";

import Link from "next/link";
import { useState } from "react";
import { INITIAL_PROGRESS, loadProgress } from "@/lib/progress";
import { useClientReady } from "@/lib/useClientReady";
import ResetProgressButton from "./ResetProgressButton";
import styles from "./Auth.module.css";

export default function AccountProgress() {
  const ready = useClientReady();
  return <ProgressDetails key={String(ready)} ready={ready} />;
}

function ProgressDetails({ ready }: { ready: boolean }) {
  const [progress, setProgress] = useState(() => ready ? loadProgress() : INITIAL_PROGRESS);
  const level = Math.floor(progress.xp / 200) + 1;
  const levelXp = progress.xp % 200;

  return (
    <section className={styles.accountProgress} aria-label="Your progress">
      <h2>Your progress</h2>
      <p>Level {level} · {progress.xp} XP</p>
      <progress value={levelXp} max={200} aria-label={`Level ${level} progress`} />
      <p>{levelXp}/200 XP to level {level + 1}</p>
      <p>{progress.completedLessons.length} lessons completed · {progress.unlockedWorlds.length}/20 worlds unlocked</p>
      <p className={styles.progressNote}>Progress is stored in this browser.</p>
      <Link href="/forgot-password" className={styles.accountAction}>Change password</Link>
      <p className={styles.progressNote}>We&apos;ll email you a DSA Quest password reset link. This won&apos;t change your Google password.</p>
      <ResetProgressButton onReset={() => setProgress(INITIAL_PROGRESS)} />
    </section>
  );
}
