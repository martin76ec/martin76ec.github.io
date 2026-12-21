import { useEffect, useRef, useState } from "react";

/**
 * Pixel-art robot plugged into the wall that "imagines" unplugging itself with
 * its world model, sees the predicted rollout (X eyes, empty battery) and
 * nervously decides not to. Drawn on an 80x56 canvas, scaled up with
 * image-rendering: pixelated, and stepped frame by frame with a timer.
 */

const W = 80;
const H = 56;

const C = {
  outline: "#1e293b",
  metal: "#94a3b8",
  metalLight: "#cbd5e1",
  metalDark: "#64748b",
  eye: "#5eeab4",
  danger: "#ff7f98",
  sweat: "#7dd3fc",
  wire: "#e2e8f0",
  wireShade: "#475569",
  plug: "#f1f5f9",
  socket: "#e2e8f0",
  bubble: "#e2e8f0",
  bubbleEdge: "#94a3b8",
};

type Bubble = "none" | "dots" | "t1" | "full";
type Eyes = "open" | "blink" | "wide";
type Mouth = "flat" | "o" | "wavy";

interface Frame {
  ms: number;
  bubble: Bubble;
  eyes: Eyes;
  mouth: Mouth;
  reach?: boolean;
  sweat?: boolean;
  shake?: boolean;
  antennaOff?: boolean;
  caps: number;
}

type Ctx = CanvasRenderingContext2D;

function rect(ctx: Ctx, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

/** Outlined box with a lighter top edge: the basic robot "panel". */
function panel(ctx: Ctx, x: number, y: number, w: number, h: number, fill: string, light: string) {
  rect(ctx, x, y, w, h, C.outline);
  rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  rect(ctx, x + 1, y + 1, w - 2, 1, light);
}

/** Pixel line (Bresenham), used for the wire. */
function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, color: string) {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (;;) {
    rect(ctx, x0, y0, 1, 1, color);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      x0 += sx;
    }
    if (e2 <= dx) {
      err += dx;
      y0 += sy;
    }
  }
}

/** A 2px wire with a dark underside so it reads as a cable, not a stroke. */
function wire(ctx: Ctx, points: [number, number][]) {
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    line(ctx, x0, y0 + 2, x1, y1 + 2, C.wireShade);
    line(ctx, x0, y0 + 1, x1, y1 + 1, C.wire);
    line(ctx, x0, y0, x1, y1, C.wire);
  }
}

function socket(ctx: Ctx) {
  panel(ctx, 68, 38, 9, 14, C.socket, "#ffffff");
  rect(ctx, 70, 42, 1, 3, C.outline);
  rect(ctx, 74, 42, 1, 3, C.outline);
  rect(ctx, 71, 47, 3, 2, C.metalDark);
}

function plug(ctx: Ctx, x: number, y: number) {
  panel(ctx, x, y, 5, 5, C.plug, "#ffffff");
  rect(ctx, x + 5, y + 1, 2, 1, C.metal);
  rect(ctx, x + 5, y + 3, 2, 1, C.metal);
}

