import { useEffect } from 'react';
import {
  animate,
  Easing,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';

export interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  ease?: Easing;
  showCursor?: boolean;
  onComplete?: () => void;
}

const Typewriter = (props: TypewriterProps) => {
  const {
    text,
    speed = 30,
    delay = 0,
    showCursor = false,
    ease = 'easeInOut',
    onComplete,
  } = props;
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));
  const displayedText: any = useTransform(rounded, latest =>
    text.slice(0, latest)
  );

  useEffect(() => {
    const controls = animate(count, text.length, {
      delay: delay / 1000,
      duration: (speed * text.length) / 1000,
      ease: ease,
      onComplete: () => {
        onComplete?.();
      },
    });

    return controls.stop;
  }, [text, speed, delay, count, onComplete]);

  return (
    <>
      <motion.span>{displayedText}</motion.span>
      {showCursor && <TypingCursor />}
    </>
  );
};

const TypingCursor = () => {
  return (
    <>
      <style>{`
        @keyframes typewriter-blink {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
      <span
        className="-mb-0.5 ml-[3px] inline-block h-4 w-0.5 bg-[#c2e6ebd4]"
        style={{ animation: 'typewriter-blink 1.5s infinite' }}
      />
    </>
  );
};

export default Typewriter;
