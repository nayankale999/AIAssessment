"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CORE_QUESTIONS, ASSESSMENT_DOMAINS } from "@/config/questionnaire";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import { EvidenceUpload } from "./EvidenceUpload";

export function AssessmentForm() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const question = CORE_QUESTIONS[currentIdx];
  const domain = ASSESSMENT_DOMAINS.find((d) => d.id === question.domainId);
  const progress = ((currentIdx) / CORE_QUESTIONS.length) * 100;

  const handleScore = (score: number) => {
    setResponses((prev) => ({ ...prev, [question.id]: score }));
  };

  const handleNext = () => {
    if (responses[question.id] === undefined) return;
    if (currentIdx < CORE_QUESTIONS.length - 1) {
      setCurrentIdx((c) => c + 1);
    } else {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bento-card text-center py-16">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Assessment Completed</h3>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Your responses have been recorded. The Scoring Agent is evaluating maturity and generating reports.
        </p>
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm overflow-auto text-left mx-auto max-w-lg mb-8">
          <pre>{JSON.stringify(responses, null, 2)}</pre>
        </div>
        <button className="px-6 py-2 bg-brand-600 text-white rounded-full font-medium hover:bg-brand-500 transition">
          View Dashboard
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bento-card">
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2 text-slate-500">
          <span>{domain?.name}</span>
          <span>{currentIdx + 1} / {CORE_QUESTIONS.length}</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 dark:bg-gray-700">
          <div className="bg-brand-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="min-h-[250px]"
        >
          <h3 className="text-2xl font-semibold mb-8 text-foreground">{question.prompt}</h3>

          <div className="space-y-3">
            {[
              { score: 0, label: "Nascent: Ad hoc, not defined." },
              { score: 25, label: "Emerging: Early pockets, mostly self-reported." },
              { score: 50, label: "Operational: Defined approach, partly active." },
              { score: 75, label: "Scaled: Repeatable across functions, measurable." },
              { score: 100, label: "Leading: Embedded natively into rhythm, evidence-backed." }
            ].map((opt) => {
              const isSelected = responses[question.id] === opt.score;
              return (
                <button
                  key={opt.score}
                  onClick={() => handleScore(opt.score)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${
                    isSelected 
                      ? "border-brand-500 bg-brand-50 dark:bg-brand-500/10 shadow-[0_0_0_1px_rgba(59,130,246,1)]" 
                      : "border-slate-200 dark:border-slate-700 hover:border-brand-300 dark:hover:border-slate-500"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? "border-brand-500" : "border-slate-300 dark:border-slate-600"}`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />}
                    </div>
                    <span className={isSelected ? "text-brand-900 dark:text-brand-100 font-medium" : "text-slate-700 dark:text-slate-300"}>
                      {opt.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <EvidenceUpload questionId={question.id} />
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-6">
        <button
          onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
          disabled={currentIdx === 0}
          className="px-4 py-2 font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-50 flex items-center gap-2 transition"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <button
          onClick={handleNext}
          disabled={responses[question.id] === undefined}
          className="px-8 py-3 bg-brand-600 text-white rounded-full font-medium hover:bg-brand-500 disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed transition flex items-center gap-2 shadow-lg shadow-brand-500/20"
        >
          {currentIdx === CORE_QUESTIONS.length - 1 ? "Submit Assessment" : "Next Question"} 
          {currentIdx !== CORE_QUESTIONS.length - 1 && <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  );
}
