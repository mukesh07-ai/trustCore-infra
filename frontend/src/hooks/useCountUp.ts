import { useState, useEffect } from 'react';

export function useCountUp(target: number, durationMs: number = 2000, trigger: boolean = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    
    let start = 0;
    const end = target;
    if (start === end) {
      setCount(end);
      return;
    }

    const totalFrames = Math.round(durationMs / 16.7); // 60 FPS
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      // Easing out quadratic
      const progress = frame / totalFrames;
      const easedProgress = progress * (2 - progress);
      
      const current = Math.round(start + easedProgress * (end - start));
      setCount(current);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      }
    }, 16.7);

    return () => clearInterval(counter);
  }, [target, durationMs, trigger]);

  return count;
}
