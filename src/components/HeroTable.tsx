"use client";

import { useRef } from "react";

/*
  One table on open ground, to scale. On load the ball makes one legal serve
  (a bounce on each side) and comes to rest. Tap the table and the ball is played there.
*/
export function HeroTable() {
  const ball = useRef<HTMLSpanElement>(null);

  function play(e: React.PointerEvent<HTMLDivElement>) {
    const el = ball.current;
    if (!el) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    el.style.animation = "none";
    el.style.left = `${Math.min(98, Math.max(2, x))}%`;
    el.style.top = `${Math.min(97, Math.max(3, y))}%`;
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      // The ball leaves the table and lands: bigger means higher.
      el.animate([{ scale: 1 }, { scale: 1.8, offset: 0.45 }, { scale: 1 }], {
        duration: 460,
        easing: "cubic-bezier(0.3, 0, 0.6, 1)",
      });
    }
  }

  return (
    <div className="home-table" aria-hidden="true">
      <div className="home-table-top" onPointerDown={play}>
        <span className="home-net" />
        <span ref={ball} className="ball home-ball" />
      </div>
    </div>
  );
}