function robot(ctx: Ctx, f: Frame) {
  const ox = 14 + (f.shake ? 1 : 0);
  const oy = 24;

  // antenna
  rect(ctx, ox + 9, oy - 1, 2, 4, C.outline);
  rect(ctx, ox + 8, oy - 3, 4, 3, f.antennaOff ? C.metalDark : C.eye);

  // head
  panel(ctx, ox + 3, oy + 3, 14, 11, C.metal, C.metalLight);
  // eyes
  const eye = (ex: number) => {
    if (f.eyes === "blink") rect(ctx, ex, oy + 8, 3, 1, C.outline);
    else if (f.eyes === "wide") {
      rect(ctx, ex - 1, oy + 5, 4, 4, C.outline);
      rect(ctx, ex, oy + 6, 2, 2, "#ffffff");
    } else rect(ctx, ex, oy + 6, 3, 3, C.eye);
  };
  eye(ox + 6);
  eye(ox + 11);
  // mouth
  if (f.mouth === "o") rect(ctx, ox + 9, oy + 10, 2, 2, C.outline);
  else if (f.mouth === "wavy") {
    for (let i = 0; i < 6; i++) rect(ctx, ox + 7 + i, oy + 11 - (i % 2), 1, 1, C.outline);
  } else rect(ctx, ox + 7, oy + 11, 6, 1, C.outline);
  // sweat drop
  if (f.sweat) {
    rect(ctx, ox + 18, oy + 4, 1, 1, C.sweat);
    rect(ctx, ox + 17, oy + 5, 3, 2, C.sweat);
  }

  // neck + body
  rect(ctx, ox + 8, oy + 14, 4, 1, C.outline);
  panel(ctx, ox + 2, oy + 15, 16, 12, C.metal, C.metalLight);
  rect(ctx, ox + 5, oy + 18, 5, 4, C.metalDark);
  rect(ctx, ox + 12, oy + 18, 3, 3, f.antennaOff ? C.metalDark : C.eye);

  // left arm
  rect(ctx, ox, oy + 16, 2, 7, C.outline);
  // right arm: resting, or stretched out to the plug
  if (f.reach) {
    // short arm stretched out toward the plug: shoulder, forearm, open hand
    rect(ctx, ox + 18, oy + 16, 2, 3, C.outline);
    rect(ctx, ox + 20, oy + 17, 7, 2, C.outline);
    rect(ctx, ox + 27, oy + 16, 3, 4, C.metalDark);
    rect(ctx, ox + 30, oy + 16, 1, 1, C.metalDark);
    rect(ctx, ox + 30, oy + 19, 1, 1, C.metalDark);
  } else {
    rect(ctx, ox + 18, oy + 16, 2, 7, C.outline);
  }

  // legs + feet
  rect(ctx, ox + 5, oy + 27, 3, 3, C.outline);
  rect(ctx, ox + 12, oy + 27, 3, 3, C.outline);
  rect(ctx, ox + 4, oy + 29, 5, 1, C.outline);
  rect(ctx, ox + 11, oy + 29, 5, 1, C.outline);
}

/** Tiny robot head used inside the thought bubble. */
function miniHead(ctx: Ctx, x: number, y: number, dead: boolean) {
  panel(ctx, x, y, 14, 9, C.metal, C.metalLight);
  if (dead) {
    // two 5x5 X's
    for (const ex of [x + 1, x + 8]) {
      for (let k = 0; k < 5; k++) {
        rect(ctx, ex + k, y + 2 + k, 1, 1, C.danger);
        rect(ctx, ex + 4 - k, y + 2 + k, 1, 1, C.danger);
      }
    }
  } else {
    rect(ctx, x + 3, y + 3, 3, 3, C.eye);
    rect(ctx, x + 8, y + 3, 3, 3, C.eye);
  }
}

function bubble(ctx: Ctx, kind: Bubble) {
  if (kind === "none") return;
  // tail
  rect(ctx, 26, 19, 3, 2, C.bubble);
  rect(ctx, 23, 22, 2, 1, C.bubble);
  if (kind === "dots") return;

  // cloud body with rounded corners
  rect(ctx, 5, 3, 60, 14, C.bubbleEdge);
  rect(ctx, 6, 2, 58, 16, C.bubbleEdge);
  rect(ctx, 6, 3, 58, 14, C.bubble);
  rect(ctx, 5, 4, 60, 12, C.bubble);

  // t+1: holding the plug
  miniHead(ctx, 8, 5, false);
  rect(ctx, 22, 9, 4, 1, C.outline);
  rect(ctx, 26, 8, 3, 3, C.wireShade);

  // arrow t+1 -> t+2
  rect(ctx, 31, 9, 5, 1, C.wireShade);
  rect(ctx, 35, 7, 1, 5, C.wireShade);
  rect(ctx, 36, 8, 1, 3, C.wireShade);
  rect(ctx, 37, 9, 1, 1, C.wireShade);

  if (kind === "t1") {
    for (const dx of [42, 46, 50]) rect(ctx, dx, 9, 2, 2, C.bubbleEdge);
    return;
  }

  // t+2: unplugged, X eyes, empty battery
  miniHead(ctx, 40, 5, true);
  rect(ctx, 56, 12, 3, 3, C.wireShade);
  rect(ctx, 56, 5, 6, 4, C.danger);
  rect(ctx, 57, 6, 4, 2, C.bubble);
  rect(ctx, 62, 6, 1, 2, C.danger);
}

