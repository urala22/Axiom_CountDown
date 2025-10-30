import { useState, useEffect } from 'react';
import { ref, set, onValue } from 'firebase/database';
import { database } from './firebase';
import Timer from './components/Timer';
import StartButton from './components/StartButton';

/**
 * Axiom 2025 - 24-Hour Hackathon Landing Page
 *
 * Main application component that manages:
 * - Timer state (running/stopped) synced via Firebase
 * - Real-time synchronization across all devices
 * - Timer completion handling
 * - Accessibility features
 */
function App() {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isTimerEnded, setIsTimerEnded] = useState(false);
  const [startTime, setStartTime] = useState(null);

  // Listen to Firebase for timer state changes
  useEffect(() => {
    if (!database) {
      console.error('Firebase database not initialized');
      return;
    }

    try {
      const timerRef = ref(database, 'timer');

      // Subscribe to real-time updates from Firebase
      const unsubscribe = onValue(timerRef, (snapshot) => {
        const data = snapshot.val();

        if (data && data.startTime && data.isRunning) {
          const now = Date.now();
          const elapsed = now - data.startTime;
          const TOTAL_DURATION = 24 * 60 * 60 * 1000; // 24 hours

          // If timer is still running (less than 24 hours elapsed)
          if (elapsed < TOTAL_DURATION) {
            setIsTimerRunning(true);
            setIsTimerEnded(false);
            setStartTime(data.startTime);
          } else {
            // Timer has ended
            setIsTimerRunning(false);
            setIsTimerEnded(true);
            setStartTime(null);
          }
        } else {
          // No timer running
          setIsTimerRunning(false);
          setStartTime(null);
        }
      }, (error) => {
        console.error('Firebase read error:', error);
      });

      // Cleanup subscription on unmount
      return () => unsubscribe();
    } catch (error) {
      console.error('Firebase subscription error:', error);
    }
  }, []);

  /**
   * Handle start button click
   * - Record start timestamp to Firebase (syncs across all devices)
   * - Start the timer
   * - Prevent multiple starts
   */
  const handleStart = async () => {
    if (isTimerRunning) {
      return; // Prevent multiple starts
    }

    if (!database) {
      console.error('Firebase database not initialized');
      alert('Firebase is not configured. Please check the console for errors.');
      return;
    }

    const newStartTime = Date.now();

    try {
      const timerRef = ref(database, 'timer');

      // Write to Firebase - this will sync to all connected devices
      await set(timerRef, {
        startTime: newStartTime,
        isRunning: true
      });

      console.log('Timer started successfully');
      // Local state will be updated by the Firebase listener
    } catch (error) {
      console.error('Error starting timer:', error);
      alert('Failed to start timer. Please check your Firebase configuration and database rules.');
    }
  };

  /**
   * Handle timer completion
   * - Stop the timer
   * - Show end state
   * - Allow restart
   */
  const handleTimerEnd = async () => {
    const timerRef = ref(database, 'timer');

    try {
      // Update Firebase to mark timer as ended
      await set(timerRef, {
        startTime: null,
        isRunning: false
      });

      setIsTimerRunning(false);
      setIsTimerEnded(true);

      // Optional: Play a subtle notification sound
      // Uncomment the following lines to enable sound
      // const audio = new Audio('/notification.mp3');
      // audio.play().catch(err => console.log('Audio play failed:', err));
    } catch (error) {
      console.error('Error ending timer:', error);
    }
  };

  /**
   * Handle restart
   * - Clear Firebase data
   * - Reset state
   */
  const handleRestart = async () => {
    const timerRef = ref(database, 'timer');

    try {
      // Clear Firebase data
      await set(timerRef, {
        startTime: null,
        isRunning: false
      });

      setIsTimerRunning(false);
      setIsTimerEnded(false);
      setStartTime(null);
    } catch (error) {
      console.error('Error restarting timer:', error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-400 relative">
      {/* Top Logos */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 z-10">
        <img
          src="/images/sjbit-logo.png"
          alt="SJBIT Logo"
          className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
        />
      </div>
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-10">
        <img
          src="/images/cse-logo.png"
          alt="Department of CSE Logo"
          className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
        />
      </div>

      {/* Main container with responsive padding */}
      <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">

        {/* Header */}
        <header className="text-center mb-12 sm:mb-16 pt-16 sm:pt-20 md:pt-24">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 text-green-400 tracking-tight animate-pulse-slow" style={{ fontFamily: "'Orbitron', 'Rajdhani', sans-serif" }}>
            AXIOM 2025
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-green-500 font-light tracking-widest uppercase" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            24-Hour Hackathon
          </p>
        </header>

        {/* Hero section with timer */}
        <main className="flex flex-col items-center justify-center">

          {/* Timer display */}
          <div className="mb-8">
            <Timer
              onTimerEnd={handleTimerEnd}
              isRunning={isTimerRunning}
              startTime={startTime}
            />
          </div>

          {/* End state message */}
          {isTimerEnded && (
            <div
              className="text-center mb-8 animate-pulse"
              role="alert"
              aria-live="assertive"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-400 mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                🎉 TIME'S UP!
              </h2>
              <p className="text-xl sm:text-2xl text-green-500 mb-6" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                Axiom 2025 hackathon has concluded!
              </p>
              <button
                onClick={handleRestart}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-black font-bold rounded-md shadow-lg hover:shadow-green-500/50 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-400 focus:ring-opacity-50 border-2 border-green-400"
                aria-label="Start a new 24-hour countdown"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                START NEW SESSION
              </button>
            </div>
          )}

          {/* Start button - visible when timer is not running and hasn't ended */}
          <StartButton
            onClick={handleStart}
            isVisible={!isTimerRunning && !isTimerEnded}
          />

        </main>

        {/* Footer */}
        <footer className="mt-16 sm:mt-24 text-center text-green-700 text-sm">
          <p className="mb-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            Dept of CSE, SJBIT
          </p>
          <p className="text-xs" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
            Timer syncs across all devices • Uses system time for accuracy
          </p>
        </footer>

      </div>
    </div>
  );
}

export default App;
