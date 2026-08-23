"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const WindowControls = ({
  closeColor = "#ff2d8d",
  onClose,
  onMinimize,
  onMaximize,
}: {
  closeColor?: string;
  onClose?: (e: React.MouseEvent) => void;
  onMinimize?: (e: React.MouseEvent) => void;
  onMaximize?: (e: React.MouseEvent) => void;
}) => (
  <div className="flex items-center gap-1.5 flex-shrink-0 select-none" aria-hidden="true">
    <span
      onClick={onMinimize}
      className="w-4 h-4 sm:w-5 sm:h-5 bg-[#14122e] hover:bg-[#201d4a] text-gray-300 border border-white/20 flex items-center justify-center text-[10px] font-bold shadow-[1px_1px_0_rgba(0,0,0,0.5)] transition-colors active:translate-y-0.5 cursor-pointer select-none"
    >
      _
    </span>
    <span
      onClick={onMaximize}
      className="w-4 h-4 sm:w-5 sm:h-5 bg-[#14122e] hover:bg-[#201d4a] text-gray-300 border border-white/20 flex items-center justify-center text-[10px] font-bold shadow-[1px_1px_0_rgba(0,0,0,0.5)] transition-colors active:translate-y-0.5 cursor-pointer select-none"
    >
      □
    </span>
    <span
      onClick={onClose}
      style={{ backgroundColor: closeColor }}
      className="w-4 h-4 sm:w-5 sm:h-5 text-white border border-white/30 flex items-center justify-center text-[10px] font-extrabold shadow-[1px_1px_0_rgba(0,0,0,0.5)] hover:brightness-125 transition-all active:translate-y-0.5 cursor-pointer select-none"
    >
      ×
    </span>
  </div>
);

export default function CyberWindow({
  title = "SYSTEM_NODE.EXE",
  children,
  className = "",
  dropShadowColor = "#ff2d8d",
  enableTilt = true,
  titleBarGradient,
  icon,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
  dropShadowColor?: string;
  enableTilt?: boolean;
  titleBarGradient?: string;
  icon?: React.ReactNode;
}) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = {
    stiffness: 220,
    damping: 24,
    mass: 0.5,
  };

  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-4deg", "4deg"]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isTouch =
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;
      setIsTouchDevice(isTouch);
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !enableTilt) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !enableTilt) return;
    if (!rectRef.current) {
      rectRef.current = e.currentTarget.getBoundingClientRect();
    }

    const rect = rectRef.current;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rawX = (clientX - rect.left) / rect.width - 0.5;
      const rawY = (clientY - rect.top) / rect.height - 0.5;

      const pctX = Math.min(0.5, Math.max(-0.5, rawX));
      const pctY = Math.min(0.5, Math.max(-0.5, rawY));

      x.set(pctX);
      y.set(pctY);
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rectRef.current = null;
    x.set(0);
    y.set(0);
    setIsPressed(false);
  };

  const defaultGradient =
    dropShadowColor === "#22d3ee"
      ? "linear-gradient(to right, rgba(34, 211, 238, 0.25), rgba(124, 58, 237, 0.2), rgba(8, 10, 28, 0.9))"
      : "linear-gradient(to right, rgba(255, 45, 141, 0.25), rgba(124, 58, 237, 0.2), rgba(8, 10, 28, 0.9))";

  return (
    <div className="perspective-[1000px] w-full h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        style={{
          rotateX: isTouchDevice || !enableTilt ? 0 : rotateX,
          rotateY: isTouchDevice || !enableTilt ? 0 : rotateY,
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
          boxShadow: `5px 5px 0px 0px ${dropShadowColor}, 0 8px 30px rgba(0,0,0,0.5)`,
        }}
        animate={{
          scale: isPressed ? 0.99 : 1,
        }}
        transition={{
          duration: 0.15,
          ease: "easeOut",
        }}
        className={`group relative rounded-none bg-[#080a1c]/80 backdrop-blur-md border-2 border-[#1e1938] hover:border-[#ff2d8d]/50 font-mono overflow-hidden select-none flex flex-col h-full transition-colors duration-300 will-change-transform ${className}`}
      >
        {/* Title Bar */}
        <div
          style={{
            background: titleBarGradient || defaultGradient,
          }}
          className="px-3 py-2 border-b-2 border-[#1e1938] flex items-center justify-between select-none shrink-0"
        >
          <div className="flex items-center gap-2 truncate pr-2">
            {icon ? (
              <span className="shrink-0">{icon}</span>
            ) : (
              <span
                style={{ backgroundColor: dropShadowColor }}
                className="w-2.5 h-2.5 shrink-0 shadow-[0_0_6px_currentColor]"
              />
            )}
            <span className="font-bold text-xs uppercase text-white tracking-wider truncate">
              {title}
            </span>
          </div>
          <WindowControls closeColor={dropShadowColor} />
        </div>

        {/* Window Inner Body */}
        <div className="m-1.5 sm:m-2 p-4 sm:p-5 flex-1 bg-[#050718]/70 border border-white/5 flex flex-col justify-between overflow-hidden shadow-[inset_1px_1px_0_rgba(255,255,255,0.06),inset_-1px_-1px_0_rgba(0,0,0,0.4)]">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
