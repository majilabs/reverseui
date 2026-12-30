import {
  Children,
  CSSProperties,
  ElementType,
  Fragment,
  ReactNode,
} from 'react';
import { motion } from 'motion/react';

export interface TextBlurRevealProps {
  /** Text is revealed letter by letter; elements are revealed as one piece. */
  children: ReactNode;
  /** Time each letter takes, and the time a line's letters are spread over, in ms. */
  duration?: number;
  /** Wait before the first letter, in ms. */
  delay?: number;
  /** Starting blur in px. */
  blur?: number;
  /** Text stays hidden until this is true. */
  animate?: boolean;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

interface Part {
  content: ReactNode;
  index: number;
}

interface Line {
  words: Part[][];
  length: number;
}

// Letters and elements that touch each other form one word, so lines only
// break where the text has a space. "\n" starts a new line.
const splitLines = (children: ReactNode) => {
  const lines: Line[] = [{ words: [[]], length: 0 }];

  Children.toArray(children).forEach(child => {
    const isText = typeof child === 'string' || typeof child === 'number';

    (isText ? Array.from(String(child)) : [child]).forEach(content => {
      const line = lines[lines.length - 1];

      if (content === '\n') {
        lines.push({ words: [[]], length: 0 });
        return;
      }

      if (isText && /\s/.test(content as string)) {
        line.words.push([]);
      } else {
        line.words[line.words.length - 1].push({ content, index: line.length });
      }

      if (isText) line.length += 1;
    });
  });

  return lines.map(line => ({
    ...line,
    words: line.words.filter(word => word.length > 0),
  }));
};

const TextBlurReveal = ({
  children,
  duration = 2000,
  delay = 0,
  blur = 20,
  animate = true,
  as: Component = 'div',
  className,
  style,
}: TextBlurRevealProps) => {
  const hidden = {
    opacity: 0,
    filter: `blur(${blur}px)`,
    transform: 'translateY(0.5em)',
  };
  const visible = {
    opacity: 1,
    filter: 'blur(0px)',
    transform: 'translateY(0em)',
  };

  return (
    <Component className={className} style={style}>
      {splitLines(children).map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.words.map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && ' '}
              <span className="inline-flex items-center align-middle">
                {word.map((part, partIndex) => (
                  <motion.span
                    key={partIndex}
                    initial={hidden}
                    animate={animate ? visible : hidden}
                    transition={{
                      duration: duration / 1000,
                      delay:
                        (delay +
                          (duration / Math.max(line.length, 1)) * part.index +
                          (duration / 2) * lineIndex) /
                        1000,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {part.content}
                  </motion.span>
                ))}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Component>
  );
};

export default TextBlurReveal;
