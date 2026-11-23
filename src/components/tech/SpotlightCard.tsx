"use client";

import React, { useCallback, useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SpotlightCard({
  children,
  className = "",
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node && e.pointerType !== "touch") {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        node.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      }
      onPointerMove?.(e);
    },
    [onPointerMove]
  );

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-card relative overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-[var(--spotlight-border)] ${className}`}
      {...props}
    >
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}
