import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

export interface LikeButtonProps {
  count?: number;
  isLiked?: boolean;
  onClick?: () => void;
}

const transition = {
  type: 'spring',
  stiffness: 600,
  damping: 100,
  duration: 0.5,
};

const LikeButton = (props: LikeButtonProps) => {
  const { onClick, count = 0, isLiked: isLikedProp = false } = props;
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [isLiked, setIsLiked] = useState(isLikedProp);

  const handleClick = () => {
    if (!isLiked) {
      setShouldAnimate(prevState => !prevState);
    }
    setIsLiked(prevState => !prevState);
    onClick?.();
  };

  useEffect(() => {
    if (shouldAnimate) {
      let tid = setTimeout(() => {
        setShouldAnimate(prevState => !prevState);
      }, 520);

      return () => {
        clearTimeout(tid);
      };
    }
  }, [shouldAnimate]);

  return (
    <motion.div
      layout
      className="flex h-10 cursor-pointer select-none items-center gap-4 rounded-xl transition-[background] duration-200 ease-out hover:bg-[linear-gradient(rgb(35_35_35)_0%,rgb(35_35_35)_100%)]"
      style={{
        background: 'linear-gradient(rgb(35 35 35) 0%, rgb(28 28 28) 100%)',
        boxShadow:
          'rgba(255, 255, 255, 0.02) 1px 1px 0px 0px inset, rgba(255, 255, 255, 0.02) -1px -1px 0px 0px inset, rgba(255, 255, 255, 0.02) 1px -1px 0px 0px inset, rgba(255, 255, 255, 0.02) -1px 1px 0px 0px inset, rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.175) 0px 4px 8px 0px',
      }}
      onClick={handleClick}
    >
      <div className="flex items-center gap-4 pl-3">
        <div className="relative mt-1.5 h-5 w-5" tabIndex={-1}>
          <motion.div
            animate={shouldAnimate ? { y: -6, x: -2, rotate: -2 } : {}}
            transition={{
              type: 'spring',
              stiffness: 800,
              damping: 100,
              duration: 0.5,
            }}
            className="absolute bottom-0.5 left-0.5 z-[2] flex"
          >
            <LikeIcon active={isLiked} />
          </motion.div>
          <motion.div
            animate={shouldAnimate ? { y: -8, x: 1, rotate: 2 } : {}}
            transition={{
              type: 'spring',
              stiffness: 600,
              damping: 100,
              duration: 0.5,
              delay: 0.05,
            }}
            className="absolute -right-[5px] bottom-2 z-[1] flex"
          >
            <LikeIcon active={isLiked} />
          </motion.div>
          <AnimatePresence>{shouldAnimate && <Confetti />}</AnimatePresence>
        </div>
        <span className="font-medium text-[hsl(0,0%,99%)]">
          {isLiked ? 'Liked' : 'Like'}
        </span>
      </div>
      <div className="h-full py-1.5">
        <div className="h-full w-px bg-white/5" />
      </div>
      <motion.div
        layout
        className="relative flex flex-col items-center justify-center overflow-hidden py-[9px] pr-4 font-medium text-white/45"
      >
        {/* Width hack */}
        <span className="invisible h-0 opacity-0">20</span>
        <span className="invisible h-0 opacity-0">21</span>
        <motion.span
          style={{
            position: isLiked ? 'absolute' : 'relative',
            opacity: isLiked ? 0 : 1,
            top: isLiked ? -22 : 0,
          }}
          animate={{
            opacity: isLiked ? 0 : 1,
            top: isLiked ? -22 : 0,
          }}
          transition={{
            type: 'spring',
            damping: 60,
            stiffness: 500,
            duration: 0.3,
            ease: [0.45, 0, 0.55, 1],
          }}
        >
          {count}
        </motion.span>
        <motion.span
          style={{
            position: isLiked ? 'relative' : 'absolute',
            opacity: isLiked ? 1 : 0,
            bottom: isLiked ? 0 : -22,
          }}
          animate={{
            color: 'hsl(0 0% 99%)',
            opacity: isLiked ? 1 : 0,
            bottom: isLiked ? 0 : -22,
          }}
          transition={{
            type: 'spring',
            damping: 60,
            stiffness: 500,
            duration: 0.3,
            ease: [0.45, 0, 0.55, 1],
          }}
        >
          {count + 1}
        </motion.span>
      </motion.div>
    </motion.div>
  );
};

