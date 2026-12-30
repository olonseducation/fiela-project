import { motion } from "motion/react";
import { Button } from "./ui/button";
import {
  Trophy,
  Star,
  Sparkles,
  Compass,
  Crown,
  Lock,
  Unlock,
  Mic,
  Gamepad2,
  Gem,
  BookOpen,
} from "lucide-react";
import { useEffect } from "react";
import { soundEffects } from "../utils/soundEffects";
import type { UnitScore } from "../types";

interface CompletionPageProps {
  onRestart: () => void;
  totalQuizScore: number;
  totalMaxQuizScore: number;
  totalVoiceScore: number;
  totalMaxVoiceScore: number;
  wordsMastered?: number;
  totalWords?: number;
  unitScores: Record<number, UnitScore>;
}

export function CompletionPage({
  onRestart,
  totalQuizScore,
  totalMaxQuizScore,
  totalVoiceScore,
  totalMaxVoiceScore,
  wordsMastered = 50,
  totalWords = 50,
  unitScores,
}: CompletionPageProps) {
  // 🧮 KALKULASI SKOR
  const finalScore = totalQuizScore + totalVoiceScore;
  const maxScore = totalMaxQuizScore + totalMaxVoiceScore;
  const isScorePerfect = finalScore >= maxScore;

  // 💎 KALKULASI TREASURE (SINKRON 100% DENGAN 30 LENCANA DI BADGE COLLECTION)
  const unitEntries = Object.values(unitScores || {});
  const scores = unitEntries.map((catatan) => catatan?.percentage || 0);
  const count100 = scores.filter((s) => s === 100).length;

  const earnedIds = new Set<string>();
  Object.entries(unitScores || {}).forEach(
    ([unitKey, catatan]) => {
      const u = parseInt(unitKey, 10);
      if (Number.isNaN(u)) return;

      const quiz = Math.round(catatan?.percentage || 0);
      const voice = Math.round(catatan?.pronunciationScore || 0);

      if (quiz >= 70) earnedIds.add(`u${u}_q1`);
      if (quiz >= 85) earnedIds.add(`u${u}_q2`);
      if (quiz === 100) earnedIds.add(`u${u}_q3`);

      if (voice >= 60) earnedIds.add(`u${u}_v1`);
      if (voice >= 80) earnedIds.add(`u${u}_v2`);
      if (voice >= 95) earnedIds.add(`u${u}_v3`);
    },
  );

  const earnedTreasures = earnedIds.size;
  const totalTreasures = 30;
  const isTreasuresComplete = earnedTreasures === totalTreasures;

  useEffect(() => {
    const timer = setTimeout(() => {
      soundEffects.celebration();
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2a1205] via-[#4a1c03] to-[#1c0d04] flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: "150px 150px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Partikel */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: window.innerHeight + 50,
              x: (i * 137) % Math.max(window.innerWidth, 1),
              opacity: 0,
            }}
            animate={{
              y: -100,
              x: (i * 71) % Math.max(window.innerWidth, 1) + ((i * 13) % 100 - 50),
              rotate: (i * 47) % 360,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: (i % 8) + 5,
              repeat: Infinity,
              delay: i % 5,
              ease: "linear",
            }}
            className={`absolute ${["text-amber-300", "text-yellow-500", "text-orange-400", "text-amber-100"][i % 4]}`}
          >
            {[Star, Sparkles][i % 2] === Star ? (
              <Star className="h-2 w-2 sm:h-3 sm:w-3 md:h-4 md:w-4 fill-current blur-[0.5px]" />
            ) : (
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 blur-[0.5px]" />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
        className="max-w-6xl w-full bg-black/40 backdrop-blur-xl rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/10 p-6 sm:p-10 md:p-12 relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80" />

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 relative z-10">
          {/* KOLOM KIRI: TROFI & GLORY */}
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -2, 2, -2, 0] }}
              transition={{
                delay: 0.4,
                type: "spring",
                stiffness: 100,
                duration: 2,
              }}
              className="relative mb-6 sm:mb-8 mt-8 sm:mt-10 md:mt-0"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-amber-200 to-yellow-600 rounded-full blur-[40px] opacity-30 animate-pulse" />
              <div className="relative">
                <Crown className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 absolute -top-6 sm:-top-8 md:-top-10 left-1/2 -translate-x-1/2 text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.8)] z-20" />

                <Trophy
                  className="h-36 w-36 sm:h-48 sm:w-48 md:h-64 md:w-64 text-amber-400 relative z-10 stroke-[1.5] drop-shadow-[0_0_25px_rgba(245,158,11,0.6)]"
                  fill="rgba(245, 158, 11, 0.15)"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h1 className="text-amber-100 mb-2 font-[Coiny] text-4xl sm:text-5xl md:text-6xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wide mt-4">
                GRAND FINALE
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-amber-400 mb-4 font-[Nunito] font-bold uppercase tracking-[0.2em]">
                The Atlas is Conquered
              </p>
            </motion.div>
          </div>

          <div className="flex-1 w-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white/5 rounded-3xl p-6 sm:p-8 border border-white/10 shadow-inner mb-6"
            >
              <h3 className="text-amber-200 mb-6 font-[Fredoka] font-bold text-xl sm:text-2xl tracking-wide flex items-center gap-2">
                Your Expedition Record
              </h3>

              {/* GRID 6 KOTAK BARU YANG SINKRON */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Mic className="h-3 w-3" /> Voice Accuracy
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      {totalVoiceScore}
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / {totalMaxVoiceScore}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Gamepad2 className="h-3 w-3" /> Quiz Mastery
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      {totalQuizScore}
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / {totalMaxQuizScore}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Gem className="h-3 w-3" /> Treasures
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      {earnedTreasures}
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / {totalTreasures}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Crown className="h-3 w-3" /> Perfect Runs
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      {count100}
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / 5
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    <BookOpen className="h-3 w-3" /> Words
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      {wordsMastered}
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / {totalWords}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="text-amber-500/80 font-[Nunito] font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1">
                    {" "}
                    Expeditions
                  </span>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl sm:text-3xl font-[Coiny] text-amber-100">
                      5
                    </span>
                    <span className="text-amber-400/80 font-[Fredoka] font-bold text-xs sm:text-sm pb-1">
                      / 5
                    </span>
                  </div>
                </div>
              </div>

              {/* PROGRESS BAR TOTAL SKOR */}
              <div className="w-full">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-amber-200 font-[Fredoka] font-bold">
                    Total Quest Score
                  </span>
                  <span className="text-xl font-[Coiny] text-amber-400">
                    {finalScore} <span className="text-sm">/ {maxScore}</span>
                  </span>
                </div>
                <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(finalScore / maxScore) * 100}%` }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className={`h-full ${isScorePerfect ? "bg-gradient-to-r from-amber-400 to-yellow-300" : "bg-gradient-to-r from-orange-500 to-amber-400"} shadow-[0_0_10px_rgba(251,191,36,0.5)]`}
                  />
                </div>
              </div>
            </motion.div>

            {/* NOTIFIKASI 3 KONDISI CERDAS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              {isScorePerfect && isTreasuresComplete ? (
                <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/10 border border-yellow-400/50 rounded-2xl p-5 flex items-start gap-4 mb-8 shadow-[0_0_20px_rgba(253,224,71,0.15)]">
                  <div className="bg-yellow-400/20 p-3 rounded-full shrink-0">
                    <Unlock className="h-6 w-6 text-yellow-300" />
                  </div>
                  <div>
                    <h4 className="text-yellow-300 font-[Fredoka] font-bold text-lg mb-1">
                      Ultimate Grandmaster!
                    </h4>
                    <p className="text-amber-100/80 font-[Nunito] text-sm leading-relaxed">
                      Absolutely flawless! You have discovered every hidden
                      treasure and reached the absolute maximum score.
                    </p>
                  </div>
                </div>
              ) : isTreasuresComplete && !isScorePerfect ? (
                <div className="bg-gradient-to-r from-teal-900/40 to-emerald-900/30 border border-teal-500/40 rounded-2xl p-5 flex items-start gap-4 mb-8 shadow-[0_0_20px_rgba(20,184,166,0.15)] group">
                  <div className="bg-teal-500/20 p-3 rounded-full shrink-0">
                    <Sparkles className="h-6 w-6 text-teal-300 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-teal-300 font-[Fredoka] font-bold text-lg mb-1">
                      All Treasures Found!
                    </h4>
                    <p className="text-teal-100/80 font-[Nunito] text-sm leading-relaxed">
                      Amazing! You unlocked all {totalTreasures} treasures. But
                      wait! Can you perfect your Voice and Quiz scores to reach
                      the maximum score?
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-rose-900/40 to-orange-900/30 border border-rose-500/40 rounded-2xl p-5 flex items-start gap-4 mb-8 relative overflow-hidden group">
                  <div className="bg-rose-500/20 p-3 rounded-full shrink-0 relative z-10">
                    <Lock className="h-6 w-6 text-rose-300 animate-pulse" />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-rose-300 font-[Fredoka] font-bold text-lg mb-1">
                      Hidden Treasures Remain...
                    </h4>
                    <p className="text-rose-100/80 font-[Nunito] text-sm leading-relaxed">
                      You've mapped the world, but some treasures are still
                      locked! Revisit the quests to collect all {totalTreasures}{" "}
                      rewards.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="w-full mt-auto"
            >
              <Button
                onClick={() => {
                  soundEffects.buttonPlay();
                  onRestart();
                }}
                className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:via-yellow-400 hover:to-amber-500 text-[#2a1205] px-8 py-7 sm:py-8 rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] font-[Coiny] text-lg sm:text-2xl border-none transition-transform active:scale-95 tracking-wide flex items-center justify-center gap-3"
              >
                <Compass className="h-6 w-6 sm:h-7 sm:w-7" /> Embark on a New
                Journey
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
