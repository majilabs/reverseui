import React, { useEffect } from 'react';
import {
  animate,
  Easing,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';
import { Box, keyframes } from '@mui/system';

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
      <Box component={motion.span}>{displayedText}</Box>
      {showCursor && <TypingCursor />}
    </>
  );
};

const blinkKeyframe = keyframes`
  0% {
      opacity: 0;
  }

  50% {
      opacity: 1;
  }

  100% {
      opacity: 0;
  }
`;

const TypingCursor = () => {
  return (
    <Box
      sx={{
        width: '2px',
        height: 16,
        display: 'inline-block',
        ml: '3px',
        mb: '-2px',
        background: '#c2e6ebd4',
        animation: `${blinkKeyframe} 1.5s infinite`,
      }}
    />
  );
};

export default Typewriter;
