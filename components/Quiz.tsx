'use client';

import { useState, useEffect } from 'react';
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
  const [showGoodLuck, setShowGoodLuck] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setShowGoodLuck(false), 3000);
    return () => clearTimeout(timer);
  }, []);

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
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.6,
          type: "spring",
          stiffness: 100
        }}
        className="w-full max-w-5xl relative"
      >
        <div 
          className="relative overflow-hidden rounded-[3rem] p-8 md:p-12 lg:p-16"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0.8) 100%)',
            backdropFilter: 'blur(40px) saturate(200%)',
            WebkitBackdropFilter: 'blur(40px) saturate(200%)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: `
              0 25px 80px rgba(0, 0, 0, 0.25),
              0 15px 40px rgba(0, 0, 0, 0.15),
              0 5px 15px rgba(0, 0, 0, 0.1),
              0 0 0 1px rgba(0, 0, 0, 0.05),
              inset 0 1px 0 rgba(255, 255, 255, 0.8),
              inset 0 -1px 0 rgba(255, 255, 255, 0.2)
            `,
            maskImage: 'linear-gradient(to bottom, black, black)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, black)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/30 to-white/40 rounded-[3rem]"></div>
          
          <div className="absolute top-0 left-0 right-0 h-2/5 bg-gradient-to-b from-white/35 via-white/12 to-transparent rounded-t-[3rem]"></div>
          
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/10 to-transparent rounded-b-[3rem]"></div>
          
          <div className="absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-white/6 rounded-[3rem]"></div>
          
          <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-gradient-to-r from-white/15 to-transparent rounded-l-[3rem]"></div>
          <div className="absolute right-0 top-0 bottom-0 w-1/4 bg-gradient-to-l from-white/10 to-transparent rounded-r-[3rem]"></div>
          
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/18 to-transparent rounded-[3rem]"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear"
            }}
          />
          
          <div className="absolute inset-0 opacity-[0.015]">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(100, 116, 139, 0.2) 1px, transparent 0)`,
              backgroundSize: '60px 60px'
            }}></div>
          </div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-center mb-8 relative z-10"
          >
            <motion.div 
              className="bg-slate-100 rounded-[1rem] px-5 py-3 mb-6 inline-block shadow-md"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-slate-700 text-sm md:text-base font-semibold">Keep Learning!</p>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            className="text-center mb-10 relative z-10"
          >
            <motion.h2 
              className="text-2xl md:text-3xl lg:text-4xl font-serif text-slate-800 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Your <span className="italic">Final score</span> is
            </motion.h2>
            <motion.div 
              className="flex items-baseline justify-center gap-3 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: 0.5,
                type: "spring",
                stiffness: 200,
                damping: 10
              }}
            >
              <motion.span 
                className="text-7xl md:text-9xl lg:text-[10rem] font-bold text-slate-700"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.7,
                  ease: "easeInOut"
                }}
              >
                {score}
              </motion.span>
              <motion.span 
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                %
              </motion.span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring", stiffness: 150 }}
              className="flex items-center justify-center gap-3 mb-2 relative"
            >
              <motion.div
                animate={{
                  rotate: [0, -10, 10, -10, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 0.8,
                  delay: 1.2,
                  repeat: 2,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-yellow-500"
                >
                  <motion.path
                    d="M6 9H4C3.44772 9 3 9.44772 3 10V11C3 13.7614 5.23858 16 8 16H16C18.7614 16 21 13.7614 21 11V10C21 9.44772 20.5523 9 20 9H18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                  />
                  <motion.path
                    d="M6 9V7C6 4.79086 7.79086 3 10 3H14C16.2091 3 18 4.79086 18 7V9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                  />
                  <motion.path
                    d="M6 9L4 12M18 9L20 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                  />
                  <motion.path
                    d="M12 7L13 10L16 10L13.5 12L14.5 15L12 13L9.5 15L10.5 12L8 10L11 10L12 7Z"
                    fill="currentColor"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.4, type: "spring" }}
                  />
                </svg>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="text-slate-700 text-base md:text-lg font-semibold"
              >
                {score >= 80 ? "Excellent work!" : score >= 60 ? "Good job!" : "Keep practicing!"}
              </motion.p>
              
              {score >= 80 && (
                <>
                  {[-1, 0, 1].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{
                        left: i === -1 ? '-30px' : i === 0 ? '50%' : 'calc(100% + 10px)',
                        top: i === 0 ? '-20px' : '50%',
                        transform: 'translate(-50%, -50%)'
                      }}
                      initial={{ 
                        opacity: 0, 
                        scale: 0,
                        rotate: 0
                      }}
                      animate={{ 
                        opacity: [0, 1, 0],
                        scale: [0, 1.2, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{
                        duration: 2,
                        delay: 1.5 + Math.abs(i) * 0.3,
                        repeat: Infinity,
                        repeatDelay: 1.5
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-400">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                      </svg>
                    </motion.div>
                  ))}
                </>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring" }}
            className="text-center relative z-10"
          >
            <motion.button
              onClick={handleStartAgain}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-slate-300/90 to-slate-400/90 hover:from-slate-400 hover:to-slate-500 backdrop-blur-md text-slate-800 font-semibold px-10 py-4 rounded-2xl shadow-xl transition-all duration-300 relative overflow-hidden border border-white/30 focus:outline-none focus:ring-2 focus:ring-slate-300/50 focus:ring-offset-2"
              style={{
                boxShadow: '0 8px 32px rgba(148, 163, 184, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
              }}
              aria-label="Start the quiz again"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent rounded-2xl"></div>
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-2xl"></div>
              <span className="relative z-10">Start Again</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  const question = questions[currentQuestion];
  const isAllAnswered = selectedAnswers.every(answer => answer !== -1);

  return (
    <div className="w-full max-w-5xl relative">
      <AnimatePresence>
        {showGoodLuck && isMounted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ 
              duration: 0.6,
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
            className="absolute -left-12 md:-left-16 bottom-32 md:bottom-40 z-10"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative bg-white rounded-[2rem] px-6 py-4 shadow-2xl border-2 border-blue-200 mb-2"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 85%, 88% 85%, 78% 100%, 68% 85%, 0% 85%)',
              }}
            >
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-blue-900 font-bold text-base md:text-lg"
                style={{ fontFamily: 'Comic Sans MS, cursive' }}
              >
                Best of Luck! 🍀
              </motion.p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: [1, 1.15, 1],
              }}
              transition={{ 
                delay: 0.6,
                scale: {
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }
              }}
              className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2"
            >
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.ellipse
                  cx="40"
                  cy="50"
                  rx="16"
                  ry="18"
                  fill="#FFB6C1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 150 }}
                />
                <motion.ellipse
                  cx="24"
                  cy="36"
                  rx="10"
                  ry="12"
                  fill="#FFB6C1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.75, type: "spring", stiffness: 150 }}
                />
                <motion.ellipse
                  cx="56"
                  cy="36"
                  rx="10"
                  ry="12"
                  fill="#FFB6C1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 150 }}
                />
                <motion.ellipse
                  cx="16"
                  cy="24"
                  rx="8"
                  ry="10"
                  fill="#FFB6C1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.85, type: "spring", stiffness: 150 }}
                />
                <motion.ellipse
                  cx="64"
                  cy="24"
                  rx="8"
                  ry="10"
                  fill="#FFB6C1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9, type: "spring", stiffness: 150 }}
                />
                <motion.circle
                  cx="32"
                  cy="48"
                  r="2"
                  fill="#FF69B4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                />
                <motion.circle
                  cx="40"
                  cy="48"
                  r="2"
                  fill="#FF69B4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.05 }}
                />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="2"
                  fill="#FF69B4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.6,
          type: "spring",
          stiffness: 100,
          damping: 15
        }}
        className="w-full"
      >
        <div 
          className="relative overflow-hidden rounded-[3rem] p-8 md:p-12 lg:p-16"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0.8) 100%)',
            backdropFilter: 'blur(40px) saturate(200%)',
            WebkitBackdropFilter: 'blur(40px) saturate(200%)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: `
              0 25px 80px rgba(0, 0, 0, 0.25),
              0 15px 40px rgba(0, 0, 0, 0.15),
              0 5px 15px rgba(0, 0, 0, 0.1),
              0 0 0 1px rgba(0, 0, 0, 0.05),
              inset 0 1px 0 rgba(255, 255, 255, 0.8),
              inset 0 -1px 0 rgba(255, 255, 255, 0.2)
            `,
            maskImage: 'linear-gradient(to bottom, black, black)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, black)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/30 to-white/40 rounded-[3rem]"></div>
          
          <div className="absolute top-0 left-0 right-0 h-2/5 bg-gradient-to-b from-white/35 via-white/12 to-transparent rounded-t-[3rem]"></div>
          
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-white/10 to-transparent rounded-b-[3rem]"></div>
          
          <div className="absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-white/6 rounded-[3rem]"></div>
          
          <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-gradient-to-r from-white/15 to-transparent rounded-l-[3rem]"></div>
          <div className="absolute right-0 top-0 bottom-0 w-1/4 bg-gradient-to-l from-white/10 to-transparent rounded-r-[3rem]"></div>
          
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/18 to-transparent rounded-[3rem]"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear"
            }}
          />
          
          <div className="absolute inset-0 opacity-[0.015]">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(100, 116, 139, 0.2) 1px, transparent 0)`,
              backgroundSize: '60px 60px'
            }}></div>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6 relative z-10"
          >
            <motion.h1 
              className="text-3xl md:text-4xl font-serif text-slate-800 mb-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              Test Your Knowledge
            </motion.h1>
            <motion.p 
              className="text-sm md:text-base text-slate-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Answer all questions to see your results
            </motion.p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8 relative z-10" 
            role="progressbar" 
            aria-valuenow={currentQuestion + 1} 
            aria-valuemin={1} 
            aria-valuemax={questions.length} 
            aria-label={`Question ${currentQuestion + 1} of ${questions.length}`}
          >
            <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 rounded-full"
                initial={{ width: '0%' }}
                animate={{ 
                  width: `${((currentQuestion + 1) / questions.length) * 100}%` 
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </motion.div>
            </div>
            
            <div className="flex justify-between mt-4">
              {questions.map((_, index) => {
                const isCompleted = index < currentQuestion;
                const isCurrent = index === currentQuestion;
                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.2 }}
                    className="relative"
                  >
                    <motion.div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-500 ${
                        isCompleted
                          ? 'bg-gradient-to-br from-slate-400 to-slate-300 text-slate-800 shadow-lg'
                          : isCurrent
                          ? 'bg-gradient-to-br from-slate-500 to-slate-400 text-slate-800 shadow-xl scale-110'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                      animate={isCurrent ? {
                        scale: [1, 1.15, 1],
                      } : {}}
                      transition={isCurrent ? {
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      } : {}}
                    >
                      {isCompleted ? (
                        <motion.svg
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </motion.svg>
                      ) : (
                        index + 1
                      )}
                    </motion.div>
                    {isCurrent && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-slate-400"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ 
                duration: 0.4,
                type: "spring",
                stiffness: 100
              }}
              className="mb-6 relative z-10"
            >
              <motion.div 
                className="bg-gradient-to-r from-slate-100 to-slate-50 rounded-[1.5rem] p-5 md:p-6 mb-6 shadow-lg border border-slate-200/60"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
              >
                <motion.h2 
                  className="text-lg md:text-xl text-slate-800 font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {question.id}. {question.question}
                </motion.h2>
              </motion.div>

              <div className="space-y-4 mb-6">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswers[currentQuestion] === index;
                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * (index + 1) }}
                      whileHover={{ 
                        scale: 1.02,
                        x: 5,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-5 rounded-[1.25rem] transition-all duration-300 font-medium relative overflow-hidden group ${
                        isSelected
                          ? 'bg-gradient-to-r from-slate-200 to-slate-100 border-2 border-slate-400 text-slate-800 shadow-xl'
                          : 'bg-slate-50/90 border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/90 hover:shadow-lg'
                      } focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2`}
                      aria-pressed={isSelected}
                      aria-label={`Select ${option}`}
                    >
                      {isSelected && (
                        <motion.div
                          className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-slate-400 to-slate-300 rounded-l-[1.25rem]"
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ type: "spring" }}
                        />
                      )}
                      
                      {isSelected && (
                        <motion.span
                          className="absolute right-4 top-1/2 transform -translate-y-1/2"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", delay: 0.2 }}
                        >
                          <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </motion.span>
                      )}
                      
                      <span className="relative z-10">{option}</span>
                    </motion.button>
                  );
                })}
              </div>
          </motion.div>
        </AnimatePresence>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex justify-between items-center relative z-10"
          >
            <motion.button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              whileHover={currentQuestion !== 0 ? { scale: 1.1, x: -3 } : {}}
              whileTap={currentQuestion !== 0 ? { scale: 0.95 } : {}}
              className={`p-4 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                currentQuestion === 0
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-100/90 backdrop-blur-sm hover:bg-slate-200/90 text-slate-700 shadow-lg border border-white/50'
              } focus:outline-none focus:ring-2 focus:ring-slate-300/50 focus:ring-offset-2`}
              style={currentQuestion !== 0 ? {
                boxShadow: '0 4px 16px rgba(148, 163, 184, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
              } : {}}
              aria-label="Previous question"
              aria-disabled={currentQuestion === 0}
            >
              {currentQuestion !== 0 && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent rounded-2xl"></div>
              )}
              <svg
                className="w-6 h-6 relative z-10"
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
            </motion.button>

            {currentQuestion === questions.length - 1 ? (
              <motion.button
                onClick={handleSubmit}
                disabled={!isAllAnswered}
                whileHover={isAllAnswered ? { scale: 1.05, y: -2 } : {}}
                whileTap={isAllAnswered ? { scale: 0.95 } : {}}
                className={`px-10 py-4 rounded-2xl font-semibold transition-all duration-300 relative overflow-hidden ${
                  isAllAnswered
                    ? 'bg-gradient-to-r from-slate-300/90 to-slate-400/90 hover:from-slate-400 hover:to-slate-500 backdrop-blur-md text-slate-800 shadow-xl border border-white/30'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                } focus:outline-none focus:ring-2 focus:ring-slate-300/50 focus:ring-offset-2`}
                style={isAllAnswered ? {
                  boxShadow: '0 8px 32px rgba(148, 163, 184, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                } : {}}
                aria-label="Submit quiz"
                aria-disabled={!isAllAnswered}
              >
                {isAllAnswered && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent rounded-2xl"></div>
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-2xl"></div>
                  </>
                )}
                <span className="relative z-10">Submit</span>
              </motion.button>
            ) : (
            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-2xl bg-slate-100/90 backdrop-blur-sm hover:bg-slate-200/90 text-slate-700 shadow-lg transition-all duration-300 border border-white/50 focus:outline-none focus:ring-2 focus:ring-slate-300/50 focus:ring-offset-2 relative overflow-hidden"
              style={{
                boxShadow: '0 4px 16px rgba(148, 163, 184, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
              }}
              aria-label="Next question"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent rounded-2xl"></div>
              <svg
                className="w-6 h-6 relative z-10"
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
            </motion.button>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

