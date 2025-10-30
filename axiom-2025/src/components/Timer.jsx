import { useState, useEffect, useRef } from 'react';
import { ref, onValue, get } from 'firebase/database';
import { database } from '../firebase';

/**
 * Timer Component
 *
 * Displays a precise 24-hour countdown timer that:
 * - Uses system time difference to avoid drift
 * - Syncs start time across all devices via Firebase Realtime Database
 * - Handles edge cases (negative time, clock changes)
 * - Accessible with ARIA live regions
 * - Updates every second
 */
const Timer = ({ onTimerEnd, isRunning, startTime }) => {
  const [timeRemaining, setTimeRemaining] = useState(24 * 60 * 60 * 1000); // 24 hours in milliseconds
  const intervalRef = useRef(null);
  const TOTAL_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  // Listen to Firebase for timer state changes
  useEffect(() => {
    const timerRef = ref(database, 'timer');

    // Subscribe to real-time updates
    const unsubscribe = onValue(timerRef, (snapshot) => {
      const data = snapshot.val();

      if (data && data.startTime && data.isRunning) {
        const now = Date.now();
        const elapsed = now - data.startTime;
        const remaining = Math.max(0, TOTAL_DURATION - elapsed);

        // If more than 24 hours have passed, treat as ended
        if (remaining === 0) {
          setTimeRemaining(0);
          onTimerEnd();
          return;
        }

        setTimeRemaining(remaining);
      } else if (!data || !data.isRunning) {
        // Reset to 24 hours when not running
        setTimeRemaining(TOTAL_DURATION);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [onTimerEnd, TOTAL_DURATION]);

  useEffect(() => {
    if (!isRunning || !startTime) {
      // Clear interval when timer is not running
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Update timer every second using system time difference
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;
      const remaining = Math.max(0, TOTAL_DURATION - elapsed);

      setTimeRemaining(remaining);

      // Timer reached zero
      if (remaining === 0) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        onTimerEnd();
      }
    }, 1000);

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, startTime, onTimerEnd, TOTAL_DURATION]);

  /**
   * Format milliseconds to HH:MM:SS
   */
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return {
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeRemaining);
  
  // Create accessible time string for screen readers
  const accessibleTime = `${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`;

  return (
    <div className="timer-container">
      {/* Screen reader announcement - updates every second */}
      <div 
        className="sr-only" 
        role="timer" 
        aria-live="polite" 
        aria-atomic="true"
        aria-label="Countdown timer"
      >
        {isRunning ? accessibleTime : '24 hours ready to start'}
      </div>
      
      {/* Visual timer display */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-4 text-6xl sm:text-8xl md:text-9xl font-bold tabular-nums"
        aria-hidden="true"
        style={{ fontFamily: "'Orbitron', 'Courier New', monospace" }}
      >
        {/* Hours */}
        <div className="flex flex-col items-center">
          <div className="bg-black text-green-400 px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-2xl digit-transition border-2 border-green-500 shadow-green-500/50">
            {hours}
          </div>
          <span className="text-xs sm:text-sm text-green-600 mt-2 uppercase tracking-wider" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Hours</span>
        </div>

        {/* Separator */}
        <div className="text-green-500 animate-pulse-slow pb-8">:</div>

        {/* Minutes */}
        <div className="flex flex-col items-center">
          <div className="bg-black text-green-400 px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-2xl digit-transition border-2 border-green-500 shadow-green-500/50">
            {minutes}
          </div>
          <span className="text-xs sm:text-sm text-green-600 mt-2 uppercase tracking-wider" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Minutes</span>
        </div>

        {/* Separator */}
        <div className="text-green-500 animate-pulse-slow pb-8">:</div>

        {/* Seconds */}
        <div className="flex flex-col items-center">
          <div className="bg-black text-green-400 px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-2xl digit-transition border-2 border-green-500 shadow-green-500/50">
            {seconds}
          </div>
          <span className="text-xs sm:text-sm text-green-600 mt-2 uppercase tracking-wider" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Seconds</span>
        </div>
      </div>
    </div>
  );
};

export default Timer;

