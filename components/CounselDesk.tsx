"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  IconArrowRight,
  IconBook,
  IconCheck,
  IconCopy,
  IconInfo,
  IconPlus,
  IconReset,
  IconWarning,
} from "@/components/icons";
import {
  MAX_QUESTION_LENGTH,
  MIN_QUESTION_LENGTH,
  SOURCE_CHOICES,
  type ErrorResponse,
  type GuideResponse,
  type Passage,
  type Reading,
  type SourceChoice,
} from "@/lib/types";

type Phase = "idle" | "loading" | "done" | "error";
type CopyState = "idle" | "copied" | "failed";

const SHORT_LABELS: Record<SourceChoice, string> = {
  both: "Both",
  gita: "Gita",
  arthashastra: "Arthashastra",
};

const SUGGESTIONS = [
  {
    label: "I am afraid to fail",
    text: "I keep holding back from starting something I care about because I am afraid I will fail. How do I move forward without letting fear decide for me?",
  },
  {
    label: "A conflict at work",
    text: "I feel undermined by a colleague at work, and I am starting to resent them. How do I respond firmly without losing my composure or my integrity?",
  },
  {
    label: "I keep comparing myself",
    text: "I keep comparing my life to other people's and feel behind. How do I find peace with where I am and focus on my own path?",
  },
  {
    label: "Should I take the risk?",
    text: "I have a safe job and an offer to do something that matters more to me, with less security. How do I decide whether to take the risk?",
  },
];

const LOADING_MESSAGES = [
  "Weighing what you have shared…",
  "Turning to the Bhagavad Gita…",
  "Consulting Kautilya's Arthashastra…",
  "Finding one clear next step…",
];

function SourceCard({
  kind,
  passage,
}: {
  kind: "gita" | "arthashastra";
  passage: Passage;
}) {
  const isGita = kind === "gita";
  const citation =
    passage.citation ||
    (isGita ? "Bhagavad Gita" : "Arthashastra");

  return (
    <article className={`source-card source-card--${kind}`}>
      <header className="source-card__head">
        <span className="source-card__glyph" lang="sa" aria-hidden="true">
          {isGita ? "गी" : "अ"}
        </span>
        <div>
          <span className="source-card__kicker">
            {isGita ? "The inner compass" : "The practical strategist"}
          </span>
          <h4>{isGita ? "Bhagavad Gita" : "Arthashastra"}</h4>
        </div>
      </header>

      <div className="source-card__cite">
        <IconBook />
        <span>{citation}</span>
      </div>

      {passage.passage ? (
        <blockquote className="source-card__quote">
          “{passage.passage}”
        </blockquote>
      ) : null}

      {passage.teaching ? (
        <p className="source-card__body">{passage.teaching}</p>
      ) : null}

      {passage.application ? (
        <div className="source-card__apply">
          <span>For you</span>
          <p>{passage.application}</p>
        </div>
      ) : null}
    </article>
  );
}

function buildCopyText(reading: Reading, demo: boolean): string {
  const lines: string[] = [`Nīti reading — ${reading.title}`, "", reading.summary, ""];

  if (reading.gita.application || reading.gita.teaching) {
    lines.push(
      `BHAGAVAD GITA${reading.gita.citation ? ` — ${reading.gita.citation}` : ""}`,
    );
    if (reading.gita.passage) lines.push(`"${reading.gita.passage}"`);
    if (reading.gita.teaching) lines.push(reading.gita.teaching);
    if (reading.gita.application) lines.push(`For you: ${reading.gita.application}`);
    lines.push("");
  }

  if (reading.arthashastra.application || reading.arthashastra.teaching) {
    lines.push(
      `ARTHASHASTRA${reading.arthashastra.citation ? ` — ${reading.arthashastra.citation}` : ""}`,
    );
    if (reading.arthashastra.passage) {
      lines.push(`"${reading.arthashastra.passage}"`);
    }
    if (reading.arthashastra.teaching) lines.push(reading.arthashastra.teaching);
    if (reading.arthashastra.application) {
      lines.push(`For you: ${reading.arthashastra.application}`);
    }
    lines.push("");
  }

  lines.push("NEXT STEPS");
  reading.steps.forEach((step, index) => {
    lines.push(`${index + 1}. ${step.title} — ${step.detail}`);
  });
  lines.push("", `A question to carry: ${reading.reflection}`, "");
  lines.push(
    demo
      ? "(Example reading. Gemini is not connected yet.)"
      : "(Generated with Gemini for reflection. Not professional advice.)",
  );

  return lines.join("\n");
}

