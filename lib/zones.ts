export type Zone = {
  index: number;
  name: string;
  difficulty: string;
  weather: string;
  icon: string;
  range: string;
  firstWorld: number;
  headline: string;
  highlight: string;
  description: string;
};

export const zones: Zone[] = [
  {
    index: 0,
    name: "Beginner Shores",
    difficulty: "Beginner",
    weather: "Clear skies",
    icon: "☀️",
    range: "Worlds 1–5",
    firstWorld: 1,
    headline: "Your DSA journey",
    highlight: "starts here!",
    description:
      "Calm water and sunny beaches. Learn Java basics and set sail on your first islands.",
  },
  {
    index: 1,
    name: "Windy Islands",
    difficulty: "Intermediate",
    weather: "Trade winds",
    icon: "🌤️",
    range: "Worlds 6–10",
    firstWorld: 6,
    headline: "The winds are",
    highlight: "picking up!",
    description:
      "The sea gets choppier as you sail further. Core data structures wait on these islands.",
  },
  {
    index: 2,
    name: "Stormy Ocean",
    difficulty: "Advanced",
    weather: "Rainfront",
    icon: "🌧️",
    range: "Worlds 11–15",
    firstWorld: 11,
    headline: "Sail through",
    highlight: "the storm!",
    description:
      "Rain falls and the waves rise. Only sharp algorithms will keep your ship on course.",
  },
  {
    index: 3,
    name: "Expert Peaks",
    difficulty: "Expert",
    weather: "Thunder peaks",
    icon: "⛈️",
    range: "Worlds 16–20",
    firstWorld: 16,
    headline: "Conquer the",
    highlight: "thunder peaks!",
    description:
      "Lightning lights up the final islands. Master the hardest challenges to finish your quest.",
  },
];

export function zoneForWorld(worldId: number) {
  return Math.min(zones.length - 1, Math.max(0, Math.floor((worldId - 1) / 5)));
}
