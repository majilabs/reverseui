import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface SocialLinkItem {
  name: string;
  /** Icon shown above the name on hover. */
  image: string;
  href: string;
}

export interface SocialLinksProps {
  links: SocialLinkItem[];
  color?: string;
  /** Color of the other links while one is hovered. */
  mutedColor?: string;
  /** Icon width and height in px. */
  iconSize?: number;
}

const iconVariants = {
  hidden: { opacity: 0, y: 10, rotate: 0, filter: 'blur(2px)' },
  visible: (tilt: number) => ({
    opacity: 1,
    y: 0,
    rotate: tilt,
    filter: 'blur(0px)',
  }),
  exit: {
    opacity: 0,
    y: 10,
    rotate: 0,
    filter: 'blur(3px)',
    transition: { type: 'spring', bounce: 0, duration: 0.55 },
  },
};

const SocialLinks = ({
  links,
  color = '#171717',
  mutedColor = '#d1d0d0',
  iconSize = 34,
}: SocialLinksProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="flex items-center gap-4">
      {links.map((link, index) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(null)}
          onFocus={() => setActiveIndex(index)}
          onBlur={() => setActiveIndex(null)}
          className="relative font-medium no-underline transition-colors duration-300 ease-out"
          style={{
            color:
              activeIndex === null || activeIndex === index
                ? color
                : mutedColor,
          }}
        >
          {link.name}
          <AnimatePresence>
            {activeIndex === index && (
              <motion.img
                src={link.image}
                alt=""
                custom={index % 2 ? 3 : -3}
                variants={iconVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute left-1/2 max-w-none rounded-lg object-cover"
                style={{
                  top: -(iconSize + 11),
                  x: '-50%',
                  width: iconSize,
                  height: iconSize,
                }}
              />
            )}
          </AnimatePresence>
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
