import { animate, motion, useSpring, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

export interface XRayProps {
  children: React.ReactNode;
}

const XRay = ({ children }: XRayProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseStartY = useRef(0);
  const [scannerOpacity, setScannerOpacity] = useState(0);
  const animationRef = useRef<any>(null);

  const initialScannerPosition = 174;
  const scanLineOffset = 2;

  const y = useSpring(0, {
    damping: 32,
    stiffness: 500,
    mass: 0.8,
  });

  const clipPath = useTransform(y, latest => `inset(${latest}px 0 0 0)`);

  useEffect(() => {
    if (animationRef.current) {
      animationRef.current.stop();
    }

    const startAnimation = async () => {
      if (containerRef.current) {
        y.set(containerRef.current.clientHeight);

        await new Promise(resolve => setTimeout(resolve, 300));
        setScannerOpacity(1);
        animationRef.current = animate(y, initialScannerPosition, {
          type: 'spring',
          stiffness: 350,
          damping: 50,
          mass: 0.3,
        });
      }
    };

    startAnimation();

    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, []);

  const constrainValue = (value: number, [min, max]: any, multiplier = 2) => {
    if (value > max) {
      const diff = value - max;
      return (
        max + (diff > 0 ? Math.sqrt(diff) : -Math.sqrt(-diff)) * multiplier
      );
    }
    if (value < min) {
      const diff = value - min;
      return (
        min + (diff > 0 ? Math.sqrt(diff) : -Math.sqrt(-diff)) * multiplier
      );
    }
    return value;
  };

  const handleMouseEnter = () => {
    const { y: rectY } = containerRef.current!.getBoundingClientRect();
    mouseStartY.current = rectY;
  };

  const handleMouseLeave = () => {
    animate(y, initialScannerPosition, {
      type: 'spring',
      stiffness: 350,
      damping: 50,
    });
  };

  const handleMouseMove = (event: any) => {
    let offset = event.clientY - mouseStartY.current;
    offset = constrainValue(
      offset,
      [100, containerRef.current!.offsetHeight - 100],
      6
    );
    y.set(offset);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={containerRef}
      className="relative border border-white/10 px-12 py-[90px]"
    >
      <Corner position="top-left" />
      <Corner position="top-right" />
      <Corner position="bottom-left" />
      <Corner position="bottom-right" />

      <div className="text-white">{children}</div>

      <motion.div
        className="absolute left-0 top-0 h-0.5 w-full bg-[#009e86]"
        style={{
          y: useTransform(y, v => v - scanLineOffset),
          opacity: scannerOpacity,
        }}
      />

      <motion.div
        className="absolute inset-0 z-[2] flex items-center p-12 pointer-events-none select-none"
        style={{ clipPath, opacity: scannerOpacity }}
      >
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            background: 'linear-gradient(180deg, #006354 0,transparent 100%)',
          }}
        />
        <div
          style={{
            color: 'hsl(0 0% 8.5%)',
            textShadow:
              '-1px -1px 0 #00aa95,1px -1px 0 #00aa95,-1px 1px 0 #00aa95,1px 1px 0 #00aa95',
          }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};

interface CornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const Corner = ({ position }: CornerProps) => {
  const posClasses = {
    'top-left': '-top-px -left-px',
    'top-right': '-top-px -right-px',
    'bottom-left': '-bottom-px -left-px',
    'bottom-right': '-bottom-px -right-px',
  };

  const beforeClasses = {
    'top-left': 'left-0 top-0',
    'top-right': 'right-0 top-0',
    'bottom-left': 'left-0 bottom-0',
    'bottom-right': 'right-0 bottom-0',
  };

  return (
    <>
      <style>{`
        .xray-corner-${position}::before {
          content: "";
          position: absolute;
          background: #009e86;
          width: 15px;
          height: 1px;
          ${position.includes('top') ? 'top: 0;' : 'bottom: 0;'}
          ${position.includes('left') ? 'left: 0;' : 'right: 0;'}
        }
        .xray-corner-${position}::after {
          content: "";
          position: absolute;
          background: #009e86;
          width: 1px;
          height: 15px;
          ${position.includes('top') ? 'top: 0;' : 'bottom: 0;'}
          ${position.includes('left') ? 'left: 0;' : 'right: 0;'}
        }
      `}</style>
      <div
        className={`xray-corner-${position} absolute h-[15px] w-[15px] ${posClasses[position]}`}
      />
    </>
  );
};

export default XRay;
