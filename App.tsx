import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { AircraftImage } from './components/AircraftImage';
import { QuestionDisplay } from './components/QuestionDisplay';
import { ResultModal } from './components/ResultModal';
import { DifficultySelector } from './components/DifficultySelector';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Icon } from './components/Icon';
import { FlightSchool } from './components/FlightSchool';
import { CourseViewer } from './components/CourseViewer';
import { PaymentModal } from './components/PaymentModal';
import * as authService from './services/authService';
import { generateQuizData, generateAircraftImage, generateCourseContent } from './services/geminiService';
import { GameStatus } from './types';
import type { AircraftQuizData, Difficulty, User, Course } from './types';
import { HINT_COST, DIFFICULTY_REWARDS } from './constants';

const HINT_ICON_PATH = "M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z";

export default function App() {
  const [status, setStatus] = useState<GameStatus>(GameStatus.LOADING);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  
  const [quizData, setQuizData] = useState<AircraftQuizData | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  
  const [showHint, setShowHint] = useState<boolean>(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [viewingCourse, setViewingCourse] = useState<Course | null>(null);
  const [courseContent, setCourseContent] = useState<string | null>(null);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      const freshUser = {
        ...user,
        purchasedCourses: user.purchasedCourses || [],
      };
      setCurrentUser(freshUser);
      setStatus(GameStatus.SELECTION);
    } else {
      setStatus(GameStatus.LOGIN);
    }
  }, []);

  const updateSkyCredits = (amount: number) => {
    if (currentUser) {
        const newCredits = currentUser.skyCredits + amount;
        const updatedUser = authService.updateUserCredits(currentUser.username, newCredits);
        if(updatedUser) {
            setCurrentUser(updatedUser);
        }
    }
  };


  const fetchNewQuestion = useCallback(async (diff: Difficulty) => {
    setStatus(GameStatus.LOADING);
    setError(null);
    setQuizData(null);
    setImageUrl(null);
    setSelectedAnswer(null);
    setShowHint(false);

    try {
      const newQuizData = await generateQuizData(diff);
      const newImageUrl = await generateAircraftImage(newQuizData.name);
      
      setQuizData(newQuizData);
      setImageUrl(newImageUrl);
      setStatus(GameStatus.READY);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
      setStatus(GameStatus.ERROR);
    }
  }, []);

  const handleStartGame = useCallback((selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    fetchNewQuestion(selectedDifficulty);
  }, [fetchNewQuestion]);

  const handleAnswer = (option: string) => {
    if (status !== GameStatus.READY || !quizData || !difficulty) return;

    const isCorrect = option === quizData.name;
    setSelectedAnswer(option);
    setIsAnswerCorrect(isCorrect);
    setStatus(GameStatus.ANSWERED);

    if (isCorrect) {
      updateSkyCredits(DIFFICULTY_REWARDS[difficulty]);
    }
  };

  const handleNextQuestion = () => {
    if (difficulty) {
        fetchNewQuestion(difficulty);
    }
  };
  
  const handleUseHint = () => {
    if (currentUser && currentUser.skyCredits >= HINT_COST && !showHint) {
        updateSkyCredits(-HINT_COST);
        setShowHint(true);
    }
  };

  const handleLoginSuccess = (user: User) => {
    const freshUser = {
      ...user,
      purchasedCourses: user.purchasedCourses || [],
    };
    setCurrentUser(freshUser);
    setStatus(GameStatus.SELECTION);
  };
  
  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setDifficulty(null);
    setStatus(GameStatus.LOGIN);
  };

  const handleBackToMenu = () => {
      setStatus(GameStatus.SELECTION);
      setDifficulty(null);
  };

  const handleNavigateToFlightSchool = () => {
    setStatus(GameStatus.FLIGHT_SCHOOL);
  };

  const handlePurchaseCourse = async (course: Course) => {
    if (!currentUser || isProcessing) return;

    setIsProcessing(true);
    try {
      const updatedUser = authService.purchaseCourse(currentUser.username, course.id, course.cost);
      if (updatedUser) {
        setCurrentUser(updatedUser);
      } else {
        setError("Could not purchase the course. Please check your SkyCredits.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during purchase.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleViewCourse = async (course: Course) => {
    if (isProcessing) return;

    setViewingCourse(course);
    setCourseContent(null);
    setIsProcessing(true);

    try {
      const content = await generateCourseContent(course.contentPrompt);
      setCourseContent(content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load course content.");
      setCourseContent("Error: Could not load content.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCloseCourseViewer = () => {
    setViewingCourse(null);
    setCourseContent(null);
  };
  
  const handleOpenPaymentModal = () => setIsPaymentModalOpen(true);
  const handleClosePaymentModal = () => setIsPaymentModalOpen(false);

  const handlePurchaseCredits = (amount: number) => {
    updateSkyCredits(amount);
  };

  const renderContent = () => {
    switch (status) {
      case GameStatus.LOGIN:
        return <Login onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setStatus(GameStatus.REGISTER)} />;
      case GameStatus.REGISTER:
        return <Register onRegisterSuccess={handleLoginSuccess} onNavigateToLogin={() => setStatus(GameStatus.LOGIN)} />;
      case GameStatus.SELECTION:
        return <DifficultySelector onSelectDifficulty={handleStartGame} onNavigateToFlightSchool={handleNavigateToFlightSchool} />
      case GameStatus.FLIGHT_SCHOOL:
        if (!currentUser) return null;
        return <FlightSchool user={currentUser} onPurchaseCourse={handlePurchaseCourse} onViewCourse={handleViewCourse} onBack={handleBackToMenu} isPurchasing={isProcessing} onAddCredits={handleOpenPaymentModal}/>;
      case GameStatus.LOADING:
        return (
            <div className="flex-grow flex items-center justify-center w-full">
                 <AircraftImage isLoading={true} imageUrl={null} aircraftName={null} loadingMessage="Preparing for takeoff..."/>
            </div>
        );
      case GameStatus.ERROR:
        return (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-4 text-red-400 bg-red-900/20 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">An Error Occurred</h2>
            <p className="mb-6">{error}</p>
            <button
              onClick={handleBackToMenu}
              className="bg-cyan-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-cyan-500 transition-colors"
            >
              Back to Menu
            </button>
          </div>
        );
      case GameStatus.READY:
      case GameStatus.ANSWERED:
        if (!quizData || !currentUser) return null;
        return (
            <>
                <AircraftImage isLoading={false} imageUrl={imageUrl} aircraftName={quizData.name} />
                <div className="relative w-full">
                    {showHint && (
                        <div className="my-4 p-3 bg-yellow-900/30 border border-yellow-500/50 rounded-lg text-yellow-300 text-center animate-fade-in">
                            <strong className="font-bold">Hint:</strong> {quizData.hint}
                        </div>
                    )}
                    <QuestionDisplay 
                        quizData={quizData} 
                        onAnswer={handleAnswer}
                        status={status === GameStatus.READY ? 'ready' : 'answered'}
                        selectedAnswer={selectedAnswer}
                    />
                    <div className="mt-6 flex justify-center">
                        <button 
                            onClick={handleUseHint}
                            disabled={currentUser.skyCredits < HINT_COST || showHint || status === GameStatus.ANSWERED}
                            className="flex items-center gap-2 bg-yellow-500/80 text-white font-semibold py-2 px-5 rounded-full transition-all duration-300 hover:bg-yellow-500 disabled:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Icon path={HINT_ICON_PATH} className="w-5 h-5" />
                            Use Hint ({HINT_COST})
                        </button>
                    </div>
                </div>
                {status === GameStatus.ANSWERED && (
                    <ResultModal 
                        isCorrect={isAnswerCorrect}
                        correctAnswer={quizData.name}
                        onNext={handleNextQuestion}
                    />
                )}
            </>
        )
      default:
        return null;
    }
  };
  
  const showHeaderFooter = status !== GameStatus.LOGIN && status !== GameStatus.REGISTER && status !== GameStatus.LOADING;
  
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center antialiased">
      <style>{`
        @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes fade-in-fast { 0% { opacity: 0; } 100% { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.5s ease-in-out forwards; }
        .animate-fade-in-fast { animation: fade-in-fast 0.2s ease-in-out forwards; }
        @keyframes pop-in { 0% { opacity: 0; transform: scale(0.9); } 100% { opacity: 1; transform: scale(1); } }
        .animate-pop-in { animation: pop-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>
      {showHeaderFooter && <Header user={currentUser} difficulty={difficulty} onLogout={handleLogout} onAddCredits={handleOpenPaymentModal} />}
      <main className="w-full max-w-4xl p-4 md:p-8 flex-grow flex flex-col items-center gap-6">
        {renderContent()}
      </main>
      {viewingCourse && (
          <CourseViewer 
            courseName={viewingCourse.name}
            content={courseContent}
            isLoading={isProcessing && !courseContent}
            onClose={handleCloseCourseViewer}
          />
      )}
      {isPaymentModalOpen && (
        <PaymentModal
          onClose={handleClosePaymentModal}
          onPurchase={handlePurchaseCredits}
        />
      )}
      {showHeaderFooter && status !== GameStatus.SELECTION && status !== GameStatus.FLIGHT_SCHOOL && (
        <footer className="w-full text-center p-4 text-slate-500 text-sm">
            Powered by React, Tailwind, and Gemini AI. 
            <button onClick={handleBackToMenu} className="ml-2 underline hover:text-cyan-400 transition-colors">Change Difficulty</button>
        </footer>
      )}
    </div>
  );
}