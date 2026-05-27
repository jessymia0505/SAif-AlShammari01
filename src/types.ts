export type AppStep = 'home' | 'problem-detail' | 'solution-detail';

export interface HubItem {
  id: string;
  title: string;
  shortDesc: string;
  problemFull: string;
  impact: string;
  solutionIdea: string;
  howItWorks: string[];
  keyFeatures: string[];
  benefits: string[];
  tags: string[];
  externalLink: string;
  demoLink: string;
  sourceLink: string;
}

export const HUB_ITEMS: HubItem[] = [
  {
    id: 'tasks',
    title: "The Chaos of Forgetting",
    shortDesc: "Never miss a beat in your busy day with professional task management.",
    problemFull: "In our high-speed digital world, important tasks often slip through the cracks. This leads to missed opportunities and constant low-level anxiety about what you might have forgotten.",
    impact: "Forgetting tasks leads to professional friction, personal stress, and a feeling of being 'behind' even when you're working hard.",
    solutionIdea: "A unified digital brain that captures everything in seconds and reminds you exactly when it matters.",
    howItWorks: [
      "Capture thoughts via voice or quick text",
      "Assign priority levels and deadlines",
      "Receive smart notifications across all devices"
    ],
    keyFeatures: ["Cloud Sync", "Natural Language Processing", "Habit Tracking Integration"],
    benefits: ["Mental clarity", "Increased reliability", "Reduced stress"],
    tags: ["Productivity", "AI", "Utility"],
    externalLink: "https://keep.google.com",
    demoLink: "https://keep.google.com",
    sourceLink: "https://www.psychologytoday.com/forgetting"
  },
  {
    id: 'deadlines',
    title: "The Deadline Dread",
    shortDesc: "Transform assignment tracking from a chore into a satisfying game.",
    problemFull: "Students and professionals alike struggle with complex timelines and overlapping deadlines. Spreadsheets are too clunky, and paper planners are easily lost.",
    impact: "Missing a single deadline can have cascading effects on projects, grades, and reputation. It creates a cycle of 'crisis mode' work.",
    solutionIdea: "A visual, interactive timeline where every task is a step towards a rewarding finish line.",
    howItWorks: [
      "Map out project phases visually",
      "Set milestone targets with automated countdowns",
      "Visualize progress through dynamic dashboards"
    ],
    keyFeatures: ["Kanban Boards", "Gantt Charts", "Collaborative Workspaces"],
    benefits: ["Timely completions", "Better project visibility", "Collaborative harmony"],
    tags: ["Education", "Management", "DAO"],
    externalLink: "https://www.notion.so",
    demoLink: "https://www.notion.so",
    sourceLink: "https://hbr.org/2018/10/the-psychology-behind-meeting-deadlines"
  },
  {
    id: 'tools',
    title: "Tool Discovery Fatigue",
    shortDesc: "Stop searching, start building with a curated hub of the best digital tools.",
    problemFull: "The internet is flooded with mediocre tools. Finding the one that actually solves your specific problem takes hours of trial and error.",
    impact: "Developers and creators waste days on 'tool-hopping', losing momentum on their actual projects while trying to fix their stack.",
    solutionIdea: "A community-driven, curated marketplace of high-integrity tools vetted by experts.",
    howItWorks: [
      "Browse by categories curated by industry leaders",
      "Read verified user reviews and edge-case reports",
      "Direct integration guides for every tool"
    ],
    keyFeatures: ["Expert Curation", "Interactive Comparisons", "One-click Deployments"],
    benefits: ["Faster development", "Cost savings", "Optimized workflows"],
    tags: ["Marketplace", "Web3", "Growth"],
    externalLink: "https://t.me/GetVerse/177601",
    demoLink: "https://t.me/GetVerse/177601",
    sourceLink: "https://techcrunch.com/discovery-problem"
  }
];
