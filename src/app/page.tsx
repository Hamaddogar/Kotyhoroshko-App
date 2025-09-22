"use client";
import React, { useState, useEffect, useRef } from "react";

const KotyhoroshkoGame = () => {
  const [currentScene, setCurrentScene] = useState("welcome");
  const [currentDay, setCurrentDay] = useState(1);
  const [peaColor, setPeaColor] = useState("rgba(139, 115, 85, 0.6)");
  const [peaQuality, setPeaQuality] = useState<string | null>(null);
  const [surveyAnswer, setSurveyAnswer] = useState("");
  const [customAnswer, setCustomAnswer] = useState("");
  const [gameScore, setGameScore] = useState(0);
  type Drop = { id: number; x: number; y: number; speed: number; type: string };
  const [drops, setDrops] = useState<Drop[]>([]);
  const [gameActive, setGameActive] = useState(false);
  const [gameTime, setGameTime] = useState(120);
  const [health, setHealth] = useState(85);
  const [plans, setPlans] = useState(75);
  const [reson, setReson] = useState(100);
  const [totalScore, setTotalScore] = useState(0);
  type CompletedDay = {
    day: number;
    score: number;
    quality: string | null;
    answer: string;
  };
  const [completedDays, setCompletedDays] = useState<CompletedDay[]>([]);
  const gameIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const surveyQuestions = [
    {
      day: 1,
      theme: "Clarity",
      question: "How clear do you feel about your path today?",
      options: [
        {
          text: "Crystal clear and focused",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.9)",
          points: 15,
        },
        {
          text: "Mostly clear with some fog",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.7)",
          points: 10,
        },
        {
          text: "Somewhat unclear",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.5)",
          points: 5,
        },
        {
          text: "Very confused and lost",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.3)",
          points: 2,
        },
        {
          text: "Seeking direction",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.6)",
          points: 7,
        },
        {
          text: "Ready to discover",
          quality: "clarity",
          color: "rgba(231, 111, 81, 0.8)",
          points: 12,
        },
      ],
    },
    {
      day: 2,
      theme: "Determination",
      question: "How strong is your resolve today?",
      options: [
        {
          text: "Unbreakable determination",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.9)",
          points: 15,
        },
        {
          text: "Strong and steady",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.7)",
          points: 10,
        },
        {
          text: "Wavering but trying",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.5)",
          points: 5,
        },
        {
          text: "Feeling weak today",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.3)",
          points: 2,
        },
        {
          text: "Building inner strength",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.6)",
          points: 7,
        },
        {
          text: "Ready to push forward",
          quality: "resolve",
          color: "rgba(72, 133, 237, 0.8)",
          points: 12,
        },
      ],
    },
    {
      day: 3,
      theme: "Harmony",
      question: "How balanced do you feel in your life?",
      options: [
        {
          text: "Perfect harmony and peace",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.9)",
          points: 15,
        },
        {
          text: "Mostly balanced",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.7)",
          points: 10,
        },
        {
          text: "Seeking balance",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.5)",
          points: 5,
        },
        {
          text: "Completely out of balance",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.3)",
          points: 2,
        },
        {
          text: "Finding my center",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.6)",
          points: 7,
        },
        {
          text: "Growing in wisdom",
          quality: "harmony",
          color: "rgba(119, 141, 103, 0.8)",
          points: 12,
        },
      ],
    },
  ];

  const getCurrentQuestion = () => {
    return (
      surveyQuestions.find((q) => q.day === Math.min(currentDay, 3)) ||
      surveyQuestions[0]
    );
  };

  const resetForNewDay = () => {
    setSurveyAnswer("");
    setCustomAnswer("");
    setGameScore(0);
    setDrops([]);
    setGameActive(false);
    setGameTime(120);
    if (gameIntervalRef.current) {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current as NodeJS.Timeout);
        gameIntervalRef.current = null;
      }
    }
  };

  const handleSurveyAnswer = (option: {
    text: string;
    quality: string;
    color: string;
    points: number;
  }) => {
    setSurveyAnswer(option.text);
    setPeaColor(option.color);
    setPeaQuality(option.quality);
    setTimeout(() => setCurrentScene("minigame"), 1000);
  };

  const startGame = () => {
    setGameActive(true);
    setGameTime(120);
    setGameScore(0);
    setDrops([]);

    gameIntervalRef.current = setInterval(() => {
      if (Math.random() < 0.3) {
        const newDrop = {
          id: Math.random(),
          x: Math.random() * 80 + 10,
          y: 0,
          speed: Math.random() * 2 + 1,
          type: Math.random() < 0.1 ? "bonus" : "normal",
        };
        setDrops((prev) => [...prev, newDrop]);
      }

      setDrops((prev) =>
        prev
          .map((drop) => ({
            ...drop,
            y: drop.y + drop.speed,
          }))
          .filter((drop) => drop.y < 100)
      );

      setGameTime((prev) => {
        if (prev <= 1) {
          setGameActive(false);
          if (gameIntervalRef.current) {
            clearInterval(gameIntervalRef.current);
          }
          gameIntervalRef.current = null;
          setTimeout(() => setCurrentScene("diary"), 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 100);
  };

  const catchDrop = (drop: Drop) => {
    setDrops((prev) => prev.filter((d) => d.id !== drop.id));
    const points = drop.type === "bonus" ? 25 : 10;
    setGameScore((prev) => prev + points);
  };

  const updateDiaryValue = (
    type: "health" | "plans" | "reson",
    change: number
  ) => {
    if (type === "health") {
      setHealth((prev) => Math.max(0, Math.min(100, prev + change)));
    } else if (type === "plans") {
      setPlans((prev) => Math.max(0, Math.min(100, prev + change)));
    } else if (type === "reson" && reson > 0) {
      setReson((prev) => Math.max(0, prev + change));
      if (change < 0) {
        const target = Math.random() > 0.5 ? "health" : "plans";
        if (target === "health") {
          setHealth((prev) => Math.min(100, prev - change));
        } else {
          setPlans((prev) => Math.min(100, prev - change));
        }
      }
    }
  };

  const completeDay = () => {
    const dayScore = gameScore + Math.floor((health + plans) / 10);
    setTotalScore((prev) => prev + dayScore);
    setCompletedDays((prev) => [
      ...prev,
      {
        day: currentDay,
        score: dayScore,
        quality: peaQuality,
        answer: surveyAnswer,
      },
    ]);

    setCurrentDay((prev) => prev + 1);
    resetForNewDay();
    setCurrentScene("start");
  };

  useEffect(() => {
    return () => {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
      }
    };
  }, []);

  // Welcome Screen
  // if (currentScene === 'welcome') {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col items-center justify-center p-6 text-white">
  //       <div className="text-center max-w-md">
  //         <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full shadow-2xl flex items-center justify-center">
  //           <span className="text-4xl">🌱</span>
  //         </div>
  //         <h1 className="text-3xl font-bold mb-4">Kotyhoroshko</h1>
  //         <h2 className="text-xl mb-6 text-blue-200">The Pea of the Soul</h2>

  //         <div className="bg-white bg-opacity-10 rounded-2xl p-6 mb-8">
  //           <p className="text-blue-100 text-sm mb-4">
  //             Embark on a 10-day psychological journey to develop three essential qualities:
  //           </p>
  //           <div className="flex justify-center gap-4 mb-4">
  //             <span className="px-3 py-1 bg-red-500 bg-opacity-20 rounded-full text-xs">Clarity</span>
  //             <span className="px-3 py-1 bg-blue-500 bg-opacity-20 rounded-full text-xs">Determination</span>
  //             <span className="px-3 py-1 bg-green-500 bg-opacity-20 rounded-full text-xs">Harmony</span>
  //           </div>
  //         </div>

  //         <button
  //           onClick={() => setCurrentScene('start')}
  //           className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all"
  //         >
  //           Begin Your Journey
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }
  // Welcome Screen
  if (currentScene === "welcome") {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-2 h-2 bg-amber-400 rounded-full opacity-60 animate-pulse"></div>
          <div
            className="absolute top-40 right-20 w-1 h-1 bg-blue-400 rounded-full opacity-70 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute bottom-32 left-16 w-1.5 h-1.5 bg-green-400 rounded-full opacity-50 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-60 left-1/3 w-1 h-1 bg-purple-400 rounded-full opacity-60 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          ></div>
          <div
            className="absolute bottom-40 right-12 w-2 h-2 bg-pink-400 rounded-full opacity-40 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 text-white">
          <div className="text-center max-w-lg">
            {/* Magical Pea with Glow Effect */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 rounded-full blur-xl opacity-30 animate-pulse w-32 h-32 mx-auto"></div>
              <div className="relative w-28 h-28 mx-auto bg-gradient-to-br from-amber-300 via-orange-400 to-amber-600 rounded-full shadow-2xl flex items-center justify-center border-4 border-white border-opacity-20">
                <div className="absolute inset-2 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full opacity-60"></div>
                <span className="text-5xl relative z-10 drop-shadow-lg">
                  🌱
                </span>
                <div className="absolute top-1 left-1/3 w-2 h-2 bg-white rounded-full opacity-80"></div>
              </div>
            </div>

            {/* Title with Enhanced Typography */}
            <div className="mb-8">
              <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-amber-200 via-orange-300 to-amber-200 bg-clip-text text-transparent tracking-wide">
                Kotyhoroshko
              </h1>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4"></div>
              <h2 className="text-2xl font-light text-amber-100 tracking-widest">
                The Pea of the Soul
              </h2>
            </div>

            {/* Enhanced Description Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 mb-10 border border-white/20 shadow-2xl">
              <p className="text-slate-200 text-lg mb-6 leading-relaxed">
                Embark on a transformative{" "}
                <span className="text-amber-300 font-semibold">
                  10-day journey
                </span>{" "}
                to unlock your inner potential
              </p>

              {/* Animated Quality Cards */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="group cursor-pointer">
                  <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-400/30 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
                    <div className="text-2xl mb-2">🦊</div>
                    <span className="text-red-200 text-sm font-medium">
                      Clarity
                    </span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-400/30 rounded-2xl p-4 hover:scale-105 transition-all duration-300"
                    style={{ animationDelay: "0.2s" }}
                  >
                    <div className="text-2xl mb-2">🐻</div>
                    <span className="text-blue-200 text-sm font-medium">
                      Determination
                    </span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div
                    className="bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-400/30 rounded-2xl p-4 hover:scale-105 transition-all duration-300"
                    style={{ animationDelay: "0.4s" }}
                  >
                    <div className="text-2xl mb-2">🦌</div>
                    <span className="text-green-200 text-sm font-medium">
                      Harmony
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-2 text-slate-300">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <span className="text-sm">
                  Daily Growth • Mindful Challenges • Personal Insights
                </span>
              </div>
            </div>

            {/* Game-like Action Button */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <button
                onClick={() => setCurrentScene("start")}
                className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white px-12 py-5 rounded-full font-bold text-xl shadow-2xl hover:scale-110 transition-all duration-300 border-2 border-amber-300/30"
              >
                <span className="flex items-center justify-center space-x-3">
                  <span>⚡</span>
                  <span>Begin Your Journey</span>
                  <span>⚡</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
              </button>
            </div>

            {/* Subtle Footer Text */}
            <div className="mt-8 text-slate-400 text-xs">
              <p>✨ A unique psychological adventure awaits ✨</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // Start Screen
  // Start Screen
  if (currentScene === "start") {
    const currentQuestion = getCurrentQuestion();

    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        {/* Animated Background Particles */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-2 h-2 bg-amber-400 rounded-full opacity-60 animate-pulse"></div>
          <div
            className="absolute top-40 right-20 w-1 h-1 bg-blue-400 rounded-full opacity-70 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute bottom-32 left-16 w-1.5 h-1.5 bg-green-400 rounded-full opacity-50 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-60 left-1/3 w-1 h-1 bg-purple-400 rounded-full opacity-60 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          ></div>
          <div
            className="absolute bottom-40 right-12 w-2 h-2 bg-pink-400 rounded-full opacity-40 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute top-32 right-1/3 w-1 h-1 bg-cyan-400 rounded-full opacity-50 animate-pulse"
            style={{ animationDelay: "2.5s" }}
          ></div>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
          <div className="w-full max-w-lg">
            {/* Floating Header with Day Info */}
            <div className="text-center mb-8">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 rounded-full blur opacity-75 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-full px-8 py-3 border-2 border-amber-300/30">
                  <span className="text-lg font-bold text-white">
                    Day {currentDay}
                  </span>
                  <span className="text-amber-100 mx-2">•</span>
                  <span className="text-amber-100 font-medium">
                    {currentQuestion.theme}
                  </span>
                </div>
              </div>

              {/* Floating Score */}
              <div className="absolute top-4 right-4">
                <div className="bg-gradient-to-br from-purple-600/90 to-purple-700/90 backdrop-blur-sm rounded-2xl px-4 py-2 border border-purple-400/30 shadow-2xl">
                  <div className="text-white text-sm">
                    <span className="text-purple-200">Total</span>
                    <div className="text-2xl font-bold text-center">
                      {totalScore}
                    </div>
                    <span className="text-purple-200 text-xs">pts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Character Cards */}
            <div className="flex justify-center gap-6 mb-10">
              <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-red-400 to-red-500 rounded-3xl p-6 border-4 border-red-300/30 shadow-2xl">
                    <div className="text-4xl mb-3 text-center filter drop-shadow-lg">
                      🦊
                    </div>
                    <div className="text-white text-center">
                      <div className="font-bold text-sm">Clarity</div>
                      <div className="w-full bg-red-300/30 rounded-full h-1.5 mt-2">
                        <div className="bg-red-100 h-1.5 rounded-full w-3/4"></div>
                      </div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-200 rounded-full opacity-80"></div>
                  </div>
                </div>
              </div>

              <div
                className="group cursor-pointer transform hover:scale-110 transition-all duration-300"
                style={{ animationDelay: "0.1s" }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-blue-400 to-blue-500 rounded-3xl p-6 border-4 border-blue-300/30 shadow-2xl">
                    <div className="text-4xl mb-3 text-center filter drop-shadow-lg">
                      🐻
                    </div>
                    <div className="text-white text-center">
                      <div className="font-bold text-sm">Resolve</div>
                      <div className="w-full bg-blue-300/30 rounded-full h-1.5 mt-2">
                        <div className="bg-blue-100 h-1.5 rounded-full w-2/3"></div>
                      </div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-200 rounded-full opacity-80"></div>
                  </div>
                </div>
              </div>

              <div
                className="group cursor-pointer transform hover:scale-110 transition-all duration-300"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative bg-gradient-to-br from-green-400 to-green-500 rounded-3xl p-6 border-4 border-green-300/30 shadow-2xl">
                    <div className="text-4xl mb-3 text-center filter drop-shadow-lg">
                      🦌
                    </div>
                    <div className="text-white text-center">
                      <div className="font-bold text-sm">Harmony</div>
                      <div className="w-full bg-green-300/30 rounded-full h-1.5 mt-2">
                        <div className="bg-green-100 h-1.5 rounded-full w-4/5"></div>
                      </div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-200 rounded-full opacity-80"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Magical Pea Path - Enhanced */}
            <div className="relative mb-10 bg-gradient-to-br from-black/20 to-black/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 via-orange-400/10 to-amber-400/10 rounded-3xl"></div>
              <div className="relative">
                <svg className="w-full h-24" viewBox="0 0 300 96">
                  <defs>
                    <linearGradient
                      id="pathGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#8B7355" stopOpacity="0.6" />
                      <stop
                        offset="50%"
                        stopColor="#D97706"
                        stopOpacity="0.8"
                      />
                      <stop
                        offset="100%"
                        stopColor="#8B7355"
                        stopOpacity="0.6"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M50 70 Q150 20 250 70"
                    stroke="url(#pathGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx="50" cy="70" r="4" fill="#8B7355" opacity="0.7" />
                  <circle cx="250" cy="70" r="4" fill="#8B7355" opacity="0.7" />
                </svg>

                {/* Animated Pea with Enhanced Effects */}
                <div
                  className="absolute"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-full blur-md opacity-60 animate-pulse"
                      style={{
                        backgroundColor: peaColor,
                        width: "24px",
                        height: "24px",
                      }}
                    ></div>
                    <div
                      className="relative w-6 h-6 rounded-full transition-all duration-1000 shadow-xl border-2 border-white/30 animate-bounce"
                      style={{
                        backgroundColor: peaColor,
                        boxShadow: `0 4px 20px ${peaColor}, 0 0 20px ${peaColor}`,
                      }}
                    >
                      <div className="absolute top-0.5 left-1.5 w-1.5 h-1.5 bg-white rounded-full opacity-70"></div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements Along Path */}
                <div className="absolute left-1/4 top-1/3 w-2 h-2 bg-amber-300 rounded-full opacity-40 animate-ping"></div>
                <div
                  className="absolute right-1/4 top-2/3 w-1.5 h-1.5 bg-orange-300 rounded-full opacity-50 animate-ping"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </div>
            </div>

            {/* Story Text with Enhanced Styling */}
            <div className="text-center mb-10">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-200 via-orange-200 to-amber-200 bg-clip-text text-transparent mb-4">
                  Where will your pea travel today, wanderer?
                </h1>
                <p className="text-slate-200 text-lg mb-4 leading-relaxed">
                  The path of{" "}
                  <span className="text-amber-300 font-semibold">
                    {currentQuestion.theme.toLowerCase()}
                  </span>{" "}
                  awaits your discovery
                </p>

                {completedDays.length > 0 && (
                  <div className="inline-flex items-center bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-400/30 rounded-full px-6 py-3 backdrop-blur-sm">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="text-emerald-200 font-medium">
                      {completedDays.length} day
                      {completedDays.length !== 1 ? "s" : ""} of growth
                      completed
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Epic Action Button */}
            <div className="text-center">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <button
                  onClick={() => setCurrentScene("survey")}
                  className="relative bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white px-12 py-6 rounded-full font-bold text-xl shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-amber-300/30"
                >
                  <span className="flex items-center justify-center space-x-4">
                    <span className="text-2xl animate-bounce">🌟</span>
                    <span>Begin Day {currentDay}</span>
                    <span
                      className="text-2xl animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    >
                      🌟
                    </span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-full group-hover:translate-x-[-300%] transition-transform duration-1000"></div>
                </button>
              </div>
            </div>

            {/* Mystical Footer */}
            <div className="mt-8 text-center">
              <div className="flex justify-center space-x-2 text-slate-400">
                <div className="w-1 h-1 bg-amber-400 rounded-full animate-pulse"></div>
                <div
                  className="w-1 h-1 bg-orange-400 rounded-full animate-pulse"
                  style={{ animationDelay: "0.3s" }}
                ></div>
                <div
                  className="w-1 h-1 bg-amber-400 rounded-full animate-pulse"
                  style={{ animationDelay: "0.6s" }}
                ></div>
              </div>
              <p className="text-slate-300 text-sm mt-2 opacity-80">
                ✨ Each choice shapes your inner journey ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Survey Screen
  if (currentScene === "survey") {
    const currentQuestion = getCurrentQuestion();

    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">
          <div className="text-center mb-6">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                1
              </div>
              <div className="w-6 h-1 bg-gray-300 mt-2.5"></div>
              <div className="w-6 h-6 bg-gray-300 rounded-full text-gray-600 text-xs flex items-center justify-center">
                2
              </div>
              <div className="w-6 h-1 bg-gray-300 mt-2.5"></div>
              <div className="w-6 h-6 bg-gray-300 rounded-full text-gray-600 text-xs flex items-center justify-center">
                3
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="bg-amber-100 rounded-2xl p-4">
              <div className="mb-2">
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                  {currentQuestion.theme}
                </span>
              </div>
              <h2 className="text-lg font-bold text-amber-900 mb-2">
                Day {currentDay} Reflection
              </h2>
              <p className="text-amber-800">{currentQuestion.question}</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSurveyAnswer(option)}
                className="w-full p-3 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100 transition-all text-left"
              >
                <div className="flex justify-between items-center">
                  <span className="text-amber-900">{option.text}</span>
                  <span className="text-xs text-purple-600">
                    +{option.points}
                  </span>
                </div>
              </button>
            ))}

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <input
                type="text"
                placeholder="Share your own feeling..."
                value={customAnswer}
                onChange={(e) => setCustomAnswer(e.target.value)}
                className="w-full p-2 border border-amber-200 rounded focus:outline-none focus:border-amber-400"
              />
              {customAnswer && (
                <button
                  onClick={() =>
                    handleSurveyAnswer({
                      text: customAnswer,
                      quality: currentQuestion.theme.toLowerCase(),
                      color: currentQuestion.options[2].color,
                      points: 8,
                    })
                  }
                  className="mt-2 w-full bg-amber-500 text-white py-2 rounded hover:bg-amber-600 transition-colors"
                >
                  Continue
                </button>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentScene("start")}
              className="px-4 py-2 bg-amber-200 text-amber-800 rounded hover:bg-amber-300 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Minigame Screen
  if (currentScene === "minigame") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">
          <div className="text-center mb-4">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                1
              </div>
              <div className="w-6 h-1 bg-green-500 mt-2.5"></div>
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                2
              </div>
              <div className="w-6 h-1 bg-gray-300 mt-2.5"></div>
              <div className="w-6 h-6 bg-gray-300 rounded-full text-gray-600 text-xs flex items-center justify-center">
                3
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <h2 className="text-xl font-bold text-blue-900 mb-2">
              Mindfulness Challenge
            </h2>
            <div className="flex justify-between bg-blue-100 rounded-full px-4 py-2">
              <span className="text-blue-800">
                Time: {Math.floor(gameTime / 60)}:
                {(gameTime % 60).toString().padStart(2, "0")}
              </span>
              <span className="text-blue-800">Score: {gameScore}</span>
            </div>
          </div>

          <div className="relative bg-gradient-to-b from-sky-100 to-sky-200 rounded-2xl h-80 overflow-hidden border">
            {drops.map((drop) => (
              <button
                key={drop.id}
                onClick={() => catchDrop(drop)}
                className={`absolute w-5 h-5 rounded-full shadow ${
                  drop.type === "bonus" ? "bg-purple-500" : "bg-yellow-400"
                }`}
                style={{
                  left: `${drop.x}%`,
                  top: `${drop.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {drop.type === "bonus" ? "💎" : "✨"}
              </button>
            ))}

            <div
              className="absolute bottom-4 w-6 h-6 rounded-full shadow-lg"
              style={{
                backgroundColor: peaColor,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />

            {!gameActive && gameTime === 120 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                <div className="bg-white rounded-xl p-4 text-center shadow-xl">
                  <h3 className="font-bold mb-2">Ready to Focus?</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    2 minutes of mindful catching
                  </p>
                  <button
                    onClick={startGame}
                    className="bg-green-500 text-white px-6 py-2 rounded-full font-bold hover:bg-green-600 transition-all"
                  >
                    ▶ Start
                  </button>
                </div>
              </div>
            )}

            {!gameActive && gameTime === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white rounded-xl p-4 text-center shadow-xl">
                  <h3 className="font-bold mb-2">Great Focus! 🎯</h3>
                  <p className="mb-4">
                    Score:{" "}
                    <span className="font-bold text-blue-600">{gameScore}</span>
                  </p>
                  <button
                    onClick={() => setCurrentScene("diary")}
                    className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-colors"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4">
            <button
              onClick={() => setCurrentScene("survey")}
              className="px-4 py-2 bg-blue-200 text-blue-800 rounded hover:bg-blue-300 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Diary Screen
  if (currentScene === "diary") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">
          <div className="text-center mb-4">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                1
              </div>
              <div className="w-6 h-1 bg-green-500 mt-2.5"></div>
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                2
              </div>
              <div className="w-6 h-1 bg-green-500 mt-2.5"></div>
              <div className="w-6 h-6 bg-green-500 rounded-full text-white text-xs flex items-center justify-center">
                3
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-green-900 mb-4">
              Daily Reflection
            </h2>

            <div className="bg-green-100 rounded-xl p-4 mb-4">
              <p className="text-sm text-green-800 mb-1">
                Focus: <strong>{peaQuality}</strong>
              </p>
              <p className="text-xs text-green-700 mb-2">{surveyAnswer}</p>
              <p className="text-xs text-green-700">
                Challenge: {gameScore} points
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Health</span>
                <span className="text-sm">{health}%</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${health}%` }}
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => updateDiaryValue("health", -10)}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  -10
                </button>
                <button
                  onClick={() => updateDiaryValue("health", 5)}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                >
                  +5
                </button>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Plans/Goals</span>
                <span className="text-sm">{plans}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${plans}%` }}
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => updateDiaryValue("plans", -10)}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  -10
                </button>
                <button
                  onClick={() => updateDiaryValue("plans", 5)}
                  className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs hover:bg-blue-200"
                >
                  +5
                </button>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <div className="flex justify-between mb-2">
                <span className="font-medium">Reson Points</span>
                <span className="text-lg font-bold">{reson}</span>
              </div>
              <p className="text-xs text-purple-600 mb-3">
                Use points to improve Health or Plans
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => updateDiaryValue("reson", -5)}
                  disabled={reson < 5}
                  className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs hover:bg-purple-200 disabled:opacity-50"
                >
                  Use 5
                </button>
                <button
                  onClick={() => updateDiaryValue("reson", -10)}
                  disabled={reson < 10}
                  className="px-2 py-1 bg-pink-100 text-pink-800 rounded text-xs hover:bg-pink-200 disabled:opacity-50"
                >
                  Use 10
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mb-4">
            <div className="bg-amber-100 rounded-xl p-3">
              <p className="font-medium text-amber-900">
                Day {currentDay} Complete!
              </p>
              <p className="text-xs text-amber-700">
                Your pea grows stronger with each choice.
              </p>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentScene("minigame")}
              className="px-4 py-2 bg-green-200 text-green-800 rounded hover:bg-green-300 transition-colors"
            >
              Back
            </button>
            <button
              onClick={completeDay}
              className="bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition-all"
            >
              New Day
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default KotyhoroshkoGame;
