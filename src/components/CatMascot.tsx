"use client";

import { useEffect, useRef, useState } from "react";

const DIRECTIONS = [
  "up-left",
  "up",
  "up-right",
  "left",
  "center",
  "right",
  "down-left",
  "down",
  "down-right",
] as const;

const REACTIONS = [
  "blink",
  "heart",
  "sparkle",
  "surprised",
  "wink",
  "bashful",
  "sleepy",
  "dizzy",
  "delighted",
] as const;

type Direction = (typeof DIRECTIONS)[number];
type Reaction = (typeof REACTIONS)[number] | null;

const CLOCKWISE: Direction[] = [
  "right",
  "down-right",
  "down",
  "down-left",
  "left",
  "up-left",
  "up",
  "up-right",
];
const SECTOR = (Math.PI * 2) / CLOCKWISE.length;
const HYSTERESIS = 0.12;
const DEAD_ZONE = 70;
const PAYOFFS: Reaction[] = ["heart", "sparkle", "delighted"];
const BOOP_PAYOFF = 120;
const BOOP_END = 560;
const SQUASH_MS = 420;
const DIZZY_AFTER = 4;
const DIZZY_WINDOW = 1600;
const DIZZY_END = 1100;

const SQUASH: Keyframe[] = [
  { transform: "scale(1, 1)", easing: "ease-in" },
  { transform: "scale(1.1, 0.86)", offset: 0.18, easing: "ease-out" },
  { transform: "scale(0.95, 1.08)", offset: 0.45, easing: "ease-in-out" },
  { transform: "scale(1.03, 0.97)", offset: 0.72, easing: "ease-in-out" },
  { transform: "scale(1, 1)" },
];

const layer: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundSize: "300% 300%",
  backgroundRepeat: "no-repeat",
};

const cell = (index: number): React.CSSProperties => ({
  backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`,
});

const wrap = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle));
const clamp = (value: number) => Math.min(1, Math.max(-1, value));

interface CatMascotProps {
  size?: number;
  className?: string;
  label?: string;
  hint?: string;
}

export const CatMascot = ({
  size = 96,
  className,
  label = "mascot",
  hint,
}: CatMascotProps) => {
  const moverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const squashRef = useRef<HTMLSpanElement>(null);
  const timersRef = useRef<number[]>([]);
  const boopsRef = useRef({ count: 0, at: 0 });
  const [direction, setDirection] = useState<Direction>("center");
  const [reaction, setReaction] = useState<Reaction>(null);

  useEffect(() => {
    let sector = -1;
    let pointer: { x: number; y: number } | null = null;
    let frame: number | null = null;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyShift = () => {
      if (moverRef.current) {
        moverRef.current.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      }
    };

    const step = () => {
      frame = null;
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (Math.abs(target.x - current.x) < 0.05 && Math.abs(target.y - current.y) < 0.05) {
        current.x = target.x;
        current.y = target.y;
        applyShift();
        return;
      }

      applyShift();
      frame = requestAnimationFrame(step);
    };

    const setTarget = (x: number, y: number) => {
      target.x = x;
      target.y = y;

      if (reduceMotion) {
        current.x = x;
        current.y = y;
        applyShift();
        return;
      }

      if (frame === null) {
        frame = requestAnimationFrame(step);
      }
    };

    const lookCenter = () => {
      sector = -1;
      setDirection("center");
      setTarget(0, 0);
    };

    const aim = () => {
      const button = buttonRef.current;
      if (!button || !pointer) return;

      const box = button.getBoundingClientRect();
      const dx = pointer.x - (box.left + box.width / 2);
      const dy = pointer.y - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy);

      if (distance < DEAD_ZONE) {
        lookCenter();
        return;
      }

      setTarget(clamp(dx / 260) * 18, clamp(dy / 200) * 12);

      const angle = Math.atan2(dy, dx);
      if (sector !== -1 && Math.abs(wrap(angle - sector * SECTOR)) < SECTOR / 2 + HYSTERESIS) {
        return;
      }

      sector = (Math.round(angle / SECTOR) + CLOCKWISE.length) % CLOCKWISE.length;
      setDirection(CLOCKWISE[sector]);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      aim();
    };

    const onPointerLeave = () => {
      pointer = null;
      lookCenter();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", aim, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", aim);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const boop = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];

    const later = (ms: number, next: Reaction) => {
      timersRef.current.push(window.setTimeout(() => setReaction(next), ms));
    };

    const now = Date.now();
    const boops = boopsRef.current;
    boops.count = now - boops.at < DIZZY_WINDOW ? boops.count + 1 : 1;
    boops.at = now;

    if (boops.count >= DIZZY_AFTER) {
      boops.count = 0;
      setReaction("dizzy");
      later(DIZZY_END, null);
    } else {
      setReaction("blink");
      later(BOOP_PAYOFF, PAYOFFS[(boops.count - 1) % PAYOFFS.length]);
      later(BOOP_END, null);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      squashRef.current?.animate(SQUASH, { duration: SQUASH_MS, easing: "linear" });
    }
  };

  return (
    <div
      ref={moverRef}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        willChange: "transform",
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={boop}
        aria-label={`Boop the ${label}`}
        className={className}
        style={{
          position: "relative",
          display: "block",
          flexShrink: 0,
          width: size,
          height: size,
          padding: 0,
          border: 0,
          background: "transparent",
          appearance: "none",
          cursor: "pointer",
          userSelect: "none",
        }}
      >
      <span
        ref={squashRef}
        style={{
          position: "relative",
          display: "block",
          width: "100%",
          height: "100%",
          transformOrigin: "50% 78%",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            ...layer,
            backgroundImage: 'url("/mascots/cat-directions.webp")',
            ...cell(DIRECTIONS.indexOf(direction)),
            opacity: reaction ? 0 : 1,
          }}
        />
        <span
          aria-hidden="true"
          style={{
            ...layer,
            backgroundImage: 'url("/mascots/cat-reactions.webp")',
            ...cell(REACTIONS.indexOf(reaction ?? "blink")),
            opacity: reaction ? 1 : 0,
          }}
        />
      </span>
      </button>
      {hint ? (
        <span className="hidden rounded-full border border-border/70 bg-card/95 px-3 py-1.5 text-[0.68rem] font-medium text-muted-foreground shadow-sm backdrop-blur-sm sm:inline-flex">
          {hint}
        </span>
      ) : null}
    </div>
  );
};
