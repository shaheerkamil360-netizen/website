import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 380, damping: 28, mass: 0.6 };
  const ringConfig = { stiffness: 150, damping: 20, mass: 0.8 };

  const dotX = useSpring(mouseX, springConfig);
  const dotY = useSpring(mouseY, springConfig);
  const ringX = useSpring(mouseX, ringConfig);
  const ringY = useSpring(mouseY, ringConfig);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button'], input, textarea, select, [data-cursor='pointer']")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousemove", onHoverStart);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousemove", onHoverStart);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [isVisible, mouseX, mouseY]);

  const ringSize = isHovering ? 44 : isClicking ? 18 : 32;
  const dotSize = isHovering ? 6 : isClicking ? 12 : 6;

  return (
    <>
      {/* Outer ring — lags behind with spring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          marginLeft: -(ringSize / 2),
          marginTop: -(ringSize / 2),
          borderColor: isHovering ? "hsl(3 90% 52%)" : "white",
          borderWidth: isHovering ? 2 : 1.5,
          opacity: isVisible ? 1 : 0,
          transition: "width 0.2s ease, height 0.2s ease, margin 0.2s ease, border-color 0.2s ease",
        }}
        animate={{ scale: isClicking ? 0.85 : 1 }}
        transition={{ duration: 0.12 }}
      />

      {/* Inner dot — snaps precisely */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          width: dotSize,
          height: dotSize,
          marginLeft: -(dotSize / 2),
          marginTop: -(dotSize / 2),
          backgroundColor: isHovering ? "hsl(3 90% 52%)" : "white",
          opacity: isVisible ? 1 : 0,
          transition: "width 0.15s ease, height 0.15s ease, margin 0.15s ease, background-color 0.15s ease",
          mixBlendMode: "difference",
        }}
        animate={{ scale: isClicking ? 1.5 : 1 }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
