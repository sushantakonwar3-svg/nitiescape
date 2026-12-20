import type { Passage, Reading, SourceChoice } from "./types";

const EMPTY_PASSAGE: Passage = {
  citation: "",
  passage: "",
  teaching: "",
  application: "",
};

const GITA_PASSAGE: Passage = {
  citation: "Bhagavad Gita 2.47",
  passage: "You have a right to your actions, never to their fruits.",
  teaching:
    "Krishna does not tell Arjuna to stop acting. He asks him to release the demand that the work must produce a particular result. Clinging to the result makes the mind restless, while steady attention to the work makes it clear.",
  application:
    "Name the part of your situation that is truly yours to do. Give your energy to that part, and loosen your grip on the response, the timing and the outcome you cannot control.",
};

const ARTHASHASTRA_PASSAGE: Passage = {
  citation: "Arthashastra 1.15.2",
  passage: "The initiation of all undertakings presupposes counsel.",
  teaching:
    "Kautilya places deliberation before action. His practical point is simple: a careful mind, informed by facts and trusted advice, begins better than an anxious mind acting in a hurry.",
  application:
    "Before you move, write down the facts, the risks and the people involved. Speak with one or two people whose judgment you trust. Then choose a step that is small enough to test and easy enough to change.",
};

function clipQuestion(question: string): string {
  const clean = question.replace(/\s+/g, " ").trim();
  return clean.length > 130 ? `${clean.slice(0, 127).trimEnd()}…` : clean;
}

export function buildDemoReading(
  question: string,
  source: SourceChoice,
): Reading {
  const useGita = source !== "arthashastra";
  const useArthashastra = source !== "gita";

  let sourceLine =
    "The two texts offer a useful starting point: steady yourself with what you can control, take counsel before you move, and choose one small action you can begin today.";
  if (source === "gita") {
    sourceLine =
      "The Gita offers a useful starting point: give your full attention to the work that is yours, and loosen your grip on the result.";
  } else if (source === "arthashastra") {
    sourceLine =
      "The Arthashastra offers a useful starting point: gather counsel, weigh the facts, and test your next move before you commit to it.";
  }

  return {
    title: "Begin with what is yours to do",
    summary: `You asked: “${clipQuestion(question)}” Gemini is not connected yet, so this is an example reading, not a personal answer. ${sourceLine}`,
    gita: useGita ? GITA_PASSAGE : EMPTY_PASSAGE,
    arthashastra: useArthashastra ? ARTHASHASTRA_PASSAGE : EMPTY_PASSAGE,
    steps: [
      {
        title: "Name what you control",
        detail:
          "Write down the facts you know, the part you can influence, and the part that depends on other people. Keep the three lists separate.",
      },
      {
        title: "Take counsel before you move",
        detail:
          "Ask one trusted person to help you see the blind spots. Listen for facts and questions, not only reassurance.",
      },
      {
        title: "Take one small, reversible step",
        detail:
          "Pick an action you can finish in the next 48 hours. Let it teach you something, then decide the next step from what you learn.",
      },
    ],
    reflection:
      "What becomes possible if you give your full attention to the next step, rather than the final result?",
  };
}
