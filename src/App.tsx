import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { PageType } from './types';
import { units } from './data/unit';
import { WelcomePage } from './components/WelcomePage';
import { HomePage } from './components/HomePage';
import { IntroPage } from './components/IntroPage';
import { StoryScene } from './components/StoryScene';
import { ReviewPage } from './components/ReviewPage';
import { MiniGamePage, type WrongAnswer } from './components/MiniGamePage';
import { RewardPage } from './components/RewardPage';
import { CompletionPage } from './components/CompletionPage';
import { MenuDrawer } from './components/MenuDrawer';
import { auth, db, ensureAnonymousUser } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const STORAGE_KEY_COMPLETED = 'vocabulary-app-completed-units';
const STORAGE_KEY_CURRENT_UNIT = 'vocabulary-app-current-unit';
const STORAGE_KEY_CURRENT_PAGE = 'vocabulary-app-current-page';
const STORAGE_KEY_WELCOME_SEEN = 'vocabulary-app-welcome-seen';
const STORAGE_KEY_PASSWORD_UNLOCKED = 'vocabulary-app-password-unlocked';
const STORAGE_KEY_UNIT_SCORES = 'vocabulary-app-unit-scores';

export interface UnitScore {
  unitId: number;
  score: number;
  total: number;
  percentage: number;
  pronunciationScore?: number; 
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentUnit, setCurrentUnit] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<PageType | null>(null);
  const [completedUnits, setCompletedUnits] = useState<Set<number>>(new Set());
  const [passwordUnlockedUnits, setPasswordUnlockedUnits] = useState<Set<number>>(new Set());
  const [showCompletion, setShowCompletion] = useState(false);
  const [unitScores, setUnitScores] = useState<Record<number, UnitScore>>({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [firebaseUid, setFirebaseUid] = useState<string | null>(null);
  
  const [gameResults, setGameResults] = useState<{ wrongAnswers: WrongAnswer[], score: number, total: number, pronunciationScore: number }>({
    wrongAnswers: [],
    score: 0,
    total: 0,
    pronunciationScore: 0
  });

  useEffect(() => {
    let isActive = true;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setFirebaseUid(user.uid);
        return;
      }

      void ensureAnonymousUser()
        .then((anonymousUser) => {
          if (isActive) setFirebaseUid(anonymousUser.uid);
        })
        .catch((error) => {
          console.error('Firebase anonymous sign-in failed:', error);
        });
    });

    return () => {
      isActive = false;
      unsubscribe();
    };
  }, []);
  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const welcomeSeen = localStorage.getItem(STORAGE_KEY_WELCOME_SEEN);
      if (welcomeSeen === 'true') setShowWelcome(false);

      const savedCompleted = localStorage.getItem(STORAGE_KEY_COMPLETED);
      if (savedCompleted) setCompletedUnits(new Set(JSON.parse(savedCompleted)));

      const savedPasswordUnlocked = localStorage.getItem(STORAGE_KEY_PASSWORD_UNLOCKED);
      if (savedPasswordUnlocked) setPasswordUnlockedUnits(new Set(JSON.parse(savedPasswordUnlocked)));

      const savedUnitScores = localStorage.getItem(STORAGE_KEY_UNIT_SCORES);
      if (savedUnitScores) setUnitScores(JSON.parse(savedUnitScores));

      const savedUnit = localStorage.getItem(STORAGE_KEY_CURRENT_UNIT);
      const savedPage = localStorage.getItem(STORAGE_KEY_CURRENT_PAGE);
      if (savedUnit && savedPage) {
        setCurrentUnit(parseInt(savedUnit));
        setCurrentPage(savedPage as PageType);
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(Array.from(completedUnits)));
    } catch (error) {
      console.error('Error saving completed units:', error);
    }
  }, [completedUnits]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PASSWORD_UNLOCKED, JSON.stringify(Array.from(passwordUnlockedUnits)));
    } catch (error) {
      console.error('Error saving password unlocked units:', error);
    }
  }, [passwordUnlockedUnits]);

  // ☁️ FIREBASE SYNC: MENYIMPAN DATA DENGAN DETAIL EKSTRA
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_UNIT_SCORES, JSON.stringify(unitScores));
      if (!firebaseUid) return;
      
      const namaPelaut = localStorage.getItem('fiela_player_name') || 'Pelaut_Anonim';
      
      const safeName = namaPelaut.trim().replace(/[^a-zA-Z0-9]/g, '_');
      const documentId = `${safeName}_${firebaseUid}`;

      // Hitung kekayaan saat ini untuk dikirim ke Firebase
      let calculatedTotalCoins = 0;
      let calculatedTotalStars = 0;
      
      Object.values(unitScores).forEach((score) => {
        const q = Math.round(score.percentage || 0);
        const v = Math.round(score.pronunciationScore || 0);
        
        // Kalkulasi Koin
        let coins = q + v;
        if (q >= 70) coins += 5;
        if (q >= 85) coins += 10;
        if (q === 100) coins += 20;
        if (v >= 60) coins += 5;
        if (v >= 80) coins += 10;
        if (v >= 95) coins += 20;
        calculatedTotalCoins += coins;

        // Kalkulasi Bintang
        if (q >= 70 && v >= 60) calculatedTotalStars += 1;
        if (q >= 85 && v >= 80) calculatedTotalStars += 1; // +1 = 2 stars
        if (q === 100 && v >= 95) calculatedTotalStars += 1; // +1 = 3 stars
      });

      if (Object.keys(unitScores).length > 0) {
        const sailorRef = doc(db, "pelaut_fiela", documentId);
        setDoc(sailorRef, {
          nama_pelaut: namaPelaut, 
          id_perangkat: firebaseUid,
          owner_uid: firebaseUid,
          waktu_terakhir_main: new Date().toISOString(),
          koleksi_skor: unitScores,
          pulau_selesai: Array.from(completedUnits),
          // 🔮 DETAIL TAMBAHAN ESENSIAL
          total_koin: calculatedTotalCoins,
          total_bintang: calculatedTotalStars,
          total_pulau_selesai: completedUnits.size
        }, { merge: true }) 
        .then(() => console.log('Learning progress synced to Firestore.'))
        .catch(err => console.error("Badai! Gagal mengirim ke awan:", err));
      }
    } catch (error) {
      console.error('Error saving unit scores:', error);
    }
  }, [unitScores, completedUnits, firebaseUid]);

  useEffect(() => {
    try {
      if (currentUnit !== null) localStorage.setItem(STORAGE_KEY_CURRENT_UNIT, currentUnit.toString());
      else localStorage.removeItem(STORAGE_KEY_CURRENT_UNIT);
      
      if (currentPage !== null) localStorage.setItem(STORAGE_KEY_CURRENT_PAGE, currentPage);
      else localStorage.removeItem(STORAGE_KEY_CURRENT_PAGE);
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }, [currentUnit, currentPage]);

  const handleSelectUnit = (unitId: number) => {
    setCurrentUnit(unitId);
    setCurrentPage('intro');
  };

  const handleReviewUnit = (unitId: number, page: PageType) => {
    setCurrentUnit(unitId);
    if (page === 'reward' && unitScores[unitId]) {
      setGameResults({
        wrongAnswers: [],
        score: unitScores[unitId].score,
        total: unitScores[unitId].total,
        pronunciationScore: unitScores[unitId].pronunciationScore || 0
      });
    }
    setCurrentPage(page);
  };

  const handlePasswordUnlock = (unitId: number) => {
    const newPasswordUnlocked = new Set(passwordUnlockedUnits);
    newPasswordUnlocked.add(unitId);
    setPasswordUnlockedUnits(newPasswordUnlocked);
  };

  const handleStartUnit = () => setCurrentPage('story');
  const handleStoryComplete = () => setCurrentPage('review');

  const handleReviewComplete = (pronunciationScore: number = 0) => {
    setGameResults(prev => ({ ...prev, pronunciationScore }));
    setCurrentPage('game');
  };

  const handleGameComplete = (wrongAnswers: WrongAnswer[]) => {
    const unit = currentUnit ? units.find(u => u.id === currentUnit) : null;
    if (unit) {
      setGameResults(prev => ({
        ...prev, 
        wrongAnswers,
        score: unit.vocabulary.length - wrongAnswers.length,
        total: unit.vocabulary.length
      }));
    }
    setCurrentPage('reward');
  };

  const handleRewardContinue = (triggerCompletion?: boolean) => {
    if (currentUnit) {
      const newCompleted = new Set(completedUnits);
      newCompleted.add(currentUnit);
      setCompletedUnits(newCompleted);

      const percentage = gameResults.total > 0 ? (gameResults.score / gameResults.total) * 100 : 0;
      
      // 🔮 LOGIKA REVISIT: MENYIMPAN REKOR TERBAIK SECARA INDEPENDEN
      setUnitScores(prevScores => {
        const oldScoreData = prevScores[currentUnit];
        const oldQuiz = oldScoreData?.percentage || 0;
        const oldVoice = oldScoreData?.pronunciationScore || 0;
        
        const currentQuiz = percentage;
        const currentVoice = gameResults.pronunciationScore || 0;

        // Kita update memori HANYA jika kuis atau suara memecahkan rekor lamanya
        if (!oldScoreData || currentQuiz > oldQuiz || currentVoice > oldVoice) {
          return {
            ...prevScores,
            [currentUnit]: {
              unitId: currentUnit,
              // Jaga rekor 'score' (jawaban benar) agar sesuai dengan percentage tertinggi
              score: currentQuiz >= oldQuiz ? gameResults.score : oldScoreData.score, 
              total: currentQuiz >= oldQuiz ? gameResults.total : oldScoreData.total,
              percentage: Math.max(currentQuiz, oldQuiz), // Ambil yang paling tinggi!
              pronunciationScore: Math.max(currentVoice, oldVoice) // Ambil yang paling tinggi!
            }
          };
        }
        return prevScores;
      });

      if (triggerCompletion === true) setShowCompletion(true);

      setCurrentUnit(null);
      setCurrentPage(null);
    }
  };

  const handleRestart = () => {
    setShowCompletion(false);
    setCurrentUnit(null);
    setCurrentPage(null);
  };

  const handleGoHome = () => {
    setCurrentUnit(null);
    setCurrentPage(null);
  };

  const handleBackToWelcome = () => setShowWelcome(true);

  const unit = currentUnit ? units.find(u => u.id === currentUnit) : null;

  // 🔮 MESIN WAKTU LENCANA: Merakit array lencana lama untuk disuntikkan ke RewardPage
  const getPreviousUnlockedBadges = () => {
    if (!currentUnit || !unitScores[currentUnit]) return [];
    
    const prevQuiz = Math.round(unitScores[currentUnit].percentage || 0);
    const prevVoice = Math.round(unitScores[currentUnit].pronunciationScore || 0);
    const oldBadges = [];

    if (prevQuiz >= 70) oldBadges.push(`u${currentUnit}_q1`);
    if (prevQuiz >= 85) oldBadges.push(`u${currentUnit}_q2`);
    if (prevQuiz === 100) oldBadges.push(`u${currentUnit}_q3`);

    if (prevVoice >= 60) oldBadges.push(`u${currentUnit}_v1`);
    if (prevVoice >= 80) oldBadges.push(`u${currentUnit}_v2`);
    if (prevVoice >= 95) oldBadges.push(`u${currentUnit}_v3`);

    return oldBadges;
  };

  return (
    <div className="relative min-h-screen">
      <svg 
        className="fixed inset-0 w-full h-full pointer-events-none opacity-[0.15] z-0" 
        viewBox="0 0 1440 900" 
        preserveAspectRatio="xMidYMid slice" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M-100 200 Q 300 400, 720 200 T 1540 300" fill="transparent" stroke="#451a03" strokeWidth="4" strokeDasharray="12 16" />
        <path d="M1540 700 Q 1100 500, 720 800 T -100 600" fill="transparent" stroke="#451a03" strokeWidth="4" strokeDasharray="12 16" />
      </svg>

      {!showWelcome && !showCompletion && <MenuDrawer pageKey={currentPage || 'home'} onDrawerStateChange={setIsMenuOpen} />}
      
      <AnimatePresence mode="wait">
      
      {showCompletion && (
        <motion.div key="completion" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <CompletionPage 
            onRestart={handleRestart} 
            totalQuizScore={Object.values(unitScores).reduce((sum, u) => sum + (u.percentage || 0), 0)}
            totalMaxQuizScore={units.length * 100}
            totalVoiceScore={Object.values(unitScores).reduce((sum, u) => sum + (u.pronunciationScore || 0), 0)}
            totalMaxVoiceScore={units.length * 100}
            wordsMastered={Object.values(unitScores).reduce((sum, u) => sum + (u.score || 0), 0)}
            totalWords={Object.values(unitScores).reduce((sum, u) => sum + (u.total || 0), 0)}
            unitScores={unitScores}
          />
        </motion.div>
      )}

      {!showCompletion && showWelcome && (
        <motion.div key="welcome" initial={{ scale: 1, opacity: 1 }} exit={{ scale: 1.1, opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}>
          <WelcomePage 
            onStart={() => {
              setShowWelcome(false);
              try {
                localStorage.setItem(STORAGE_KEY_WELCOME_SEEN, 'true');
              } catch (error) {
                console.error('Error saving welcome state:', error);
              }
            }} 
          />
        </motion.div>
      )}

      {!showCompletion && !showWelcome && (!currentUnit || !currentPage || !unit) && (
        <motion.div key="homepage" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } }} exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.3 } }}>
          <HomePage
            units={units}
            completedUnits={completedUnits}
            passwordUnlockedUnits={passwordUnlockedUnits}
            unitScores={unitScores}
            onSelectUnit={handleSelectUnit}
            onReviewUnit={handleReviewUnit}
            onPasswordUnlock={handlePasswordUnlock}
            onBackToWelcome={handleBackToWelcome}
            isDrawerOpen={isMenuOpen}
          />
        </motion.div>
      )}

      {!showCompletion && !showWelcome && currentUnit && currentPage && unit && (
        <motion.div key={`expedition-${currentPage}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="min-h-screen">
          {currentPage === 'intro' && (
            <IntroPage unit={unit} onStart={handleStartUnit} onGoHome={handleGoHome} />
          )}
          
          {currentPage === 'story' && (
            <StoryScene
              scenes={unit.story}
              vocabulary={unit.vocabulary}
              onComplete={handleStoryComplete}
              unitId={unit.id}
              onGoHome={handleGoHome}
            />
          )}
          
          {currentPage === 'review' && (
            <ReviewPage
              vocabulary={unit.vocabulary}
              onComplete={handleReviewComplete}
              onGoHome={handleGoHome}
            />
          )}
          
          {currentPage === 'game' && (
            <MiniGamePage
              vocabulary={unit.vocabulary}
              gameType={unit.miniGame}
              onComplete={handleGameComplete}
              onGoHome={handleGoHome}
            />
          )}
          
          {currentPage === 'reward' && (
            <RewardPage
              unitNumber={unit.id}
              onContinue={handleRewardContinue}
              isLastUnit={unit.id === units.length}
              wrongAnswers={gameResults.wrongAnswers}
              score={gameResults.score}
              totalQuestions={gameResults.total}
              pronunciationScore={gameResults.pronunciationScore}
              onGoHome={handleGoHome}
              // 🔮 INJEKSI MEMORI KE REWARD PAGE
              previousPercentage={unitScores[unit.id]?.percentage || 0}
              previousPronunciationScore={unitScores[unit.id]?.pronunciationScore || 0}
              previousUnlockedBadges={getPreviousUnlockedBadges()}
            />
          )}
        </motion.div>
      )}

      </AnimatePresence>
    </div>
  );
}