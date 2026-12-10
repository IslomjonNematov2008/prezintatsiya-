import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/presentationData';

export const QuizPanel: React.FC = () => {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(selected).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (selected[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (qId: number, optionIdx: number) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/15 bg-[#060d1f]/75 p-5 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Tezkor Bilim Sinovi
          </h3>
          <p className="text-xs text-slate-300">
            Javoblarni belgilang va natijani tekshiring · <span className="tabular-nums">{answeredCount}/{QUIZ_QUESTIONS.length}</span> tanlandi
          </p>
        </div>

        <div className="flex items-center gap-2">
          {submitted && (
            <span className="font-mono text-sm font-semibold text-amber-300 tabular-nums">
              Natija: {correctCount} / {QUIZ_QUESTIONS.length}
            </span>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Qayta boshlash
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {QUIZ_QUESTIONS.map((q, idx) => {
          const userChoice = selected[q.id];
          const isCorrect = userChoice === q.correctIndex;

          return (
            <div
              key={q.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div>
                <p className="mb-2.5 text-sm font-medium text-white leading-snug">
                  <span className="mr-1.5 font-mono text-amber-300 tabular-nums">{idx + 1}.</span>
                  {q.question}
                </p>

                <div className="grid grid-cols-1 gap-1.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = userChoice === optIdx;
                    let btnStyle =
                      'border-white/12 bg-white/[0.04] text-slate-200 hover:bg-white/10';
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100';
                      } else if (isPicked && !isCorrect) {
                        btnStyle = 'border-rose-400/60 bg-rose-500/20 text-rose-100';
                      }
                    } else if (isPicked) {
                      btnStyle = 'border-amber-400/70 bg-amber-400/20 text-amber-100';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {submitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                        )}
                        {submitted && isPicked && optIdx !== q.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-300" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitted && (
                <p className="text-xs leading-relaxed text-slate-300 border-t border-white/10 pt-2">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={answeredCount === 0}
            onClick={() => setSubmitted(true)}
            className="rounded-lg bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            Javoblarni tekshirish
          </button>
        </div>
      )}
    </div>
  );
};
