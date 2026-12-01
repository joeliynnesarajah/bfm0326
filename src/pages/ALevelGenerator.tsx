import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { ArrowLeft, ChevronLeft, ChevronRight, Check, X, Eye, EyeOff, Shuffle, ImageOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  aLevelQuestions,
  EXAM_BOARDS,
  TOPICS_YEAR1,
  TOPICS_YEAR2,
  ALL_TOPICS,
  type ALevelQuestion,
} from "@/data/aLevelQuestions";

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? "-100%" : "100%", opacity: 0 }),
};

function QuestionImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  const [failed, setFailed] = useState(false);
  // Prepend Vite's base URL so paths work in both dev (/bfm0326/) and GitHub Pages
  const resolvedSrc = `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`;
  return failed ? (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted-foreground">
      <ImageOff className="h-10 w-10 opacity-40" />
      <p className="text-sm font-medium">{label} image not yet uploaded</p>
      <p className="font-mono text-xs opacity-60">{resolvedSrc}</p>
    </div>
  ) : (
    <img
      src={resolvedSrc}
      alt={alt}
      className="w-full object-contain max-h-[28rem]"
      onError={() => setFailed(true)}
    />
  );
}

const ALevelGenerator = () => {
  const [numQuestions, setNumQuestions] = useState("5");
  const [includeYear2, setIncludeYear2] = useState(false);
  const [examBoards, setExamBoards] = useState<string[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [examBoardOpen, setExamBoardOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);

  const [generated, setGenerated] = useState<ALevelQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [direction, setDirection] = useState(1);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [noResults, setNoResults] = useState(false);

  function toggleExamBoard(board: string) {
    setExamBoards((prev) =>
      prev.includes(board) ? prev.filter((b) => b !== board) : [...prev, board]
    );
  }

  function toggleTopic(topic: string) {
    setTopics((prev) => {
      if (prev.includes(topic)) return prev.filter((t) => t !== topic);
      if (prev.length >= 5) return prev;
      return [...prev, topic];
    });
  }

  function handleGenerate() {
    const pool = aLevelQuestions.filter((q) => {
      if (!includeYear2 && q.year === 2) return false;
      if (examBoards.length > 0 && q.examBoards.length > 0 && !q.examBoards.some((b) => examBoards.includes(b))) return false;
      if (topics.length > 0 && !topics.includes(q.topic)) return false;
      return true;
    });

    if (pool.length === 0) {
      setNoResults(true);
      setHasGenerated(false);
      return;
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setGenerated(shuffled.slice(0, Math.min(parseInt(numQuestions), shuffled.length)));
    setCurrentIndex(0);
    setShowAnswer(false);
    setDirection(1);
    setHasGenerated(true);
    setNoResults(false);
  }

  function goTo(index: number) {
    setDirection(index > currentIndex ? 1 : -1);
    setShowAnswer(false);
    setCurrentIndex(index);
  }

  const current = generated[currentIndex];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <h1 className="mb-6 text-3xl font-bold text-foreground">
          A-Level Maths Question Generator
        </h1>

        {/* Form card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm mb-6">
          {/* Row 1: num questions + year 2 toggle */}
          <div className="flex flex-wrap items-center gap-6 mb-5">
            <div className="flex items-center gap-3">
              <Label htmlFor="num-questions" className="whitespace-nowrap text-sm font-medium">
                Number of questions:
              </Label>
              <Select value={numQuestions} onValueChange={setNumQuestions}>
                <SelectTrigger id="num-questions" className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                    <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="include-year2"
                checked={includeYear2}
                onCheckedChange={(v) => {
                  setIncludeYear2(!!v);
                  if (!v) setTopics((prev) => prev.filter((t) => TOPICS_YEAR1.includes(t)));
                }}
              />
              <Label htmlFor="include-year2" className="text-sm font-medium cursor-pointer">
                Include Year 2?
              </Label>
            </div>
          </div>

          {/* Exam board multi-select */}
          <div className="mb-5">
            <Label className="mb-2 block text-sm font-medium">Exam Board:</Label>
            <Popover open={examBoardOpen} onOpenChange={setExamBoardOpen}>
              <PopoverTrigger asChild>
                <div
                  role="combobox"
                  aria-expanded={examBoardOpen}
                  className={cn(
                    "min-h-10 w-full cursor-pointer rounded-md border border-input bg-background px-3 py-2 text-sm transition-colors",
                    "hover:border-ring focus:outline-none focus:ring-2 focus:ring-ring",
                    "flex flex-wrap gap-1.5 items-center"
                  )}
                >
                  {examBoards.length === 0 ? (
                    <span className="text-muted-foreground">Search exam boards…</span>
                  ) : (
                    examBoards.map((b) => (
                      <Badge
                        key={b}
                        variant="secondary"
                        className="gap-1 pr-1 cursor-pointer"
                        onClick={(e) => { e.stopPropagation(); toggleExamBoard(b); }}
                      >
                        {b}
                        <X className="h-3 w-3" />
                      </Badge>
                    ))
                  )}
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search boards…" />
                  <CommandList>
                    <CommandEmpty>No boards found.</CommandEmpty>
                    <CommandGroup>
                      {EXAM_BOARDS.map((board) => (
                        <CommandItem
                          key={board}
                          value={board}
                          onSelect={() => toggleExamBoard(board)}
                        >
                          <Check className={cn("mr-2 h-4 w-4", examBoards.includes(board) ? "opacity-100" : "opacity-0")} />
                          {board}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* Topics multi-select */}
          <div className="mb-6">
            <Label className="mb-2 block text-sm font-medium">Topics (max: 5):</Label>
            <Popover open={topicsOpen} onOpenChange={setTopicsOpen}>
              <PopoverTrigger asChild>
                <div
                  role="combobox"
                  aria-expanded={topicsOpen}
                  className={cn(
                    "min-h-10 w-full cursor-pointer rounded-md border border-input bg-background px-3 py-2 text-sm transition-colors",
                    "hover:border-ring focus:outline-none focus:ring-2 focus:ring-ring",
                    "flex flex-wrap gap-1.5 items-center"
                  )}
                >
                  {topics.length === 0 ? (
                    <span className="text-muted-foreground">Search topics…</span>
                  ) : (
                    topics.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className="gap-1 pr-1 cursor-pointer"
                        onClick={(e) => { e.stopPropagation(); toggleTopic(t); }}
                      >
                        {t}
                        <X className="h-3 w-3" />
                      </Badge>
                    ))
                  )}
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <Command>
                  <CommandInput placeholder="Search topics…" />
                  <CommandList>
                    <CommandEmpty>No topics found.</CommandEmpty>
                    <CommandGroup heading="Year 1">
                      {TOPICS_YEAR1.map((topic) => (
                        <CommandItem
                          key={topic}
                          value={topic}
                          onSelect={() => toggleTopic(topic)}
                          disabled={!topics.includes(topic) && topics.length >= 5}
                        >
                          <Check className={cn("mr-2 h-4 w-4", topics.includes(topic) ? "opacity-100" : "opacity-0")} />
                          {topic}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                    {includeYear2 && (
                      <CommandGroup heading="Year 2">
                        {TOPICS_YEAR2.map((topic) => (
                          <CommandItem
                            key={topic}
                            value={topic}
                            onSelect={() => toggleTopic(topic)}
                            disabled={!topics.includes(topic) && topics.length >= 5}
                          >
                            <Check className={cn("mr-2 h-4 w-4", topics.includes(topic) ? "opacity-100" : "opacity-0")} />
                            {topic}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {topics.length >= 5 && (
              <p className="mt-1.5 text-xs text-muted-foreground">Maximum of 5 topics selected.</p>
            )}
          </div>

          <Button onClick={handleGenerate} className="w-full" size="lg">
            <Shuffle className="mr-2 h-4 w-4" />
            Generate Questions
          </Button>
        </div>

        {/* No results message */}
        {noResults && (
          <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
            No questions found matching your filters. Try adjusting the exam board or topics, or enable Year 2.
          </div>
        )}

        {/* Slideshow */}
        {hasGenerated && generated.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
          >
            {/* Slide header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline">{current?.topic}</Badge>
                <Badge variant={current?.year === 2 ? "default" : "secondary"}>
                  Year {current?.year}
                </Badge>
              </div>
              <span className="text-sm font-medium tabular-nums text-muted-foreground">
                {currentIndex + 1} / {generated.length}
              </span>
            </div>

            {/* Slide content — clips the enter/exit animation */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="p-6"
                >
                  {/* Question image */}
                  <div className="rounded-xl overflow-hidden border border-border bg-muted/20 mb-4">
                    <QuestionImage
                      src={current?.questionImage}
                      alt={`Question ${currentIndex + 1}`}
                      label="Question"
                    />
                  </div>

                  {/* Answer (revealed on toggle) */}
                  <AnimatePresence>
                    {showAnswer && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-xl overflow-hidden border border-primary/30 bg-primary/5">
                          <div className="border-b border-primary/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                            Answer
                          </div>
                          <QuestionImage
                            src={current?.answerImage}
                            alt={`Answer ${currentIndex + 1}`}
                            label="Answer"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation footer */}
            <div className="border-t border-border px-6 py-4 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => goTo(currentIndex - 1)}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-1" /> Previous
              </Button>

              <Button
                variant={showAnswer ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAnswer((v) => !v)}
              >
                {showAnswer ? (
                  <><EyeOff className="h-4 w-4 mr-1.5" /> Hide Answer</>
                ) : (
                  <><Eye className="h-4 w-4 mr-1.5" /> Show Answer</>
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => goTo(currentIndex + 1)}
                disabled={currentIndex === generated.length - 1}
              >
                Next <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-1.5 pb-4">
              {generated.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to question ${i + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-200",
                    i === currentIndex
                      ? "w-6 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground/50"
                  )}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ALevelGenerator;
