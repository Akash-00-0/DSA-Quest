import type { Lesson, World } from "@/data/curriculum";

export type LessonViewProps = {
  lesson: Lesson;
  world: World;
  done: boolean;
  onComplete: () => void;
  onBack: () => void;
};
