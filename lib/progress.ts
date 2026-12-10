
export type SavedProgress = {
  xp: number;
  completedLessons: string[];
  unlockedWorlds: number[];
  completedChallenges: number[];
};

export const INITIAL_PROGRESS: SavedProgress = {
  xp: 0,
  completedLessons: [],
  unlockedWorlds: [1],
  completedChallenges: [],
};

const STORAGE_KEY = "dsa-quest-progress";

export function loadProgress(): SavedProgress {
  if (typeof window === "undefined") return INITIAL_PROGRESS;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_PROGRESS;

    const parsed = JSON.parse(saved) as SavedProgress;

    return {
      xp: parsed.xp ?? 0,
      completedLessons: parsed.completedLessons ?? [],
      unlockedWorlds: parsed.unlockedWorlds ?? [1],
      completedChallenges: parsed.completedChallenges ?? [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function saveProgress(progress: SavedProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function completeLesson(
  progress: SavedProgress,
  lessonId: string,
  xp: number
): SavedProgress {
  if (progress.completedLessons.includes(lessonId)) return progress;

  return {
    ...progress,
    xp: progress.xp + xp,
    completedLessons: [...progress.completedLessons, lessonId],
  };
}

export function completeChallenge(
  progress: SavedProgress,
  worldId: number,
  nextWorldId?: number
): SavedProgress {
  return {
    ...progress,
    xp: progress.xp + 100,
    completedChallenges: [...new Set([...progress.completedChallenges, worldId])],
    unlockedWorlds: nextWorldId === undefined
      ? progress.unlockedWorlds
      : [...new Set([...progress.unlockedWorlds, nextWorldId])],
  };
}
