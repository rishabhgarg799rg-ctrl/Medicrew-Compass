"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clipboard,
  Download,
  Eye,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  QUICK_CONTEXT_FIELDS,
  TOTAL_SLIDES,
  QUESTION_SLIDES,
  Slide,
  slides
} from "@/lib/compass-data";
import VisualArt from "@/components/VisualArt";

type QuickContext = {
  respondent: string;
  businessName: string;
  kalkajiAddress: string;
  faridabadAddress: string;
  faridabadStatus: string;
  officialLinks: string;
  onlineAccuracy: string;
  onlineAccuracyNote: string;
};

type Answers = {
  quickContext: QuickContext;
  questions: Record<string, string>;
  optionalTrust: string;
  anythingElse: string;
};

type ToastState = {
  kind: "idle" | "copied" | "downloaded" | "shared" | "fallback" | "cleared" | "error";
  message: string;
};

const STORAGE_KEY = "medicrew-compass-responses";

const emptyAnswers: Answers = {
  quickContext: {
    respondent: "",
    businessName: "",
    kalkajiAddress: "",
    faridabadAddress: "",
    faridabadStatus: "",
    officialLinks: "",
    onlineAccuracy: "",
    onlineAccuracyNote: ""
  },
  questions: QUESTION_SLIDES.reduce<Record<string, string>>((acc, slide) => {
    if (slide.answerKey) acc[slide.answerKey] = "";
    return acc;
  }, {}),
  optionalTrust: "",
  anythingElse: ""
};

function getValueOrFallback(value: string) {
  const trimmed = value.trim();
  return trimmed.length ? trimmed : "Not answered";
}

function generateMarkdown(answers: Answers) {
  const generatedAt = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date());

  const quickContext = QUICK_CONTEXT_FIELDS.map(
    (field) => `**${field.label}:** ${getValueOrFallback(answers.quickContext[field.key])}`
  ).join("\n\n");

  const questions = QUESTION_SLIDES.map((slide) => {
    const answer = slide.answerKey ? answers.questions[slide.answerKey] || "" : "";
    return `## ${slide.labelText}\n\n**${slide.question}**\n\n${getValueOrFallback(answer)}`;
  }).join("\n\n");

  return `# Medicrew Compass — Responses

Generated on: ${generatedAt}

## Quick Context

${quickContext}

${questions}

## Optional Trust and Compliance Context

${getValueOrFallback(answers.optionalTrust)}

## Anything Else Shared

${getValueOrFallback(answers.anythingElse)}
`;
}

function deepMergeAnswers(saved: Partial<Answers>): Answers {
  return {
    quickContext: {
      ...emptyAnswers.quickContext,
      ...(saved.quickContext || {})
    },
    questions: {
      ...emptyAnswers.questions,
      ...(saved.questions || {})
    },
    optionalTrust: saved.optionalTrust || "",
    anythingElse: saved.anythingElse || ""
  };
}

