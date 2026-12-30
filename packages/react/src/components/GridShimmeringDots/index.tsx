import { Box } from '@mui/system';
import { useCallback, useEffect, useRef } from 'react';

export interface GridShimmeringDotsProps {
  gap?: number;
  dotSize?: number;
  speed?: number;
  opacity?: number;
  colors?: readonly string[];
  background?: string;
  height?: number | string;
}

const DEFAULTS = {
  gap: 25,
  dotSize: 3.5,
  speed: 49,
  opacity: 1,
  colors: ['#2a2a2a', '#3b3b3b', '#525252'] as const,
  background: '#0a0a0c',
  height: '100%' as const,
};

class Pixel {
  width: number;
  height: number;
  ctx: CanvasRenderingContext2D;
  x: number;
  y: number;
  color: string;
  speed: number;
  size: number;
  sizeStep: number;
  minSize: number;
  maxSizeInteger: number;
  maxSize: number;
  delay: number;
  counter: number;
  counterStep: number;
  isIdle: boolean;
  isReverse: boolean;
  isShimmer: boolean;

  constructor(
    width: number,
    height: number,
    context: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    speed: number,
    delay: number,
    dotSize: number
  ) {
    this.width = width;
    this.height = height;
    this.ctx = context;
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = this.getRandomValue(0.1, 0.9) * speed;
    this.size = 0;
    this.sizeStep = Math.random() * 0.4;
    this.minSize = 0.5;
    this.maxSizeInteger = dotSize;
    this.maxSize = this.getRandomValue(this.minSize, this.maxSizeInteger);
    this.delay = delay;
    this.counter = 0;
    this.counterStep = Math.random() * 4 + (this.width + this.height) * 0.01;
    this.isIdle = false;
    this.isReverse = false;
    this.isShimmer = false;
  }

  getRandomValue(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  draw() {
    const centerOffset = this.maxSizeInteger * 0.5 - this.size * 0.5;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(
      this.x + centerOffset,
      this.y + centerOffset,
      this.size,
      this.size
    );
  }

  appear() {
    this.isIdle = false;
    if (this.counter <= this.delay) {
      this.counter += this.counterStep;
      return;
    }
    if (this.size >= this.maxSize) this.isShimmer = true;
    if (this.isShimmer) this.shimmer();
    else this.size += this.sizeStep;
    this.draw();
  }

  shimmer() {
    if (this.size >= this.maxSize) this.isReverse = true;
    else if (this.size <= this.minSize) this.isReverse = false;
    if (this.isReverse) this.size -= this.speed;
    else this.size += this.speed;
  }
}

function getEffectiveSpeed(value: number, reducedMotion: boolean) {
  const min = 0;
  const max = 100;
  const throttle = 0.001;
  if (value <= min || reducedMotion) return min;
  if (value >= max) return max * throttle;
  return value * throttle;
}

const GridShimmeringDots = ({
  gap = DEFAULTS.gap,
  dotSize = DEFAULTS.dotSize,
  speed = DEFAULTS.speed,
  opacity = DEFAULTS.opacity,
  colors = DEFAULTS.colors,
  background = DEFAULTS.background,
  height = DEFAULTS.height,
}: GridShimmeringDotsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<Pixel[]>([]);
  const reducedMotionRef = useRef(false);
  const lastFrameRef = useRef(0);

  const init = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const width = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gapInt = Math.max(1, Math.floor(gap));
    const effSpeed = getEffectiveSpeed(speed, reducedMotionRef.current);
    const diag = Math.sqrt(width * width + h * h);
    const sz = Math.max(1, dotSize);
    const colorList = colors.length > 0 ? colors : DEFAULTS.colors;
    const pxs: Pixel[] = [];
    for (let x = 0; x < width; x += gapInt) {
      for (let y = 0; y < h; y += gapInt) {
        const color = colorList[Math.floor(Math.random() * colorList.length)];
        const delay = reducedMotionRef.current ? 0 : Math.random() * diag * 0.5;
        pxs.push(new Pixel(width, h, ctx, x, y, color, effSpeed, delay, sz));
      }
    }
    pixelsRef.current = pxs;
  }, [gap, dotSize, speed, colors]);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    lastFrameRef.current = performance.now();
  }, []);

  useEffect(() => {
    init();
    const observer = new ResizeObserver(() => init());
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [init]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);

      // Cap at ~60fps so high-refresh displays don't double the size-step rate.
      const now = performance.now();
      const dt = now - lastFrameRef.current;
      const timeInterval = 1000 / 60;
      if (dt < timeInterval) return;
      lastFrameRef.current = now - (dt % timeInterval);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!ctx || !canvas) return;

      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      const pixels = pixelsRef.current;
      for (let i = 0; i < pixels.length; i++) pixels[i].appear();
    };

    lastFrameRef.current = performance.now();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        width: '100%',
        height,
        background,
        overflow: 'hidden',
      }}
    >
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default GridShimmeringDots;
