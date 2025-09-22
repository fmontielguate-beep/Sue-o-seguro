
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizProps {
  questions: Question[];
  onQuizComplete: (score: number) => void;
  isLastModule: boolean;
}

const Quiz: React.FC<QuizProps> = ({ questions, onQuizComplete, isLastModule }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    if (isSubmitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[questionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let currentScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswerIndex) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setIsSubmitted(true);
  };

  const allQuestionsAnswered = selectedAnswers.every(answer => answer !== null);

  return (
    <div className="mt-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Test de Autoevaluación</h3>
      <div className="space-y-6">
        {questions.map((q, qIndex) => (
          <div key={qIndex} className={`p-4 rounded-lg border ${isSubmitted ? 'border-transparent' : 'border-gray-200'}`}>
            <p className="font-semibold text-gray-800 mb-3">{qIndex + 1}. {q.questionText}</p>
            <div className="space-y-2">
              {q.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === oIndex;
                const isCorrect = q.correctAnswerIndex === oIndex;
                
                let optionClass = 'quiz-option border-2 border-gray-300 hover:border-sky-400';
                if (isSubmitted) {
                  if (isCorrect) {
                     optionClass = 'quiz-option correct';
                  } else if (isSelected && !isCorrect) {
                     optionClass = 'quiz-option incorrect';
                  } else {
                     optionClass = 'quiz-option border-2 border-gray-300 opacity-70';
                  }
                } else if(isSelected) {
                    optionClass = 'quiz-option border-2 border-sky-500 bg-sky-100'
                }

                return (
                  <button
                    key={oIndex}
                    onClick={() => handleAnswerSelect(qIndex, oIndex)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-3 rounded-md transition-all duration-200 flex items-center ${optionClass}`}
                  >
                    <span className={`w-5 h-5 mr-3 rounded-full border-2 ${isSelected ? 'bg-sky-500 border-sky-500' : 'border-gray-400'}`}></span>
                    {option}
                    {isSubmitted && isCorrect && <span className="ml-auto text-green-600 font-bold">✓ Correcto</span>}
                    {isSubmitted && isSelected && !isCorrect && <span className="ml-auto text-red-600 font-bold">✗ Incorrecto</span>}
                  </button>
                );
              })}
            </div>
             {isSubmitted && selectedAnswers[qIndex] !== q.correctAnswerIndex && (
                <div className="mt-3 p-3 bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 rounded-r-lg">
                    <p><strong className="font-bold">Explicación:</strong> {q.explanation}</p>
                </div>
            )}
          </div>
        ))}
      </div>

      {!isSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={!allQuestionsAnswered}
          className="mt-8 w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300"
        >
          Revisar Respuestas
        </button>
      ) : (
        <div className="mt-8 text-center p-6 bg-teal-50 rounded-lg">
            <h4 className="text-xl font-bold text-teal-800">Resultado del Test</h4>
            <p className="text-3xl font-bold text-teal-600 my-2">{score} / {questions.length}</p>
            <p className="text-gray-700 mb-4">{score === questions.length ? "¡Excelente! Todas tus respuestas son correctas." : "¡Buen trabajo! Sigue aprendiendo."}</p>
            <button
                onClick={() => onQuizComplete(score)}
                className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 ease-in-out shadow-lg"
            >
                {isLastModule ? 'Finalizar Curso' : 'Siguiente Módulo'}
            </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;