const LikeIcon = ({ active }: { active?: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    stroke={active ? 'hsl(0 0% 99%)' : '#8c8c8c'}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2.5"
    viewBox="0 0 25 25"
    fill={active ? 'hsl(0 0% 99%)' : 'rgb(35, 35, 35)'}
    style={{
      filter:
        'drop-shadow(2px 0 0 rgb(35 35 35)) drop-shadow(-2px 0 0 rgb(35 35 35)) drop-shadow(0 2px 0 rgb(35 35 35)) drop-shadow(0 -2px 0 rgb(35 35 35))',
    }}
  >
    <path d="M7 10v12M15 5.88L14 10h5.83a2 2 0 011.92 2.56l-2.33 8A2 2 0 0117.5 22H4a2 2 0 01-2-2v-8a2 2 0 012-2h2.76a2 2 0 001.79-1.11L12 2a3.13 3.13 0 013 3.88z" />
  </svg>
);

const Confetti = () => {
  const variants = {
    initial: {
      opacity: 0,
      scale: 0,
    },
    animate: (e: any) => {
      return {
        opacity: 1,
        scale: 1,
        x: e.animateX,
        y: e.animateY,
        rotate: e.animateRotate ?? 0,
      };
    },
    exit: (e: any) => {
      return {
        opacity: 0.5,
        scale: 0,
        x: e.exitX,
        y: e.exitY,
        rotate: e.exitRotate ?? 0,
      };
    },
  };
  return (
    <>
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: 8,
          animateY: -12,
          exitX: 18,
          exitY: -15,
        }}
        transition={{
          ...transition,
          stiffness: 600,
        }}
        className="absolute -bottom-3.5 right-px h-1.5 w-1.5 rounded-full bg-[hsl(0,0%,50%)]"
      />
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: 7,
          animateY: -14,
          exitX: 27,
          exitY: -10,
        }}
        transition={{
          ...transition,
          stiffness: 500,
        }}
        className="absolute -bottom-1 -right-2.5 h-2 w-2 rounded-full bg-[hsl(0,0%,50%)]"
      />
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: 8,
          animateY: -26,
          exitX: 13,
          exitY: -22,
        }}
        transition={{
          ...transition,
          stiffness: 800,
        }}
        className="absolute -right-px top-0 h-1.5 w-1.5 rounded-full bg-[hsl(0,0%,50%)]"
      />
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: -26,
          animateY: -14,
          exitX: -30,
          exitY: -17,
        }}
        transition={{
          ...transition,
          stiffness: 600,
        }}
        className="absolute left-3 top-2 h-1.5 w-1.5 rounded-full bg-[hsl(0,0%,50%)]"
      />
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: -12,
          animateY: -22,
          exitX: -16,
          exitY: -17,
          animateRotate: -30,
          exitRotate: -70,
        }}
        transition={{
          ...transition,
          stiffness: 600,
        }}
        className="absolute left-[3px] -top-[15px] flex"
      >
        <StarIcon />
      </motion.div>
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        custom={{
          animateX: 21,
          animateY: -7,
          exitX: 26,
          exitY: -5,
          animateRotate: 30,
          exitRotate: 70,
        }}
        transition={{
          ...transition,
          stiffness: 600,
        }}
        className="absolute left-2.5 -top-2.5 flex"
      >
        <StarIcon />
      </motion.div>
    </>
  );
};

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="hsl(0 0% 50%)"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default LikeButton;
