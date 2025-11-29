import React, { useState } from 'react';
import { MicroQuestion, LanguageCode } from '../types';

interface MicroQuestionModalProps {
  questionData: MicroQuestion;
  onComplete: (success: boolean) => void;
  onNextScene: () => void;
  language: LanguageCode;
}

const MicroQuestionModal: React.FC<MicroQuestionModalProps> = ({ 
  questionData, 
  onComplete,
  onNextScene,
  language
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = (optionId: string, correct: boolean) => {
    setSelectedOptionId(optionId);
    setHasSubmitted(true);
    setIsCorrect(correct);
    onComplete(correct);
  };

  // Get translated question or fallback
  const translatedQuestion =
    questionData.translations?.[language] ?? questionData.question;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      data-language={language}
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border-4 border-brand-purple/50 relative overflow-hidden">
        
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-purple/20 rounded-full"></div>

        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Great Job! 🎉</h2>
          <p className="text-center text-gray-600 mb-6">Scene complete. Can you answer this?</p>
          
          <div className="bg-brand-yellow/20 p-4 rounded-xl mb-6">
            <h3 className="text-xl font-bold text-center text-gray-800">
              {translatedQuestion}
            </h3>
          </div>

          <div className="space-y-3">
            {questionData.options.map((option) => {
              const translatedLabel =
                option.translations?.[language] ?? option.label;

              return (
                <button
                  key={option.id}
                  onClick={() => !hasSubmitted && handleSubmit(option.id, option.isCorrect)}
                  disabled={hasSubmitted}
                  className={`
                    w-full p-4 rounded-xl font-bold text-lg transition-all transform
                    border-2 flex justify-between items-center
                    ${hasSubmitted && selectedOptionId === option.id 
                      ? (option.isCorrect ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800')
                      : 'bg-white border-gray-200 hover:border-brand-purple hover:bg-purple-50 text-gray-700'
                    }
                    ${hasSubmitted && !selectedOptionId && 'opacity-50'}
                  `}
                >
                  <span>{translatedLabel}</span>
                  {hasSubmitted && selectedOptionId === option.id && (
                    <span>{option.isCorrect ? '✅' : '❌'}</span>
                  )}
                </button>
              );
            })}
          </div>

          {hasSubmitted && (
            <div className="mt-6 animate-slide-up">
              {isCorrect ? (
                <div className="text-center">
                  <p className="text-green-600 font-bold mb-4 text-xl">
                    Correct! You are a star! ⭐
                  </p>
                  <button 
                    onClick={onNextScene}
                    className="bg-brand-green text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-green-600 hover:scale-105 transition-transform"
                  >
                    Next Scene ➡️
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-red-500 font-bold mb-4">Oops! Try again.</p>
                  <button 
                    onClick={() => {
                      setHasSubmitted(false);
                      setSelectedOptionId(null);
                    }}
                    className="bg-brand-orange text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-orange-600"
                  >
                    Retry 🔄
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MicroQuestionModal;
