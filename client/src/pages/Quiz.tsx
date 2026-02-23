import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { usePracticeSet, useQuestions } from "@/hooks/use-api";
import { X, CheckCircle2, XCircle, Info, ChevronRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function Quiz() {
  const [, params] = useRoute("/quiz/:id");
  const setId = parseInt(params?.id || "0");
  const [, setLocation] = useLocation();

  const { data: set, isLoading: isLoadingSet } = usePracticeSet(setId);
  const { data: questions, isLoading: isLoadingQuestions } = useQuestions(setId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const isLoading = isLoadingSet || isLoadingQuestions;
  const currentQuestion = questions?.[currentIndex];

  useEffect(() => {
    if (isFinished) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.4 },
        colors: ['#6366f1', '#10b981', '#f43f5e']
      });
    }
  }, [isFinished]);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center flex-col text-primary">
        <Loader2 className="w-10 h-10 animate-spin mb-4" />
        <p className="font-medium">Loading practice set...</p>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="h-full flex flex-col p-6">
        <button onClick={() => setLocation("/")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-6">
          <X className="w-5 h-5" />
        </button>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground text-center">No questions found in this set.</p>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="h-full flex flex-col p-6 bg-gradient-to-b from-background to-primary/5">
        <header className="flex justify-end mb-8">
          <button onClick={() => setLocation("/")} className="w-10 h-10 rounded-full bg-card shadow-sm flex items-center justify-center active:scale-95">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-primary text-white rounded-full flex items-center justify-center text-4xl font-display font-bold shadow-xl shadow-primary/30 mb-6">
            {score}/{questions.length}
          </div>
          <h1 className="text-3xl font-display font-bold mb-3 text-foreground">Great Job!</h1>
          <p className="text-muted-foreground mb-12 px-4">
            You completed the <span className="font-semibold text-foreground">{set?.title}</span> practice set.
          </p>

          <div className="w-full space-y-3">
            <button 
              onClick={() => {
                setCurrentIndex(0);
                setSelectedOption(null);
                setShowSolution(false);
                setScore(0);
                setIsFinished(false);
              }}
              className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg active:scale-[0.98] transition-all"
            >
              Try Again
            </button>
            <button 
              onClick={() => setLocation("/")}
              className="w-full py-4 bg-card text-foreground rounded-2xl font-bold text-lg border border-border shadow-sm active:scale-[0.98] transition-all"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return; // Prevent multiple selections
    setSelectedOption(index);
    setShowSolution(true);
    
    if (index === currentQuestion?.correctOptionIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedOption(null);
      setShowSolution(false);
    } else {
      setIsFinished(true);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="h-full flex flex-col bg-background relative">
      {/* Top Bar */}
      <div className="px-6 py-4 flex items-center justify-between bg-background z-10 sticky top-0">
        <button onClick={() => setLocation("/")} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center active:scale-95 transition-transform">
          <X className="w-5 h-5 text-foreground" />
        </button>
        <div className="font-semibold text-sm text-muted-foreground">
          {currentIndex + 1} of {questions.length}
        </div>
        <div className="w-10" /> {/* Spacer for alignment */}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-secondary">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out rounded-r-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Content Area - Scrollable */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-6 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col"
          >
            {/* Tags */}
            <div className="flex gap-2 mb-4">
              <span className="text-xs font-semibold px-2.5 py-1 bg-secondary text-muted-foreground rounded-md uppercase tracking-wider">
                {currentQuestion?.topic || "Topic"}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 bg-secondary text-muted-foreground rounded-md uppercase tracking-wider">
                {currentQuestion?.chapter || "Chapter"}
              </span>
            </div>

            {/* Question Text */}
            <h2 className="text-xl font-display font-bold text-foreground leading-relaxed mb-8">
              {currentQuestion?.text}
            </h2>

            {/* Options */}
            <div className="space-y-3 mb-8">
              {currentQuestion?.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctOptionIndex;
                const showStatus = selectedOption !== null;
                
                let optionClass = "bg-card border-border hover:border-primary/50 text-foreground";
                let icon = null;

                if (showStatus) {
                  if (isCorrect) {
                    optionClass = "bg-success/10 border-success text-success-foreground font-medium ring-1 ring-success";
                    icon = <CheckCircle2 className="w-5 h-5 text-success" />;
                  } else if (isSelected && !isCorrect) {
                    optionClass = "bg-destructive/10 border-destructive text-destructive-foreground font-medium ring-1 ring-destructive";
                    icon = <XCircle className="w-5 h-5 text-destructive" />;
                  } else {
                    optionClass = "bg-card border-border opacity-50";
                  }
                } else if (isSelected) {
                   optionClass = "bg-primary/10 border-primary text-primary";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 active:scale-[0.98] ${optionClass}`}
                  >
                    <span className="flex items-center gap-3 pr-4">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        showStatus && (isCorrect || isSelected) ? 'bg-transparent' : 'bg-secondary text-muted-foreground'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-base">{option}</span>
                    </span>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Solution Area */}
            <AnimatePresence>
              {showSolution && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: 10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-8"
                >
                  <div className="flex items-center gap-2 mb-2 text-primary font-bold">
                    <Info className="w-5 h-5" />
                    Solution
                  </div>
                  <p className="text-foreground leading-relaxed text-sm">
                    {currentQuestion?.solution}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Action */}
      <AnimatePresence>
        {selectedOption !== null && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent pt-12 z-20"
          >
            <button
              onClick={handleNext}
              className="w-full py-4 bg-foreground text-background rounded-2xl font-bold text-lg flex items-center justify-center shadow-2xl active:scale-[0.98] transition-transform"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