export default function CounselDesk() {
  const [question, setQuestion] = useState("");
  const [source, setSource] = useState<SourceChoice>("both");
  const [phase, setPhase] = useState<Phase>("idle");
  const [reading, setReading] = useState<Reading | null>(null);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checked, setChecked] = useState<boolean[]>([]);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [loadingStep, setLoadingStep] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  const trimmedLength = question.trim().length;
  const nearLimit = question.length > MAX_QUESTION_LENGTH * 0.9;

  useEffect(() => {
    if (phase !== "loading") return;

    setLoadingStep(0);
    const timer = window.setInterval(() => {
      setLoadingStep((step) => (step + 1) % LOADING_MESSAGES.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function submitQuestion() {
    const trimmed = question.trim();

    if (trimmed.length < MIN_QUESTION_LENGTH) {
      setError("Please add a little more detail about your situation.");
      setPhase("error");
      return;
    }

    setPhase("loading");
    setError(null);
    setReading(null);
    setCopyState("idle");

    try {
      const response = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, source }),
      });

      const data = (await response.json().catch(() => null)) as
        | GuideResponse
        | ErrorResponse
        | null;

      if (!response.ok) {
        const message =
          data && "error" in data && data.error
            ? data.error
            : "Something went wrong while preparing the reading. Please try again.";
        throw new Error(message);
      }

      if (!data || !("reading" in data) || !data.reading) {
        throw new Error("The reading came back incomplete. Please try again.");
      }

      setReading(data.reading);
      setDemo(Boolean(data.meta?.demo));
      setChecked(data.reading.steps.map(() => false));
      setPhase("done");

      if (window.matchMedia("(max-width: 980px)").matches) {
        window.setTimeout(() => {
          resultRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong while preparing the reading. Please try again.",
      );
      setPhase("error");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuestion();
  }

  function handleSuggestion(text: string) {
    setQuestion(text);
    if (phase === "error") {
      setError(null);
      setPhase("idle");
    }
    textareaRef.current?.focus({ preventScroll: true });
  }

  function toggleStep(index: number) {
    setChecked((previous) =>
      previous.map((value, itemIndex) =>
        itemIndex === index ? !value : value,
      ),
    );
  }

  function resetDesk() {
    setQuestion("");
    setSource("both");
    setPhase("idle");
    setReading(null);
    setDemo(false);
    setError(null);
    setChecked([]);
    setCopyState("idle");
    window.setTimeout(() => {
      document
        .getElementById("ask")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!window.matchMedia("(max-width: 760px)").matches) {
        textareaRef.current?.focus({ preventScroll: true });
      }
    }, 50);
  }

  async function copyReading() {
    if (!reading) return;

    try {
      await navigator.clipboard.writeText(buildCopyText(reading, demo));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState("idle"), 2200);
  }

  const hasGita = Boolean(
    reading &&
      (reading.gita.application ||
        reading.gita.teaching ||
        reading.gita.passage),
  );
  const hasArthashastra = Boolean(
    reading &&
      (reading.arthashastra.application ||
        reading.arthashastra.teaching ||
        reading.arthashastra.passage),
  );
  const hasBoth = hasGita && hasArthashastra;

  const copyLabel =
    copyState === "copied"
      ? "Copied to clipboard"
      : copyState === "failed"
        ? "Could not copy"
        : "Copy reading";

  return (
    <div className="counsel-desk">
      <div className="desk-input">
        <form className="desk-form" onSubmit={handleSubmit} noValidate>
          <div className="form-head">
            <p className="kicker">Your situation</p>
            <h3>What is weighing on you?</h3>
            <p>
              Write it as you would tell a trusted friend. The messy version is
              welcome.
            </p>
          </div>

          <div className="field">
            <div className="field__head">
              <label className="field-label" htmlFor="question">
                In your own words
              </label>
              <span className="field__hint">At least {MIN_QUESTION_LENGTH} characters</span>
            </div>
            <textarea
              ref={textareaRef}
              id="question"
              name="question"
              className="question-input"
              placeholder="I am torn between the life that feels safe and the one that feels like mine…"
              value={question}
              maxLength={MAX_QUESTION_LENGTH}
              onChange={(event) => {
                setQuestion(event.target.value);
                if (phase === "error") {
                  setError(null);
                  setPhase("idle");
                }
              }}
              onKeyDown={(event) => {
                if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                  event.preventDefault();
                  void submitQuestion();
                }
              }}
              aria-describedby="question-help"
              disabled={phase === "loading"}
            />
            <div className="textarea-meta" id="question-help">
              <span>Tip: Ctrl or ⌘ + Enter sends it.</span>
              <span className={nearLimit ? "char-count--warn" : undefined}>
                {question.length}/{MAX_QUESTION_LENGTH}
              </span>
            </div>
          </div>

          <div className="field">
            <div className="field__head">
              <span className="field-label" id="lens-label">
                Choose your lens
              </span>
              <span className="field__hint">Let one text speak, or both</span>
            </div>
            <div
              className="segmented"
              role="radiogroup"
              aria-labelledby="lens-label"
            >
              {SOURCE_CHOICES.map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  role="radio"
                  aria-checked={source === choice.value}
                  aria-label={choice.label}
                  className={`segmented__btn ${
                    source === choice.value ? "is-active" : ""
                  }`}
                  onClick={() => setSource(choice.value)}
                  disabled={phase === "loading"}
                >
                  {SHORT_LABELS[choice.value]}
                </button>
              ))}
            </div>
          </div>

          {error ? (
            <div className="inline-error" role="alert">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            className="submit-btn"
            disabled={phase === "loading"}
          >
            {phase === "loading" ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Seeking counsel…
              </>
            ) : (
              <>
                Seek counsel
                <span className="submit-btn__icon" aria-hidden="true">
                  <IconArrowRight />
                </span>
              </>
            )}
          </button>

          <div className="suggestions">
            <span className="suggestions__label">Or start with a common knot</span>
            <div className="suggestion-list">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion.label}
                  type="button"
                  className="suggestion-chip"
                  onClick={() => handleSuggestion(suggestion.text)}
                  disabled={phase === "loading"}
                >
                  <IconPlus />
                  {suggestion.label}
                </button>
              ))}
            </div>
          </div>

          <p className="privacy-line">
            <IconInfo />
            <span>
              Leave out names and private details. Your question goes to Gemini
              only to create this reading. Nīti does not store it.
            </span>
          </p>
        </form>
      </div>

      <div className="desk-output" aria-live="polite">
        {phase === "idle" ? (
          <div className="output-idle">
            <div className="idle-emblem" aria-hidden="true">
              नी
            </div>
            <p className="kicker">Your reading</p>
            <h3>A clearer view begins here.</h3>
            <p className="idle-copy">
              Share your situation and Nīti will read it through two classical
              lenses. You will get a focused answer, not a lecture.
            </p>
            <ol className="idle-list">
              <li>
                <span className="idle-list__num">01</span>
                <div>
                  <strong>The heart of the matter</strong>
                  <p>What is really being asked beneath the surface.</p>
                </div>
              </li>
              <li>
                <span className="idle-list__num">02</span>
                <div>
                  <strong>Two classical lenses</strong>
                  <p>Guidance from the Gita and the Arthashastra.</p>
                </div>
              </li>
              <li>
                <span className="idle-list__num">03</span>
                <div>
                  <strong>Your next step</strong>
                  <p>Three small actions you can begin this week.</p>
                </div>
              </li>
              <li>
                <span className="idle-list__num">04</span>
                <div>
                  <strong>A question to carry</strong>
                  <p>One thought to sit with after the answer.</p>
                </div>
              </li>
            </ol>
          </div>
        ) : null}

        {phase === "loading" ? (
          <div className="output-loading" role="status">
            <div className="loading-orbit" aria-hidden="true">
              <span className="loading-orbit__core">नी</span>
            </div>
            <p className="kicker">Reading slowly</p>
            <h3>{LOADING_MESSAGES[loadingStep]}</h3>
            <p className="loading-copy">
              Good counsel takes a moment. Your situation is being read with
              care.
            </p>
            <div className="skeleton" aria-hidden="true">
              <span style={{ width: "34%" }} />
              <span style={{ width: "96%" }} />
              <span style={{ width: "88%" }} />
              <span style={{ width: "72%" }} />
              <span style={{ width: "46%" }} />
            </div>
            <p className="loading-foot">This usually takes 5–15 seconds.</p>
          </div>
        ) : null}

        {phase === "error" ? (
          <div className="output-error" role="alert">
            <div className="error-mark" aria-hidden="true">
              <IconWarning />
            </div>
            <p className="kicker">Something got in the way</p>
            <h3>We could not complete that reading.</h3>
            <p>{error}</p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => void submitQuestion()}
            >
              Try again
            </button>
          </div>
        ) : null}

        {phase === "done" && reading ? (
          <div className="reading" ref={resultRef}>
            <div className="reading__head">
              <div>
                <p className="kicker">Your reading</p>
                <h3>{reading.title}</h3>
              </div>
              {demo ? (
                <div className="demo-banner" role="status">
                  <IconInfo />
                  <p>
                    <strong>Example reading.</strong> Gemini is not connected
                    yet, so this is a sample answer, not a personal reading.
                  </p>
                </div>
              ) : null}
            </div>

            <p className="reading__echo">You asked: “{question.trim()}”</p>

            <section className="reading__summary-block" aria-labelledby="summary-label">
              <div className="section-label" id="summary-label">
                <span>01</span> The heart of the matter
              </div>
              <p className="reading__summary">{reading.summary}</p>
            </section>

            {hasGita || hasArthashastra ? (
              <div
                className={`source-grid ${hasBoth ? "" : "source-grid--single"}`}
              >
                {hasGita ? <SourceCard kind="gita" passage={reading.gita} /> : null}
                {hasArthashastra ? (
                  <SourceCard kind="arthashastra" passage={reading.arthashastra} />
                ) : null}
              </div>
            ) : null}

            <section className="steps-section" aria-labelledby="steps-label">
              <div className="steps-head">
                <div>
                  <div className="section-label" id="steps-label">
                    <span>02</span> Your next step
                  </div>
                  <h4>Three moves for the days ahead</h4>
                </div>
                <p>Tap a step when it is done.</p>
              </div>
              <div className="steps-list">
                {reading.steps.map((step, index) => (
                  <label
                    key={`${step.title}-${index}`}
                    className={`step-item ${checked[index] ? "is-done" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checked[index])}
                      onChange={() => toggleStep(index)}
                    />
                    <span className="step-check" aria-hidden="true">
                      <IconCheck />
                    </span>
                    <span className="step-text">
                      <strong>{step.title}</strong>
                      <span>{step.detail}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section className="reflection-card" aria-labelledby="reflection-label">
              <span className="reflection-card__label" id="reflection-label">
                A question to carry
              </span>
              <p className="reflection-card__quote">“{reading.reflection}”</p>
              <span className="reflection-card__mark" aria-hidden="true">
                ”
              </span>
            </section>

            <div className="reading__actions">
              <button
                type="button"
                className="action-btn action-btn--accent"
                onClick={() => void copyReading()}
                aria-live="polite"
              >
                {copyState === "copied" ? <IconCheck /> : <IconCopy />}
                {copyLabel}
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={resetDesk}
              >
                <IconReset />
                Ask a new question
              </button>
            </div>

            <p className="reading__fineprint">
              Nīti offers reflective guidance, not professional advice. For
              medical, legal, financial or mental-health concerns, speak with a
              qualified person. In an emergency, contact local emergency
              services.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
