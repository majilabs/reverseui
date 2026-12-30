import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';

export interface LinkPreviewProps {
  href: string;
  children: React.ReactNode;
  imageSrc: string;
  imageWidth?: number;
}

const LinkPreview = ({
  href,
  children,
  imageSrc,
  imageWidth = 220,
}: LinkPreviewProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);

  const previewX = useSpring(mouseX, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - imageWidth / 2 - 8;
    mouseX.set(x);
  };

  return (
    <span
      className="relative inline"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="pointer-events-none absolute bottom-full left-1/2 z-[2] mb-2.5 flex rounded-lg bg-white p-1 shadow-[0_5px_10px_rgba(0,0,0,0.12)]"
            style={{ width: imageWidth, x: previewX }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={imageSrc}
              alt={`Preview image of URL ${href}`}
              className="block h-auto w-full rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};

export default LinkPreview;