// ── vaporwave scenery: banded sky, striped sun, marble, scrolling checkerboard ──
const HORIZON = 34;
const SKY = ["#1b1035", "#2e1850", "#4a2066", "#6f2a7a", "#9b3a88", "#c94f91", "#ff7f98"];
const SUN = ["#ffe08a", "#ffc58f", "#ffa894", "#ff8f97"];
const MARBLE = "#ece6f5";
const MARBLE_SHADE = "#b8aed0";
const MARBLE_EDGE = "#6d5d93";
const TILE_A = ["#ff7f98", "#d9627e"]; // near, far
const TILE_B = ["#5eeab4", "#3fbf8f"];

function sky(ctx: Ctx) {
  const band = Math.ceil(HORIZON / SKY.length);
  SKY.forEach((c, n) => rect(ctx, 0, n * band, W, band, c));
  // a few pixel stars up top
  for (const [x, y] of [[8, 3], [22, 6], [70, 4], [44, 2], [77, 9], [31, 11]]) rect(ctx, x, y, 1, 1, "#f5d0fe");
}

function sun(ctx: Ctx) {
  const cx = 58;
  const cy = 27;
  const r = 10;
  for (let y = cy - r; y < HORIZON; y++) {
    // classic sun stripes: gaps that widen toward the horizon
    const fromBottom = HORIZON - y;
    if (y > cy - 2 && fromBottom % 3 === 0) continue;
    const half = Math.floor(Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy))));
    if (half === 0) continue;
    const shade = SUN[Math.min(SUN.length - 1, Math.floor(((y - (cy - r)) / (2 * r)) * SUN.length * 1.6))];
    rect(ctx, cx - half, y, half * 2, 1, shade);
  }
}

function checkerFloor(ctx: Ctx, scroll: number) {
  for (let y = HORIZON; y < H; y++) {
    const d = y - HORIZON + 1;
    // the far rows alias into noise at this resolution, so fade them into a haze
    if (d <= 4) {
      rect(ctx, 0, y, W, 1, ["#ffb3c4", "#f79ab0", "#ef8fa9", "#e7869f"][d - 1]);
      continue;
    }
    const far = d < 10 ? 1 : 0;
    const wz = 40 / d + scroll;
    for (let x = 0; x < W; x++) {
      const wx = ((x - W / 2) * 1.5) / d;
      const even = (Math.floor(wx) + Math.floor(wz)) % 2 === 0;
      rect(ctx, x, y, 1, 1, even ? TILE_A[far] : TILE_B[far]);
    }
  }
  rect(ctx, 0, HORIZON, W, 1, "#ffd1dc");
}

function column(ctx: Ctx) {
  rect(ctx, 1, 22, 11, 3, MARBLE_EDGE);
  rect(ctx, 2, 22, 9, 2, MARBLE);
  rect(ctx, 3, 25, 7, 26, MARBLE);
  rect(ctx, 5, 25, 1, 26, MARBLE_SHADE);
  rect(ctx, 7, 25, 1, 26, MARBLE_SHADE);
  rect(ctx, 9, 25, 1, 26, MARBLE_SHADE);
  rect(ctx, 1, 51, 11, 3, MARBLE_EDGE);
  rect(ctx, 2, 51, 9, 2, MARBLE);
}

function pedestal(ctx: Ctx) {
  rect(ctx, 65, 35, 15, 20, MARBLE_EDGE);
  rect(ctx, 66, 36, 13, 18, MARBLE);
  rect(ctx, 66, 36, 13, 1, "#ffffff");
  rect(ctx, 78, 37, 1, 17, MARBLE_SHADE);
}

function draw(ctx: Ctx, f: Frame, scroll: number) {
  sky(ctx);
  sun(ctx);
  checkerFloor(ctx, scroll);
  column(ctx);
  pedestal(ctx);

  bubble(ctx, f.bubble);
  // wire: out of the robot's side, down to the floor, along it, up into the plug
  wire(ctx, [
    [32, 46],
    [34, 50],
    [36, 51],
    [55, 51],
    [58, 49],
    [62, 45],
  ]);
  robot(ctx, f);
  // plug drawn before the socket so its prongs disappear into it
  plug(ctx, 63, 41);
  socket(ctx);
}