export default function MedicrewCompass() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [hydrated, setHydrated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string>("");
  const [toast, setToast] = useState<ToastState>({ kind: "idle", message: "" });
  const [reviewOpen, setReviewOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const skipNextSaveRef = useRef(true);

  const slide = slides[activeIndex];
  const progress = ((activeIndex + 1) / TOTAL_SLIDES) * 100;

  /* eslint-disable react-hooks/set-state-in-effect -- localStorage hydration must run after mount. */
  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setAnswers(deepMergeAnswers(JSON.parse(raw) as Partial<Answers>));
        setLastSavedAt("Restored from this device");
      } catch {
        setLastSavedAt("");
      }
    }
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    const time = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date());
    setLastSavedAt(`Saved on this device ${time}`);
  }, [answers, hydrated]);

  const markdown = useMemo(() => generateMarkdown(answers), [answers]);

  const goTo = useCallback(
    (nextIndex: number) => {
      const bounded = Math.max(0, Math.min(TOTAL_SLIDES - 1, nextIndex));
      setDirection(bounded >= activeIndex ? 1 : -1);
      setActiveIndex(bounded);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [activeIndex]
  );

  const updateQuestion = (key: string, value: string) => {
    setAnswers((current) => ({
      ...current,
      questions: {
        ...current.questions,
        [key]: value
      }
    }));
  };

  const updateQuickContext = (key: keyof QuickContext, value: string) => {
    setAnswers((current) => ({
      ...current,
      quickContext: {
        ...current.quickContext,
        [key]: value
      }
    }));
  };

  const updateOptional = (key: "optionalTrust" | "anythingElse", value: string) => {
    setAnswers((current) => ({
      ...current,
      [key]: value
    }));
  };

  const downloadResponses = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Medicrew-Compass-Responses.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setToast({ kind: "downloaded", message: "Response file downloaded." });
  };

  const copyResponses = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setToast({ kind: "copied", message: "All responses copied." });
    } catch {
      setToast({
        kind: "error",
        message: "Copy was blocked by this browser. Download the response file instead."
      });
    }
  };

  const shareResponses = async () => {
    const file = new File([markdown], "Medicrew-Compass-Responses.md", {
      type: "text/markdown"
    });
    const nav = navigator as Navigator & {
      canShare?: (data: ShareData & { files?: File[] }) => boolean;
    };

    try {
      if (nav.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "Medicrew Compass Responses",
          text: "Medicrew Compass responses are attached.",
          files: [file]
        } as ShareData & { files: File[] });
        setToast({ kind: "shared", message: "Share sheet opened with the response file." });
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: "Medicrew Compass Responses",
          text: markdown
        });
        setToast({ kind: "shared", message: "Share sheet opened with copied response text." });
        return;
      }

      setToast({
        kind: "fallback",
        message: "Download the response file and send it to Rishabh on WhatsApp."
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setToast({
        kind: "fallback",
        message: "Download the response file and send it to Rishabh on WhatsApp."
      });
    }
  };

  const clearResponses = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    skipNextSaveRef.current = true;
    setAnswers(emptyAnswers);
    setClearOpen(false);
    setReviewOpen(false);
    setToast({ kind: "cleared", message: "Responses cleared from this device." });
    goTo(0);
  };

  return (
    <main className="screen-min relative overflow-hidden bg-ivory text-charcoal">
      <TopBar activeIndex={activeIndex} progress={progress} savedLabel={lastSavedAt} />

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.section
          key={slide.id}
          data-slide-id={slide.id}
          custom={direction}
          variants={{
            enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 34 : -34 }),
            center: { opacity: 1, x: 0 },
            exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -34 : 34 })
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="screen-min relative flex items-stretch pt-20 md:pt-24"
        >
          <div className="absolute inset-0 md:hidden">
            <VisualArt kind={slide.visual} index={activeIndex} />
            <div className="absolute inset-0 bg-ivory/62" />
          </div>

          <div
            className={`relative z-10 grid w-full gap-0 md:grid-cols-[48fr_52fr] ${
              slide.visualSide === "right" ? "md:[&>.visual-wrap]:order-2" : ""
            }`}
          >
            <div className="visual-wrap hidden min-h-full p-4 md:block lg:p-6">
              <div className="relative h-full min-h-[calc(100vh-7rem)] overflow-hidden rounded-[28px] shadow-soft">
                <VisualArt kind={slide.visual} index={activeIndex} />
              </div>
            </div>

            <div className="flex min-h-[calc(100svh-5rem)] items-center px-4 pb-28 pt-4 md:min-h-[calc(100vh-6rem)] md:px-8 md:pb-8 lg:px-14">
              <div className="glass-panel w-full rounded-[24px] border border-white/60 px-5 py-6 shadow-soft md:bg-transparent md:shadow-none md:backdrop-blur-0 lg:px-10 lg:py-10">
                {slide.type === "cover" && <CoverSlide slide={slide} onBegin={() => goTo(1)} />}
                {slide.type === "quick-context" && (
                  <QuickContextSlide
                    answers={answers.quickContext}
                    updateQuickContext={updateQuickContext}
                  />
                )}
                {slide.type === "question" && slide.answerKey && (
                  <QuestionSlide
                    slide={slide}
                    value={answers.questions[slide.answerKey] || ""}
                    onChange={(value) => updateQuestion(slide.answerKey!, value)}
                  />
                )}
                {slide.type === "final" && (
                  <FinalSlide
                    slide={slide}
                    optionalTrust={answers.optionalTrust}
                    anythingElse={answers.anythingElse}
                    updateOptional={updateOptional}
                    openReview={() => setReviewOpen(true)}
                    downloadResponses={downloadResponses}
                    copyResponses={copyResponses}
                    shareResponses={shareResponses}
                    openClear={() => setClearOpen(true)}
                  />
                )}

                {slide.type !== "cover" && (
                  <NavigationControls
                    activeIndex={activeIndex}
                    goBack={() => goTo(activeIndex - 1)}
                    goForward={() => goTo(activeIndex + 1)}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      {slide.type === "cover" && (
        <button
          type="button"
          data-testid="desktop-cover-cta"
          onClick={() => goTo(1)}
          className="focus-ring fixed bottom-6 left-8 z-40 hidden min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-bold text-ivory shadow-soft transition hover:bg-forest/92 md:inline-flex"
        >
          Begin the reflection
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <MobileControls
        activeIndex={activeIndex}
        slideType={slide.type}
        goBack={() => goTo(activeIndex - 1)}
        goForward={() => goTo(activeIndex + 1)}
        onBegin={() => goTo(1)}
      />

      <Toast toast={toast} dismiss={() => setToast({ kind: "idle", message: "" })} />

      {reviewOpen && (
        <ReviewModal
          answers={answers}
          close={() => setReviewOpen(false)}
          downloadResponses={downloadResponses}
          copyResponses={copyResponses}
          shareResponses={shareResponses}
        />
      )}

      {clearOpen && (
        <ConfirmClearModal close={() => setClearOpen(false)} clearResponses={clearResponses} />
      )}
    </main>
  );
}

function TopBar({
  activeIndex,
  progress,
  savedLabel
}: {
  activeIndex: number;
  progress: number;
  savedLabel: string;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-ivory/88 px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 bg-white/70 text-forest">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-serifDisplay text-xl font-semibold leading-none text-forest">
              Medicrew Compass
            </p>
            <p className="truncate text-xs font-medium text-forest/58">{savedLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm font-semibold text-forest">
          <span>
            {String(activeIndex + 1).padStart(2, "0")} / {TOTAL_SLIDES}
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-eucalyptus/70 px-3 py-1 text-xs text-forest/75 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Local only
          </span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-forest/10">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="h-px bg-clay"
        />
      </div>
    </header>
  );
}

function CoverSlide({ slide, onBegin }: { slide: Slide; onBegin: () => void }) {
  return (
    <div className="mx-auto max-w-3xl">
      <p className="mb-4 inline-flex items-center rounded-full border border-forest/12 bg-white/55 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-forest/70">
        Private reflection
      </p>
      <h1 className="font-serifDisplay text-5xl font-semibold leading-[0.95] text-forest md:text-6xl lg:text-7xl">
        {slide.heading}
      </h1>
      <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-charcoal/80 md:text-xl">
        {slide.subheading}
      </p>
      <div className="mt-6 space-y-3 text-sm leading-6 text-charcoal/76 md:text-[15px]">
        {slide.body?.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onBegin}
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-bold text-ivory shadow-soft transition hover:bg-forest/92"
        >
          Begin the reflection
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </button>
        <p className="text-sm font-medium text-forest/68">
          Your answers stay on this device until you choose to download or share them.
        </p>
      </div>
    </div>
  );
}

function QuickContextSlide({
  answers,
  updateQuickContext
}: {
  answers: QuickContext;
  updateQuickContext: (key: keyof QuickContext, value: string) => void;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <SlideHeading
        eyebrow="Quick context"
        title="A little context before we begin"
        helper="All fields are optional. These details simply help the later report understand the current Medicrew footprint and what may need clarification."
      />
      <div className="mt-7 grid gap-5">
        <OptionGroup
          label="Who is responding?"
          value={answers.respondent}
          options={["Kishan", "Swati", "Both together", "Other"]}
          onChange={(value) => updateQuickContext("respondent", value)}
        />
        <SoftInput
          label="Official business name"
          value={answers.businessName}
          onChange={(value) => updateQuickContext("businessName", value)}
        />
        <SoftInput
          label="Kalkaji address or Google Maps link"
          value={answers.kalkajiAddress}
          onChange={(value) => updateQuickContext("kalkajiAddress", value)}
        />
        <SoftInput
          label="Faridabad locality or address, if finalised"
          value={answers.faridabadAddress}
          onChange={(value) => updateQuickContext("faridabadAddress", value)}
        />
        <OptionGroup
          label="Faridabad status"
          value={answers.faridabadStatus}
          options={["Planning", "Setup underway", "Nearly ready", "Already operating", "Unsure"]}
          onChange={(value) => updateQuickContext("faridabadStatus", value)}
        />
        <SoftTextarea
          label="Other official links you recognise"
          value={answers.officialLinks}
          onChange={(value) => updateQuickContext("officialLinks", value)}
          placeholder="Google Maps, Justdial, WhatsApp Business, website or any others"
          minRows="min-h-24"
          testId="quick-officialLinks"
        />
        <OptionGroup
          label="Are the addresses, timings, doctors and services currently shown online accurate?"
          value={answers.onlineAccuracy}
          options={["Yes", "Partly", "Not sure", "Needs correction"]}
          onChange={(value) => updateQuickContext("onlineAccuracy", value)}
        />
        <SoftTextarea
          label="Optional explanation"
          value={answers.onlineAccuracyNote}
          onChange={(value) => updateQuickContext("onlineAccuracyNote", value)}
          placeholder="Anything that appears outdated, unclear or worth correcting online"
          minRows="min-h-24"
          testId="quick-onlineAccuracyNote"
        />
      </div>
    </div>
  );
}

function QuestionSlide({
  slide,
  value,
  onChange
}: {
  slide: Slide;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <SlideHeading eyebrow={slide.labelText} title={slide.question || ""} helper={slide.helper} />
      <div className="mt-8">
        <SoftTextarea
          label="Your reflection"
          hideLabel
          value={value}
          onChange={onChange}
          placeholder={slide.placeholder}
          minRows="min-h-[15rem] md:min-h-[20rem]"
          testId={`answer-${slide.answerKey}`}
        />
      </div>
    </div>
  );
}

function FinalSlide({
  slide,
  optionalTrust,
  anythingElse,
  updateOptional,
  openReview,
  downloadResponses,
  copyResponses,
  shareResponses,
  openClear
}: {
  slide: Slide;
  optionalTrust: string;
  anythingElse: string;
  updateOptional: (key: "optionalTrust" | "anythingElse", value: string) => void;
  openReview: () => void;
  downloadResponses: () => void;
  copyResponses: () => void;
  shareResponses: () => void;
  openClear: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <SlideHeading eyebrow="Final note" title={slide.heading || ""} helper={slide.body} />
      <div className="mt-7 grid gap-5">
        <SoftTextarea
          label="Broadly, are the required store licences and doctor arrangements in place or being arranged? Are health-related posts checked by a qualified doctor before publishing? Is there anything around health claims, medicine delivery, online consultation, customer privacy or online listings that you would want the report to flag for professional confirmation?"
          value={optionalTrust}
          onChange={(value) => updateOptional("optionalTrust", value)}
          minRows="min-h-36"
          testId="optional-trust"
        />
        <SoftTextarea
          label="Anything else you would like to share? You may mention important brands stocked, known competitors, software currently used, or any photos/voice notes/brochures you plan to send separately on WhatsApp."
          value={anythingElse}
          onChange={(value) => updateOptional("anythingElse", value)}
          minRows="min-h-32"
          testId="anything-else"
        />
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <ActionButton
          icon={Eye}
          label="Review Answers"
          onClick={openReview}
          variant="primary"
          testId="open-review"
        />
        <ActionButton
          icon={Download}
          label="Download Responses"
          onClick={downloadResponses}
          testId="download-responses"
        />
        <ActionButton
          icon={Clipboard}
          label="Copy All Responses"
          onClick={copyResponses}
          testId="copy-responses"
        />
        <ActionButton
          icon={Share2}
          label="Share Responses"
          onClick={shareResponses}
          testId="share-responses"
        />
      </div>
      <div className="mt-5 flex flex-col gap-3 text-sm leading-6 text-forest/68">
        <p>Photos or voice notes can be sent separately to Rishabh on WhatsApp.</p>
        <p>
          Nothing is submitted to a server by this website. Your answers remain on this device until
          you choose to share or download them.
        </p>
      </div>
      <button
        type="button"
        onClick={openClear}
        data-testid="open-clear"
        className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full border border-clay/30 px-4 py-2 text-sm font-bold text-clay transition hover:bg-clay/10"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Clear Responses
      </button>
    </div>
  );
}

function SlideHeading({
  eyebrow,
  title,
  helper
}: {
  eyebrow?: string;
  title: string;
  helper?: string;
}) {
  return (
    <div>
      {eyebrow && (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-clay">{eyebrow}</p>
      )}
      <h1 className="font-serifDisplay text-4xl font-semibold leading-[1.02] text-forest md:text-6xl">
        {title}
      </h1>
      {helper && <p className="mt-5 text-base leading-8 text-charcoal/72 md:text-lg">{helper}</p>}
    </div>
  );
}

function OptionGroup({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-forest">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(selected ? "" : option)}
              className={`focus-ring inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-bold transition ${
                selected
                  ? "border-forest bg-forest text-ivory"
                  : "border-forest/15 bg-white/58 text-forest hover:border-forest/35"
              }`}
              aria-pressed={selected}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function SoftInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-forest">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring min-h-12 w-full rounded-2xl border border-forest/14 bg-white/66 px-4 text-base text-charcoal shadow-sm transition placeholder:text-charcoal/36 focus:border-clay"
      />
    </label>
  );
}

function SoftTextarea({
  label,
  hideLabel,
  value,
  onChange,
  placeholder,
  minRows = "min-h-32",
  testId
}: {
  label: string;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minRows?: string;
  testId?: string;
}) {
  return (
    <label className="block">
      <span className={`${hideLabel ? "sr-only" : "mb-2 block"} text-sm font-bold text-forest`}>
        {label}
      </span>
      <textarea
        data-testid={testId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`focus-ring ${minRows} w-full rounded-[22px] border border-forest/14 bg-white/68 px-4 py-4 text-[17px] leading-8 text-charcoal shadow-sm transition placeholder:text-charcoal/34 focus:border-clay md:px-5 md:py-5 md:text-lg`}
      />
    </label>
  );
}

function NavigationControls({
  activeIndex,
  goBack,
  goForward
}: {
  activeIndex: number;
  goBack: () => void;
  goForward: () => void;
}) {
  return (
    <div className="mt-8 hidden items-center justify-between gap-4 md:flex">
      <button
        type="button"
        onClick={goBack}
        disabled={activeIndex === 0}
        data-testid="desktop-back"
        className="focus-ring inline-flex min-h-12 items-center rounded-full border border-forest/16 bg-white/54 px-5 py-3 text-sm font-bold text-forest transition hover:border-forest/35 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
        Back
      </button>
      {activeIndex < TOTAL_SLIDES - 1 && (
        <button
          type="button"
          onClick={goForward}
          data-testid="desktop-next"
          className="focus-ring inline-flex min-h-12 items-center rounded-full bg-forest px-5 py-3 text-sm font-bold text-ivory transition hover:bg-forest/92"
        >
          Continue
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function MobileControls({
  activeIndex,
  slideType,
  goBack,
  goForward,
  onBegin
}: {
  activeIndex: number;
  slideType: Slide["type"];
  goBack: () => void;
  goForward: () => void;
  onBegin: () => void;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-ivory/88 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      {slideType === "cover" ? (
        <button
          type="button"
          onClick={onBegin}
          data-testid="mobile-begin"
          className="focus-ring flex min-h-12 w-full items-center justify-center rounded-full bg-forest px-5 text-sm font-bold text-ivory"
        >
          Begin the reflection
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </button>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goBack}
            disabled={activeIndex === 0}
            data-testid="mobile-back"
            className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-forest/16 bg-white/62 px-4 text-sm font-bold text-forest disabled:opacity-40"
          >
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back
          </button>
          {activeIndex < TOTAL_SLIDES - 1 ? (
            <button
              type="button"
              onClick={goForward}
              data-testid="mobile-next"
              className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-forest px-4 text-sm font-bold text-ivory"
            >
              Continue
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="mobile-top"
              className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-forest px-4 text-sm font-bold text-ivory"
            >
              <ChevronDown className="mr-2 h-4 w-4 rotate-180" aria-hidden="true" />
              Top
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  variant = "secondary",
  testId
}: {
  icon: typeof Download;
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  testId?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-4 py-3 text-sm font-bold transition ${
        variant === "primary"
          ? "bg-forest text-ivory hover:bg-forest/92"
          : "border border-forest/16 bg-white/62 text-forest hover:border-forest/35"
      }`}
    >
      <Icon className="mr-2 h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  );
}

function Toast({ toast, dismiss }: { toast: ToastState; dismiss: () => void }) {
  if (toast.kind === "idle") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-24 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-forest/12 bg-forest px-4 py-3 text-sm font-semibold text-ivory shadow-soft md:bottom-8"
      role="status"
    >
      <div className="flex items-start justify-between gap-4">
        <span>{toast.message}</span>
        <button type="button" onClick={dismiss} aria-label="Dismiss notification">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}

function ReviewModal({
  answers,
  close,
  downloadResponses,
  copyResponses,
  shareResponses
}: {
  answers: Answers;
  close: () => void;
  downloadResponses: () => void;
  copyResponses: () => void;
  shareResponses: () => void;
}) {
  return (
    <ModalShell close={close} title="Review Answers">
      <div className="space-y-8">
        <ReviewSection title="Quick Context">
          {QUICK_CONTEXT_FIELDS.map((field) => (
            <ReviewItem
              key={field.key}
              question={field.label}
              answer={answers.quickContext[field.key]}
            />
          ))}
        </ReviewSection>
        {QUESTION_SLIDES.map((slide) => (
          <ReviewSection key={slide.id} title={slide.labelText || "Question"}>
            <ReviewItem
              question={slide.question || ""}
              answer={slide.answerKey ? answers.questions[slide.answerKey] : ""}
            />
          </ReviewSection>
        ))}
        <ReviewSection title="Optional Trust and Compliance Context">
          <ReviewItem question="Optional note" answer={answers.optionalTrust} />
        </ReviewSection>
        <ReviewSection title="Anything Else Shared">
          <ReviewItem question="Additional context" answer={answers.anythingElse} />
        </ReviewSection>
      </div>
      <div className="sticky bottom-0 -mx-5 mt-8 grid gap-3 border-t border-forest/10 bg-ivory/94 px-5 py-4 backdrop-blur sm:grid-cols-3">
        <ActionButton
          icon={Download}
          label="Download"
          onClick={downloadResponses}
          testId="review-download"
        />
        <ActionButton
          icon={Clipboard}
          label="Copy"
          onClick={copyResponses}
          testId="review-copy"
        />
        <ActionButton
          icon={Share2}
          label="Share"
          onClick={shareResponses}
          variant="primary"
          testId="review-share"
        />
      </div>
    </ModalShell>
  );
}

function ConfirmClearModal({
  close,
  clearResponses
}: {
  close: () => void;
  clearResponses: () => void;
}) {
  return (
    <ModalShell close={close} title="Clear Responses">
      <p className="text-base leading-7 text-charcoal/75">
        This will remove all saved Medicrew Compass answers from this browser on this device. It
        cannot be undone.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={close}
          data-testid="cancel-clear"
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full border border-forest/16 bg-white px-5 text-sm font-bold text-forest"
        >
          Keep Responses
        </button>
        <button
          type="button"
          onClick={clearResponses}
          data-testid="confirm-clear"
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-clay px-5 text-sm font-bold text-white"
        >
          Clear Responses
        </button>
      </div>
    </ModalShell>
  );
}

function ModalShell({
  close,
  title,
  children
}: {
  close: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-forest/42 px-4 py-6 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="mx-auto max-w-4xl overflow-hidden rounded-[28px] border border-white/70 bg-ivory shadow-soft"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-ivory/95 px-5 py-4 backdrop-blur">
          <h2 className="font-serifDisplay text-3xl font-semibold text-forest">{title}</h2>
          <button
            type="button"
            onClick={close}
            data-testid="modal-close"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/12 bg-white text-forest"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 py-6">{children}</div>
      </motion.div>
    </div>
  );
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 font-serifDisplay text-2xl font-semibold text-forest">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function ReviewItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-2xl border border-forest/10 bg-white/62 p-4">
      <p className="text-sm font-bold leading-6 text-forest">{question}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-charcoal/75">
        {getValueOrFallback(answer)}
      </p>
    </div>
  );
}
