'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What do you use to write?",
    options: ["Hammer", "Pen", "Spoon"],
    correctAnswer: 1,
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / questions.length) * 100);
    setScore(finalScore);
    setShowResults(true);
  };

  const handleStartAgain = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(-1));
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 border border-blue-100">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6"
          >
            <div className="bg-gray-100 rounded-lg px-4 py-2 mb-6 inline-block">
              <p className="text-gray-700 text-sm font-medium">Keep Learning!</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-serif text-blue-900 mb-4">
              Your <span className="italic">Final score</span> is
            </h2>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-6xl md:text-8xl font-serif text-blue-900">{score}</span>
              <span className="text-4xl md:text-6xl font-serif text-blue-900">%</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <button
              onClick={handleStartAgain}
              className="bg-blue-200 hover:bg-blue-300 text-gray-800 font-medium px-8 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              aria-label="Start the quiz again"
            >
              Start Again
            </button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  const question = questions[currentQuestion];
  const isAllAnswered = selectedAnswers.every(answer => answer !== -1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-10 border border-blue-100">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-serif text-blue-900 mb-2">
            Test Your Knowledge
          </h1>
          <p className="text-sm md:text-base text-gray-700">
            Answer all questions to see your results
          </p>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mb-6" role="progressbar" aria-valuenow={currentQuestion + 1} aria-valuemin={1} aria-valuemax={questions.length} aria-label={`Question ${currentQuestion + 1} of ${questions.length}`}>
          {questions.map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`h-1 w-8 rounded-full transition-all duration-300 ${
                index < currentQuestion
                  ? 'bg-blue-900'
                  : index === currentQuestion
                  ? 'bg-blue-900'
                  : 'bg-gray-300'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <div className="bg-blue-100 rounded-xl p-4 md:p-5 mb-6">
              <h2 className="text-lg md:text-xl text-gray-800 font-medium">
                {question.id}. {question.question}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestion] === index;
                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 font-medium ${
                      isSelected
                        ? 'bg-blue-200 border-2 border-blue-400 text-gray-800'
                        : 'bg-blue-50 border-2 border-gray-200 text-gray-700 hover:border-blue-300'
                    } focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2`}
                    aria-pressed={isSelected}
                    aria-label={`Select ${option}`}
                  >
                    {option}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`p-3 rounded-lg transition-all duration-300 ${
              currentQuestion === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:scale-110'
            } focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2`}
            aria-label="Previous question"
            aria-disabled={currentQuestion === 0}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!isAllAnswered}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                isAllAnswered
                  ? 'bg-blue-200 hover:bg-blue-300 text-gray-800 shadow-lg hover:scale-105'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              } focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2`}
              aria-label="Submit quiz"
              aria-disabled={!isAllAnswered}
            >
              Submit
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              aria-label="Next question"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