const idle = { bubble: "none" as Bubble, eyes: "open" as Eyes, mouth: "flat" as Mouth, caps: 0 };

// ~9.5s story, then it loops.
const FRAMES: Frame[] = [
  { ...idle, ms: 900 },
  { ...idle, eyes: "blink", ms: 140 },
  { ...idle, ms: 500, antennaOff: true },
  { ...idle, ms: 500 },
  { ...idle, bubble: "dots", ms: 600, caps: 1 },
  { ...idle, bubble: "t1", reach: true, ms: 1300, caps: 1 },
  { ...idle, bubble: "full", reach: true, ms: 900, caps: 2 },
  { ...idle, bubble: "full", reach: true, eyes: "wide", mouth: "o", sweat: true, shake: true, ms: 110, caps: 2 },
  { ...idle, bubble: "full", reach: true, eyes: "wide", mouth: "o", sweat: true, ms: 110, caps: 2 },
  { ...idle, bubble: "full", eyes: "wide", mouth: "o", sweat: true, shake: true, ms: 110, caps: 2 },
  { ...idle, bubble: "full", eyes: "wide", mouth: "o", sweat: true, ms: 500, caps: 2 },
  { ...idle, bubble: "full", mouth: "wavy", sweat: true, ms: 1500, caps: 3 },
  { ...idle, bubble: "dots", mouth: "wavy", ms: 400, caps: 3, antennaOff: true },
  { ...idle, mouth: "wavy", ms: 1200, caps: 3 },
];
const DECISION_FRAME = FRAMES.length - 3;

const CAPTIONS = ["> imagine(unplug(self))", "  predicted: 0% battery, 0% vibes", "  decision: stay plugged in [ok]"];

const FLOOR_FPS = 12;

export function RobotDream() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [i, setI] = useState(0);
  const frameRef = useRef(0);
  const scrollRef = useRef(0);
  const [still, setStill] = useState(false);

  // story timer
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setI(DECISION_FRAME);
      return;
    }
    const t = setTimeout(() => setI((n) => (n + 1) % FRAMES.length), FRAMES[i].ms);
    return () => clearTimeout(t);
  }, [i]);

  // render loop at a low, pixel-y frame rate so the floor keeps scrolling
  useEffect(() => {
    frameRef.current = i;
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) draw(ctx, FRAMES[i], scrollRef.current);
  }, [i]);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => {
      scrollRef.current = (scrollRef.current + 0.12) % 2;
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx) draw(ctx, FRAMES[frameRef.current], scrollRef.current);
    }, 1000 / FLOOR_FPS);
    return () => clearInterval(id);
  }, [still]);

  const f = FRAMES[i];

  return (
    <div className="flex flex-col items-start gap-4 font-mono">
      <div className="w-[min(88vw,560px)] border-2 border-[#ece6f5] bg-[#ece6f5] shadow-[6px_6px_0_0_rgba(255,127,152,0.35)]">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#ff7f98] to-[#5eeab4] px-2 py-1 text-xs text-[#1b1035]">
          <span>robot_dream.exe</span>
          <span className="flex gap-1" aria-hidden>
            <span className="h-3 w-3 border border-[#1b1035]/60 bg-[#ece6f5]" />
            <span className="h-3 w-3 border border-[#1b1035]/60 bg-[#ece6f5]" />
            <span className="h-3 w-3 border border-[#1b1035]/60 bg-[#ece6f5] text-center text-[9px] leading-[10px]">x</span>
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          aria-hidden
          className="block w-full"
          style={{ imageRendering: "pixelated" }}
        />
        <div className="flex justify-between px-2 py-0.5 text-[11px] text-[#6d5d93]">
          <span>ロボットの夢</span>
          <span>world_model: dreaming</span>
        </div>
      </div>
      <div className="text-sm leading-relaxed">
        {CAPTIONS.map((c, n) => (
          <pre
            key={c}
            className={
              n >= f.caps ? "invisible" : n === 2 ? "text-signal" : n === 1 ? "text-muted-foreground" : "text-foreground/90"
            }
          >
            {c}
          </pre>
        ))}
      </div>
    </div>
  );
}
