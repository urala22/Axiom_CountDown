import { useState } from 'react';

/**
 * StartButton Component
 * 
 * Accessible button to start/restart the countdown timer
 * Features:
 * - Keyboard accessible
 * - Screen reader friendly with ARIA labels
 * - Visual focus states (WCAG compliant)
 * - Click animation
 * - High contrast colors
 */
const StartButton = ({ onClick, isVisible }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
    onClick();
    
    // Reset animation state
    setTimeout(() => setIsPressed(false), 200);
  };

  const handleKeyDown = (e) => {
    // Support Enter and Space keys for accessibility
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`
        mt-8 px-8 py-4 text-xl font-bold uppercase
        bg-green-600 hover:bg-green-700
        text-black rounded-md
        shadow-lg hover:shadow-green-500/50
        transition-all duration-300 ease-in-out
        focus:outline-none focus:ring-4 focus:ring-green-400 focus:ring-opacity-50
        active:scale-95
        ${isPressed ? 'scale-95' : 'scale-100'}
        transform
        border-2 border-green-400
      `}
      aria-label="Start 24-hour countdown timer for Axiom 2025 hackathon"
      role="button"
      tabIndex={0}
      style={{ fontFamily: "'Rajdhani', sans-serif" }}
    >
      <span className="flex items-center gap-2">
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
            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Let's Begin
      </span>
    </button>
  );
};

export default StartButton;

