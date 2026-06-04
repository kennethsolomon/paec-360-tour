'use client';

import { useState } from 'react';
import { X, HelpCircle, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { QuizHotspot } from '@/data/scenes';

interface QuizModalProps {
  hotspot: QuizHotspot;
  onClose: () => void;
}

export default function QuizModal({ hotspot, onClose }: QuizModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setShowResult(true);
    }
  };

  const isCorrect = selectedAnswer === hotspot.correctAnswer;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-fade-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:text-stone-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium text-blue-100">Quick Quiz</span>
          </div>
          <h2 className="text-xl font-bold" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Test Your Knowledge
          </h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Question */}
          <p className="text-lg font-medium text-stone-800 mb-6">
            {hotspot.quizQuestion}
          </p>

          {/* Answers */}
          <div className="space-y-3 mb-6">
            {hotspot.quizAnswers.map((answer, index) => {
              let buttonClass = 'w-full p-4 rounded-xl border-2 text-left transition-all ';

              if (showResult) {
                if (index === hotspot.correctAnswer) {
                  buttonClass += 'border-green-500 bg-green-50 text-green-800';
                } else if (index === selectedAnswer && !isCorrect) {
                  buttonClass += 'border-red-500 bg-red-50 text-red-800';
                } else {
                  buttonClass += 'border-stone-200 text-stone-400';
                }
              } else if (selectedAnswer === index) {
                buttonClass += 'border-blue-500 bg-blue-50 text-blue-800';
              } else {
                buttonClass += 'border-stone-200 hover:border-blue-300 hover:bg-blue-50 text-stone-700';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={showResult}
                  className={buttonClass}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-current/10 flex items-center justify-center text-sm font-semibold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{answer}</span>
                    {showResult && index === hotspot.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                    )}
                    {showResult && index === selectedAnswer && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result */}
          {showResult && (
            <div className={`p-4 rounded-xl mb-6 ${
              isCorrect
                ? 'bg-green-50 border border-green-200'
                : 'bg-amber-50 border border-amber-200'
            }`}>
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-amber-500 flex-shrink-0" />
                )}
                <div>
                  <p className={`font-semibold ${isCorrect ? 'text-green-800' : 'text-amber-800'}`}>
                    {isCorrect ? 'Correct!' : 'Not quite right'}
                  </p>
                  <p className={`text-sm mt-1 ${isCorrect ? 'text-green-700' : 'text-amber-700'}`}>
                    {hotspot.answerExplanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            {!showResult ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
              >
                Check Answer
              </Button>
            ) : (
              <Button
                onClick={onClose}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
              >
                Continue Exploring
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
