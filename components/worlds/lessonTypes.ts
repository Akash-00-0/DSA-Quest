export type PracticeQuestion = {
  title: string;
  prompt: string;
  example: string;
  hint: string;
};

type ProblemLink = {
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  url: string;
};

export type LearningContent = {
  overview: string;
  concepts: string[];
  code: string;
  walkthrough: string;
  pitfalls: string;
  question: PracticeQuestion;
  links: ProblemLink[];
};

