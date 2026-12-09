
import { useEffect, useRef } from "react";

const SEGMENTS = 16;

type Point = {
  x: number;
  y: number;
};

const CustomCursor = () => {
  const segmentsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef<Point>({ x: -100, y: -100 });
  const pointsRef = useRef<Point[]>(
    Array.from({ length: SEGMENTS }, () => ({ x: -100, y: -100 }))
  );

  useEffect(() => {
    let animationFrame = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: event.clientX,
        y: event.clientY,
      };
    };

    const animate = () => {
      const points = pointsRef.current;

      points[0] = {
        x: mouseRef.current.x,
        y: mouseRef.current.y,
      };

      for (let i = 1; i < SEGMENTS; i++) {
        const previous = points[i - 1];
        const current = points[i];

        points[i] = {
          x: current.x + (previous.x - current.x) * 0.35,
          y: current.y + (previous.y - current.y) * 0.35,
        };
      }

      segmentsRef.current.forEach((segment, index) => {
        if (!segment) return;

        const point = points[index];
        const size = Math.max(5, 18 - index * 0.8);

        segment.style.transform =
          `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;

        segment.style.width = `${size}px`;
        segment.style.height = `${size}px`;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="snake-cursor pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {Array.from({ length: SEGMENTS }).map((_, index) => (
        <div
          key={index}
          ref={(element) => {
            segmentsRef.current[index] = element;
          }}
          className="snake-segment"
          style={{
            opacity: 1 - index * 0.052,
            background:
              index === 0
                ? "#ffffff"
                : `hsl(${280 - index * 3}, 95%, ${65 - index * 1.2}%)`,
            boxShadow:
              index === 0
                ? "0 0 12px #ffffff, 0 0 25px #c084fc"
                : "0 0 12px rgba(168, 85, 247, 0.6)",
          }}
        />
      ))}
    </div>
  );
};

export default CustomCursor;
