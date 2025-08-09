// src/components/Typewriter.jsx
import { useEffect, useState } from "react";
import "./Typewriter.css"; // We'll create this next

const Typewriter = ({ phrases = [], speed = 100, loop = true }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(speed);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];

    const handleTyping = () => {
      if (isDeleting) {
        // Deleting text
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(speed / 2);
      } else {
        // Adding text
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        setTypingSpeed(speed);
      }

      if (!isDeleting && displayText === currentPhrase) {
        // Finished typing, pause then start deleting
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayText === "") {
        // Finished deleting, move to next phrase
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setTypingSpeed(500); // Pause before starting next phrase
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [
    displayText,
    currentPhraseIndex,
    isDeleting,
    phrases,
    speed,
    typingSpeed,
  ]);

  return (
    <span className="typewriter">
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Typewriter;
