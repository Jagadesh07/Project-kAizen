import { useEffect, useRef } from "react";

type DotFieldProps = {
  dotRadius?: number;
  dotSpacing?: number;
  bulgeStrength?: number;
  glowRadius?: number;
  sparkle?: boolean;
  waveAmplitude?: number;
  cursorRadius?: number;
  cursorForce?: number;
  bulgeOnly?: boolean;
  gradientFrom?: string;
  gradientTo?: string;
  glowColor?: string;
};

const DotField = ({
  dotRadius = 1.5,
  dotSpacing = 14,
  bulgeStrength = 60,
  glowRadius = 160,
  sparkle = false,
  waveAmplitude = 0,
  cursorRadius = 300,
  cursorForce = 0.1,
  bulgeOnly = false,
  gradientFrom = "#ffffff",
  gradientTo = "#888888",
  glowColor = "rgba(255, 255, 255, 0.2)",
}: DotFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frameId = 0;
    let width = 0;
    let height = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const pixelRatio = window.devicePixelRatio || 1;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const updatePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const clearPointer = () => {
      pointerRef.current = { x: -9999, y: -9999 };
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);

      const gradient = context.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, gradientFrom);
      gradient.addColorStop(1, gradientTo);
      context.fillStyle = gradient;

      const pointer = pointerRef.current;

      for (let y = dotSpacing / 2; y < height; y += dotSpacing) {
        for (let x = dotSpacing / 2; x < width; x += dotSpacing) {
          const distanceX = pointer.x - x;
          const distanceY = pointer.y - y;
          const distance = Math.hypot(distanceX, distanceY);
          const influence = Math.max(0, 1 - distance / cursorRadius);
          const wave = waveAmplitude * Math.sin((x + y + time * 0.05) * 0.03);
          const sparkleBoost = sparkle ? Math.sin(time * 0.01 + x * 0.2 + y * 0.2) * 0.35 : 0;
          const offset = bulgeOnly ? influence * bulgeStrength : influence * bulgeStrength + wave;
          const angle = Math.atan2(y - pointer.y, x - pointer.x);
          const dotX = x + Math.cos(angle) * offset * cursorForce;
          const dotY = y + Math.sin(angle) * offset * cursorForce;
          const radius = dotRadius + influence * 2 + sparkleBoost;

          context.beginPath();
          context.arc(dotX, dotY, Math.max(0.5, radius), 0, Math.PI * 2);
          context.fill();
        }
      }

      if (glowRadius > 0 && pointer.x > -1) {
        const glow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius,
        );
        glow.addColorStop(0, glowColor);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      frameId = window.requestAnimationFrame(draw);
    };

    resizeCanvas();
    frameId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerleave", clearPointer);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerleave", clearPointer);
    };
  }, [
    bulgeOnly,
    bulgeStrength,
    cursorForce,
    cursorRadius,
    dotRadius,
    dotSpacing,
    glowColor,
    glowRadius,
    gradientFrom,
    gradientTo,
    sparkle,
    waveAmplitude,
  ]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
};

export default DotField;


    // <div className="absolute inset-0 h-full w-1/2"> 
    // <DotField
    // dotRadius={1.5}
    // dotSpacing={14}
    // bulgeStrength={67}
    // glowRadius={160}
    // sparkle={true}
    // waveAmplitude={0}
    // cursorRadius={500}
    // cursorForce={0.1}
    // bulgeOnly
    // gradientFrom="#A855F7"
    // gradientTo="#B497CF"
    // glowColor="#120F17"/>
    // </div>
