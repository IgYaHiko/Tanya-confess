export interface Question {
  id: string;
  title: string;
  subtitle?: string;
  type: "choice" | "text" | "boolean";
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

export const questions: Question[] = [
  {
    id: "our-beginning",
    title: "Do you remember how we first started talking?",
    subtitle: "Every beautiful story has a beginning.",
    type: "choice",
    options: [
      "Of course I do",
      "A little bit",
      "Remind me ♡",
    ],
    required: true,
  },
  {
    id: "our-conversations",
    title: "Do you enjoy spending time with me?",
    subtitle: "Even the most ordinary moments matter.",
    type: "choice",
    options: [
      "Yes, I do",
      "Sometimes",
      "Not really",
    ],
    required: true,
  },
  {
    id: "favourite-memory",
    title: "What is your favourite memory of us?",
    subtitle: "Something that made you smile.",
    type: "text",
    placeholder: "Write whatever comes to your heart...",
    required: false,
  },
  {
    id: "little-things",
    title: "What is one thing you like about me?",
    subtitle: "I'm a little curious, Taanu.",
    type: "text",
    placeholder: "Be honest :)",
    required: false,
  },
  {
    id: "more-memories",
    title: "Would you like to make more memories together?",
    subtitle: "There's still so much of life to discover.",
    type: "boolean",
    options: ["Yes", "Maybe", "No"],
    required: true,
  },
];