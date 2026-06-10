import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ScratchCard
 * Wraps any children with a canvas scratch-to-reveal overlay.
 * Once ≥55% is scratched the overlay fades out fully and a callback fires.
 */
export default function ScratchCard({ children, label = 'Scratch to reveal', onRevealed }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);

  const drawFoil = (ctx, width, height) => {
    // Gradient foil background
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#2d0a1e');
    grad.addColorStop(0.4, '#5a1a3a');
    grad.addColorStop(0.7, '#3b0f28');
    grad.addColorStop(1, '#1a0510');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle sparkle dots
    const sparkleCount = Math.max(70, Math.floor((width * height) / 420));
    for (let i = 0; i < sparkleCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 1.4 + 0.3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.3 + 0.06})`;
      ctx.fill();
    }

    // Hint text
    const titleSize = Math.max(11, Math.min(16, width * 0.06));
    const subSize = Math.max(10, Math.min(13, width * 0.045));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 7;

    ctx.font = `bold ${titleSize}px monospace`;
    ctx.fillStyle = 'rgba(255, 72, 154, 1)';
    ctx.fillText('✦ SCRATCH TO REVEAL ✦', width / 2, height / 2 - 14);

    ctx.font = `bold ${subSize}px monospace`;
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fillText(label, width / 2, height / 2 + 12);
    ctx.restore();
  };

  // Keep the canvas resolution in sync with its display size.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const paint = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);
      drawFoil(ctx, width, height);
    };

    paint();
    const observer = new ResizeObserver(() => paint());
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [label]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const scratch = (e) => {
    if (!isDrawing.current || revealed) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e, canvas);
    const scratchRadius = Math.max(18, canvas.width * 0.08);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, scratchRadius, 0, Math.PI * 2);
    ctx.fill();

    // Check coverage every ~20 px of movement
    checkCoverage(ctx, canvas);
  };

  const checkCoverage = (ctx, canvas) => {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) transparent++;
    }
    const p = Math.round((transparent / (pixels.length / 4)) * 100);
    setPercent(p);
    if (p >= 55 && !revealed) {
      setRevealed(true);
      onRevealed?.();
    }
  };

  return (
    <div className="relative w-full h-full select-none">
      {/* The actual card content sits underneath */}
      <div className="w-full h-full">{children}</div>

      {/* Canvas overlay */}
      <AnimatePresence>
        {!revealed && (
          <motion.canvas
            ref={canvasRef}
            width={400}
            height={220}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeOut' } }}
            onMouseDown={(e) => { isDrawing.current = true; scratch(e); }}
            onMouseMove={scratch}
            onMouseUp={() => { isDrawing.current = false; }}
            onMouseLeave={() => { isDrawing.current = false; }}
            onTouchStart={(e) => { isDrawing.current = true; scratch(e); }}
            onTouchMove={scratch}
            onTouchEnd={() => { isDrawing.current = false; }}
            className="absolute inset-0 w-full h-full rounded-2xl cursor-crosshair touch-none z-20"
            style={{ touchAction: 'none' }}
          />
        )}
      </AnimatePresence>

      {/* Revealed flash */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 rounded-2xl bg-white pointer-events-none z-30"
          />
        )}
      </AnimatePresence>

      {/* Progress hint bar at bottom while scratching */}
      {!revealed && percent > 2 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-1 rounded-full bg-white/10 overflow-hidden z-30 pointer-events-none">
          <motion.div
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.1 }}
            className="h-full rounded-full bg-love-magenta/70"
          />
        </div>
      )}
    </div>
  );
}
