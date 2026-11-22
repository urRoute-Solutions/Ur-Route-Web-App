"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if device supports hover/touch
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }
    setMounted(true);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("button, a, input, select, [role='button'], .clickable, .rail-thumb, .search-field");
      if (interactive) {
        setIsPointer(true);
        document.body.classList.add("cursor-hover");
      } else {
        setIsPointer(false);
        document.body.classList.remove("cursor-hover");
      }
    };

    const onMouseDown = () => {
      setIsPressed(true);
      document.body.classList.add("cursor-pressed");
    };

    const onMouseUp = () => {
      setIsPressed(false);
      document.body.classList.remove("cursor-pressed");
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.classList.remove("cursor-hover", "cursor-pressed");
    };
  }, []);

  if (!mounted || isTouch) return null;

  return (
    <div
      className="ur-custom-cursor"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    />
  );
}
