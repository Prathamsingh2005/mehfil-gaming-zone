"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function MouseGlow() {
  const [enabled, setEnabled] = useState(false);

  const mouseX = useSpring(-500, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  const mouseY = useSpring(-500, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(pointer: fine) and (min-width: 768px)",
    );

    const updateDeviceStatus = () => {
      setEnabled(mediaQuery.matches);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    updateDeviceStatus();

    mediaQuery.addEventListener("change", updateDeviceStatus);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      mediaQuery.removeEventListener("change", updateDeviceStatus);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[3] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/[0.07] blur-[110px]"
      style={{
        x: mouseX,
        y: mouseY,
      }}
    />
  );
}