import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { renderToString } from "react-dom/server";
import { CheckCircle2, X, Download, ShieldCheck, ArrowRight, HelpCircle, Menu, FolderArchive, Music2, Video, Pause, Play, VolumeX, Volume2, Zap, Terminal, Tag, XCircle, HardDrive, ArrowLeft, Check, Copy, Home, BookOpen, Cpu, FileQuestion, ExternalLink, Info, FileText, Scale, Lock, Code2, Users, Shield, Globe, CheckCircle, Clock, Mail, ChevronDown, Send, ChevronUp, Layers, History, Monitor, AlertTriangle, Activity, User, Wrench } from "lucide-react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
function FaqAccordion({
  items = [],
  title = "",
  className = "",
  ...props
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const toggleItem = (index) => {
    setActiveIndex((prev) => prev === index ? null : index);
  };
  return /* @__PURE__ */ jsxs("div", { className: `v-faq-container ${className}`, ...props, children: [
    title && /* @__PURE__ */ jsx("h2", { className: "v-faq-title", children: title }),
    /* @__PURE__ */ jsx("ul", { className: "v-faq-list", role: "list", children: items.map((item, index) => {
      const isActive = activeIndex === index;
      return /* @__PURE__ */ jsxs(
        "li",
        {
          className: `v-faq-item ${isActive ? "is-active" : ""}`,
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: `v-faq-button ${isActive ? "is-active" : ""}`,
                onClick: () => toggleItem(index),
                "aria-expanded": isActive,
                "aria-controls": `faq-answer-${index}`,
                id: `faq-btn-${index}`,
                children: [
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: "v-faq-sign",
                      "aria-hidden": "true",
                      children: isActive ? "−" : "+"
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { className: "v-faq-question", children: item.question }),
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: "v-faq-chevron",
                      "aria-hidden": "true"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "div",
              {
                id: `faq-answer-${index}`,
                role: "region",
                "aria-labelledby": `faq-btn-${index}`,
                className: `v-faq-collapse ${isActive ? "is-active" : ""}`,
                children: /* @__PURE__ */ jsx("div", { className: "v-faq-content-inner", children: /* @__PURE__ */ jsx("div", { className: "v-faq-answer", children: item.answer }) })
              }
            )
          ]
        },
        index
      );
    }) })
  ] });
}
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);
}
const PRESETS = {
  night: { background: "#0f0f10", ink: "#ededed", warm: "#1ed760" },
  paper: { background: "#f4f3ef", ink: "#16171a", warm: "#e85d26" },
  ember: { background: "#160a06", ink: "#f2c48c", warm: "#ff5a1f" },
  cobalt: { background: "#0d1b4d", ink: "#dfe7ff", warm: "#ffcd3c" }
};
const DEFAULT_COLUMNS = [
  { title: "Work", links: [{ label: "Index" }, { label: "Archive" }, { label: "Journal" }] },
  { title: "Studio", links: [{ label: "About" }, { label: "Process" }, { label: "Careers" }] },
  { title: "Contact", links: [{ label: "hello@halden.co" }, { label: "+47 22 00 41 00" }] }
];
const SANS_STACK = '"IBM Plex Sans", "Inter Tight", "Inter Variable", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif';
const MONO_STACK = '"IBM Plex Mono", "JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace';
function hwfHex(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function hwfRadius(coverage, gap) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}
function hwfStep(x, y, vx, vy, hx, hy, px, py, r) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 1e-3;
    const f = (1 - d / r) * 2.6;
    vx += dx / d * f;
    vy += dy / d * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}
function hwfWarmth(x, y, hx, hy, span) {
  const d = Math.hypot(x - hx, y - hy);
  return Math.min(1, d / span);
}
function hwfFitSize(measured, width) {
  return measured > 0 ? width / measured * 100 : 0;
}
const HWF_CSS = `
.hwf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--hwf-bg); color: var(--hwf-ink); -webkit-font-smoothing: antialiased;
}
.hwf-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; }
.hwf-top {
  position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.2fr) repeat(4, minmax(0, 1fr));
  gap: 24px; padding: clamp(24px, 3vw, 40px) clamp(20px, 3.2vw, 44px) 0;
  font-family: var(--hwf-mono); font-size: 12px; letter-spacing: 0.01em; line-height: 1.6;
}
.hwf-brand strong { display: block; font-weight: 500; }
.hwf-brand span { opacity: .75; }
.hwf-col h3 { margin: 0 0 8px; font: inherit; opacity: .7; font-weight: 500; }
.hwf-col ul { list-style: none; margin: 0; padding: 0; }
.hwf-col a, .hwf-up, .hwf-text-item {
  color: inherit; text-decoration: none; opacity: .88; background: none; border: 0; padding: 4px 0;
  display: inline-block; min-height: 28px;
  font: inherit; letter-spacing: inherit; cursor: pointer;
  background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 100%; transition: opacity 150ms cubic-bezier(.22,1,.36,1), background-size 220ms cubic-bezier(.22,1,.36,1);
}
.hwf-text-item { cursor: default; background-image: none; opacity: .75; }
.hwf-col a:hover, .hwf-up:hover { opacity: 1; background-size: 100% 1px; }
.hwf-col a:focus-visible, .hwf-up:focus-visible { outline: 2px solid var(--hwf-warm); outline-offset: 3px; opacity: 1; }
.hwf-rule {
  position: relative; z-index: 1; display: flex; justify-content: flex-end; align-items: center; gap: 16px;
  margin: clamp(16px, 2.4vw, 28px) clamp(20px, 3.2vw, 44px) 0; padding-top: 12px;
  border-top: 1px solid color-mix(in srgb, var(--hwf-ink) 10%, transparent);
  font-family: var(--hwf-mono); font-size: 12px; letter-spacing: 0.01em;
}
.hwf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width: 900px) {
  .hwf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 18px; }
  .hwf-brand { grid-column: 1 / -1; }
}
`;
function HalftoneWordmarkFooter({
  wordmark = "halden",
  label = "Halden Studio",
  meta = "©2026 · Oslo / Lisbon",
  columns = DEFAULT_COLUMNS,
  backToTop = true,
  preset = "night",
  palette,
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.5,
  interactive = true,
  fontFamily = SANS_STACK,
  fontWeight = 800,
  monoFamily = MONO_STACK,
  height = "560px",
  className = "",
  onNavigate
}) {
  const colors = { ...PRESETS[preset] || PRESETS.night, ...palette || {} };
  const rootRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const opts = React.useRef({ colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark });
  opts.current = { colors, dotGap, radius, crop, grain, interactive, fontFamily, fontWeight, wordmark };
  const key = [wordmark, dotGap, crop, grain, fontFamily, fontWeight, colors.background, colors.ink, colors.warm].join("|");
  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = false;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let ring = { x: 0, y: 0, t: -1 };
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile = null;
    const ink = hwfHex(opts.current.colors.ink) || [241, 245, 249];
    const warm = hwfHex(opts.current.colors.warm) || [34, 211, 238];
    const layout = () => {
      const o = opts.current;
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      const face = o.fontWeight + " 100px " + o.fontFamily;
      m.font = face;
      const word = o.wordmark || " ";
      const fit = hwfFitSize(m.measureText(word).width, w * 1.02);
      m.font = o.fontWeight + " " + fit + "px " + o.fontFamily;
      const box = m.measureText(word);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;
      const c = Math.max(0, Math.min(0.6, o.crop));
      m.fillStyle = "#000";
      m.textBaseline = "alphabetic";
      m.fillText(word, (w - box.width) / 2, h + cap * c);
      const img = m.getImageData(0, 0, w, h).data;
      const gap = Math.max(3, o.dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp = [];
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + (sx + 0.5) * gap / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + (sy + 0.5) * gap / 3));
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;
      grainTile = document.createElement("canvas");
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext("2d");
      if (g) {
        const id = g.createImageData(256, 256);
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        g.putImageData(id, 0, 0);
      }
      awake = true;
    };
    const draw = (now) => {
      const o = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = o.colors.background;
      ctx.fillRect(0, 0, w, h);
      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;
      let moving = false;
      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];
        const hx = dots[j + 4];
        const hy = dots[j + 5];
        {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 1e-3;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += dx / d * f;
              vy += dy / d * f;
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) moving = true;
          else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }
        const k = hwfWarmth(x, y, hx, hy, 28);
        ctx.fillStyle = k > 0.02 ? "rgb(" + Math.round(ink[0] + (warm[0] - ink[0]) * k) + "," + Math.round(ink[1] + (warm[1] - ink[1]) * k) + "," + Math.round(ink[2] + (warm[2] - ink[2]) * k) + ")" : o.colors.ink;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }
      if (grainTile && o.grain > 0) {
        ctx.globalAlpha = Math.min(1, o.grain) * 0.09;
        ctx.globalCompositeOperation = "overlay";
        const pattern = ctx.createPattern(grainTile, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      awake = moving || ringAge < 900 || px > -1e4;
    };
    const loop = (now) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    const toLocal = (e) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const onMove = (e) => {
      if (!opts.current.interactive) return;
      const p = toLocal(e);
      px = p[0];
      py = p[1];
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    const onDown = (e) => {
      if (!opts.current.interactive || reduced) return;
      if (e.target.closest("a,button")) return;
      const p = toLocal(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    };
    layout();
    draw(performance.now());
    wake();
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);
    let alive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        layout();
        wake();
      });
    }
    let st = null;
    if (typeof window !== "undefined") {
      st = ScrollTrigger.create({
        trigger: root,
        start: "top 85%",
        once: true,
        onEnter: () => {
          ring = { x: w / 2, y: h * 0.72, t: performance.now() };
          wake();
        }
      });
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (st) st.kill();
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [key]);
  const toTop = () => {
    if (typeof window !== "undefined") {
      gsap.to(window, { duration: 1.2, scrollTo: { y: 0 }, ease: "power3.inOut" });
    }
  };
  const handleLinkClick = (e, href) => {
    if (href && href.startsWith("#") && typeof window !== "undefined") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        gsap.to(window, { duration: 1.1, scrollTo: { y: target, offsetY: 70 }, ease: "power3.inOut" });
      }
    } else if (href && href.startsWith("/") && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };
  return /* @__PURE__ */ jsxs(
    "footer",
    {
      ref: rootRef,
      className: "hwf-root " + className,
      style: {
        height,
        "--hwf-bg": colors.background,
        "--hwf-ink": colors.ink,
        "--hwf-mono": monoFamily
      },
      children: [
        /* @__PURE__ */ jsx("style", { children: HWF_CSS }),
        /* @__PURE__ */ jsx("canvas", { ref: canvasRef, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { className: "hwf-sr", children: wordmark }),
        /* @__PURE__ */ jsxs("div", { className: "hwf-top", children: [
          /* @__PURE__ */ jsxs("div", { className: "hwf-brand", children: [
            /* @__PURE__ */ jsx("strong", { children: label }),
            /* @__PURE__ */ jsx("span", { children: meta })
          ] }),
          columns.map((col) => /* @__PURE__ */ jsxs("nav", { className: "hwf-col", "aria-label": col.title, children: [
            /* @__PURE__ */ jsx("h3", { children: col.title }),
            /* @__PURE__ */ jsx("ul", { children: col.links.map((l) => /* @__PURE__ */ jsx("li", { children: l.href ? /* @__PURE__ */ jsx("a", { href: l.href, onClick: (e) => handleLinkClick(e, l.href), children: l.label }) : /* @__PURE__ */ jsx("span", { className: "hwf-text-item", children: l.label }) }, l.label)) })
          ] }, col.title))
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hwf-rule", children: backToTop ? /* @__PURE__ */ jsx("button", { type: "button", className: "hwf-up", onClick: toTop, children: "Back to top ↑" }) : null })
      ]
    }
  );
}
function BrandLogo({ size = 24 }) {
  return /* @__PURE__ */ jsx("div", { className: "cursor-brand-logo", style: { width: size, height: size }, "aria-hidden": "true", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", width: size, height: size, children: [
    /* @__PURE__ */ jsx("rect", { x: "2", y: "10", width: "2.5", height: "4", rx: "1.25", fill: "#8e8e94" }),
    /* @__PURE__ */ jsx("rect", { x: "6.5", y: "6", width: "2.5", height: "12", rx: "1.25", fill: "#ededed" }),
    /* @__PURE__ */ jsx("rect", { x: "11", y: "3", width: "2.5", height: "18", rx: "1.25", fill: "#1ed760" }),
    /* @__PURE__ */ jsx("rect", { x: "15.5", y: "7", width: "2.5", height: "10", rx: "1.25", fill: "#ededed" }),
    /* @__PURE__ */ jsx("rect", { x: "20", y: "10", width: "2.5", height: "4", rx: "1.25", fill: "#8e8e94" })
  ] }) });
}
function WindowsIcon({ size = 16, className = "" }) {
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className, "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.801" }) });
}
function AppleIcon({ size = 16, className = "" }) {
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className, "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.66-1.09 1.73-.95 2.76.99.08 2.06-.51 2.68-1.26z" }) });
}
function AndroidIcon({ size = 16, className = "" }) {
  return /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className, "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4144 13.8533 8.082 12 8.082s-3.5902.3324-5.1368.8677L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" }) });
}
function AudioGlyphField({ isPlaying = false }) {
  const canvasRef = useRef(null);
  const playingRef = useRef(isPlaying);
  playingRef.current = isPlaying;
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const chars = [".", ":", "|", "~", "#", "b"];
    const cell = 10;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let phase = 0;
    let raf = 0;
    let lastDraw = 0;
    let visible = true;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(width / cell);
      rows = Math.floor(height / cell);
    };
    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const midRow = rows / 2;
      for (let x = 0; x < cols; x++) {
        const nx = x / Math.max(1, cols - 1);
        const envelope = Math.sin(nx * Math.PI);
        const amp = (0.32 + 0.24 * Math.sin(nx * 5.2 + t) + 0.16 * Math.cos(nx * 11.4 - t * 1.4)) * envelope * (playingRef.current ? 1.15 : 0.92);
        const span = Math.max(1, amp * midRow);
        for (let y = 0; y < rows; y++) {
          const dist = Math.abs(y - midRow);
          if (dist > span) continue;
          const ratio = 1 - dist / span;
          const intensity = ratio * envelope;
          if (intensity < 0.08) continue;
          const charIndex = Math.min(chars.length - 1, Math.floor(intensity * chars.length));
          const isCrest = intensity > 0.64;
          ctx.fillStyle = isCrest ? "#1ed760" : intensity > 0.36 ? "#a1a1a6" : "#58585e";
          ctx.fillText(chars[charIndex], x * cell + cell / 2, y * cell + cell / 2);
        }
      }
    };
    resize();
    drawFrame(phase);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    const onResize = () => {
      resize();
      drawFrame(phase);
    };
    window.addEventListener("resize", onResize);
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - lastDraw < 32) return;
      lastDraw = now;
      phase += playingRef.current ? 0.2 : 0.068;
      drawFrame(phase);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "sw-glyph-canvas", "aria-hidden": "true" });
}
const __vite_import_meta_env__ = {};
function resolveReleaseAssetUrl(filename) {
  const cleanName = String(filename || "").replace(/^\/+/, "");
  const rawBase = typeof import.meta !== "undefined" && __vite_import_meta_env__ ? void 0 : "";
  const base = typeof rawBase === "string" ? rawBase.trim().replace(/\/+$/, "") : "";
  return base ? `${base}/${cleanName}` : `/${cleanName}`;
}
const PACKAGE_SPECS = {
  version: "1.0.0",
  windowsExe: {
    filename: "SonicWave-Custom-Installer.exe",
    sizeLabel: "1.82 MB",
    subtitle: "Windows 10 & 11 • Native Standalone Desktop Window (.exe)"
  },
  windowsZip: {
    filename: "SonicWave-v1.0.0-Windows.zip",
    sizeLabel: "1.74 MB",
    subtitle: "Windows 10 & 11 • Web Portable Package in Browser (.zip)"
  },
  macZip: {
    filename: "SonicWave-v1.0.0-macOS.zip",
    sizeLabel: "1.68 MB",
    subtitle: "macOS 12+ (Sonoma/Ventura/Monterey) • M1-M4 & Intel"
  },
  androidApk: {
    filename: "SonicWave.apk",
    sizeLabel: "60.7 MB",
    subtitle: "Android 8.0+ • ARM64 (v8a) • Embedded Engine"
  }
};
function triggerBinaryDownload(filename) {
  const link = document.createElement("a");
  link.href = resolveReleaseAssetUrl(filename);
  link.setAttribute("download", filename);
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    try {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    } catch {
    }
  }, 500);
}
function triggerExeDownload() {
  triggerBinaryDownload("SonicWave-Custom-Installer.exe");
}
function triggerZipDownload() {
  triggerBinaryDownload("SonicWave-v1.0.0-Windows.zip");
}
function triggerMacZipDownload() {
  triggerBinaryDownload("SonicWave-v1.0.0-macOS.zip");
}
function triggerApkDownload() {
  triggerBinaryDownload("SonicWave.apk");
}
function DownloadSuccessModal({
  isOpen,
  onClose,
  onNavigate,
  downloadType = "exe",
  onSwitchType
}) {
  const modalRef = useRef(null);
  const isExe = downloadType === "exe";
  const isMac = downloadType === "mac";
  const isApk = downloadType === "apk";
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    if (modalRef.current) {
      modalRef.current.focus();
    }
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "cursor-modal-backdrop cursor-success-backdrop",
      onClick: onClose,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "download-success-title",
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: "cursor-modal-window cursor-success-modal-window",
          onClick: (e) => e.stopPropagation(),
          tabIndex: -1,
          ref: modalRef,
          children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-modal-header cursor-success-modal-header", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-success-header-top", children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-success-icon-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsx(CheckCircle2, { size: 26, className: "cursor-success-check-icon" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-success-header-text", children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-success-kicker", children: isApk ? "Android 8.0+ · On-device engine · APK" : isMac ? "macOS · Apple Silicon & Intel · Portable" : isExe ? "Windows 64-bit · Native installer" : "Windows 64-bit · Portable package" }),
                  /* @__PURE__ */ jsx("h2", { id: "download-success-title", className: "cursor-success-title", children: "Download Started!" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-success-subtitle", children: isApk ? "SonicWave for Android (.apk) is downloading directly to your device." : isMac ? "SonicWave for macOS (.zip) is downloading to your Downloads folder." : isExe ? "SonicWave Custom Installer (.exe) is downloading to your Downloads folder." : "SonicWave Portable ZIP (.zip) is downloading to your Downloads folder." })
                ] })
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "cursor-close-btn cursor-success-close-btn",
                  onClick: onClose,
                  "aria-label": "Close download success dialog",
                  title: "Close",
                  children: /* @__PURE__ */ jsx(X, { size: 18 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-modal-body cursor-success-modal-body", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-success-file-card", children: [
                /* @__PURE__ */ jsxs("div", { className: "cursor-success-file-left", children: [
                  /* @__PURE__ */ jsx("div", { className: "cursor-success-file-icon", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Download, { size: 16 }) }),
                  /* @__PURE__ */ jsxs("div", { className: "cursor-success-file-info", children: [
                    /* @__PURE__ */ jsx("span", { className: "cursor-success-filename", children: isApk ? PACKAGE_SPECS.androidApk.filename : isMac ? PACKAGE_SPECS.macZip.filename : isExe ? PACKAGE_SPECS.windowsExe.filename : PACKAGE_SPECS.windowsZip.filename }),
                    /* @__PURE__ */ jsx("span", { className: "cursor-success-filemeta", children: isApk ? `${PACKAGE_SPECS.androidApk.sizeLabel} • ${PACKAGE_SPECS.androidApk.subtitle}` : isMac ? `${PACKAGE_SPECS.macZip.sizeLabel} • ${PACKAGE_SPECS.macZip.subtitle}` : isExe ? `${PACKAGE_SPECS.windowsExe.sizeLabel} • ${PACKAGE_SPECS.windowsExe.subtitle}` : `${PACKAGE_SPECS.windowsZip.sizeLabel} • ${PACKAGE_SPECS.windowsZip.subtitle}` })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-success-file-badge", children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-pulse-dot", "aria-hidden": "true" }),
                  /* @__PURE__ */ jsx("span", { children: "Downloading" })
                ] })
              ] }),
              /* @__PURE__ */ jsx("div", { style: { marginTop: "4px", fontSize: "13px", color: "var(--cursor-ink-muted)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px", backgroundColor: "var(--cursor-surface-2)", borderRadius: "8px", border: "1px solid var(--cursor-hairline)" }, children: isApk ? /* @__PURE__ */ jsxs("span", { children: [
                "Looking for the desktop version instead?",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-primary-text)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("exe");
                      triggerExeDownload();
                    },
                    children: "Download Windows (.exe)"
                  }
                ),
                " ",
                "•",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-ink)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("mac");
                      triggerMacZipDownload();
                    },
                    children: "macOS (.zip)"
                  }
                )
              ] }) : isMac ? /* @__PURE__ */ jsxs("span", { children: [
                "Need the Windows or Android version instead?",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-primary-text)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("exe");
                      triggerExeDownload();
                    },
                    children: "Windows (.exe)"
                  }
                ),
                " ",
                "•",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-ink)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("apk");
                      triggerApkDownload();
                    },
                    children: "Android (.apk)"
                  }
                )
              ] }) : isExe ? /* @__PURE__ */ jsxs("span", { children: [
                "Looking for Android or portable zip?",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-primary-text)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("apk");
                      triggerApkDownload();
                    },
                    children: "Download Android APK"
                  }
                ),
                " ",
                "•",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-ink)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("zip");
                      triggerZipDownload();
                    },
                    children: "Portable ZIP"
                  }
                )
              ] }) : /* @__PURE__ */ jsxs("span", { children: [
                "Want the native desktop or Android app?",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-primary-text)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("exe");
                      triggerExeDownload();
                    },
                    children: "Windows Installer (.exe)"
                  }
                ),
                " ",
                "•",
                " ",
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    style: { background: "none", border: "none", color: "var(--cursor-ink)", fontWeight: 500, textDecoration: "underline", cursor: "pointer", padding: 0 },
                    onClick: () => {
                      if (onSwitchType) onSwitchType("apk");
                      triggerApkDownload();
                    },
                    children: "Android APK"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-success-smartscreen-tip", children: [
                /* @__PURE__ */ jsx(ShieldCheck, { size: 16, strokeWidth: 1.5, className: "cursor-smartscreen-shield", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("div", { className: "cursor-smartscreen-text", children: isApk ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("strong", { children: "Android Play Protect notice:" }),
                  " If Android displays “Unrecognized app” or blocks installation, tap ",
                  /* @__PURE__ */ jsx("strong", { children: "More details" }),
                  " → ",
                  /* @__PURE__ */ jsx("strong", { children: "Install anyway" }),
                  ". The SonicWave mobile app executes locally with zero in-app ads or cloud uploads."
                ] }) : isMac ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("strong", { children: "macOS Gatekeeper notice:" }),
                  " If macOS displays “Unidentified Developer”, right-click ",
                  /* @__PURE__ */ jsx("code", { children: "start.sh" }),
                  " and select ",
                  /* @__PURE__ */ jsx("strong", { children: "Open" }),
                  ", or run ",
                  /* @__PURE__ */ jsx("code", { children: "chmod +x start.sh" }),
                  " in Terminal."
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("strong", { children: "Windows Defender notice:" }),
                  " If Windows prompts “Windows protected your PC”, click ",
                  /* @__PURE__ */ jsx("strong", { children: "More info" }),
                  " → ",
                  /* @__PURE__ */ jsx("strong", { children: "Run anyway" }),
                  ". SonicWave is open source with zero telemetry."
                ] }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-modal-footer cursor-success-modal-footer", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-success-footer-actions", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: "cursor-button-primary cursor-success-guide-btn",
                    onClick: () => {
                      onClose();
                      if (onNavigate) onNavigate("install", "/install");
                      else window.location.href = "/install";
                    },
                    children: [
                      /* @__PURE__ */ jsx("span", { children: "View Full Installation Guide" }),
                      /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: "cursor-button-secondary",
                    onClick: () => {
                      onClose();
                      if (onNavigate) onNavigate("troubleshooting", "/troubleshooting");
                      else window.location.href = "/troubleshooting";
                    },
                    children: [
                      /* @__PURE__ */ jsx(HelpCircle, { size: 14 }),
                      /* @__PURE__ */ jsx("span", { children: "Troubleshooting & FAQ" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-success-retry-row", children: [
                /* @__PURE__ */ jsxs("span", { className: "cursor-success-retry-text", children: [
                  "Download didn't start?",
                  " ",
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "cursor-success-retry-link",
                      onClick: () => {
                        if (isApk) triggerApkDownload();
                        else if (isMac) triggerMacZipDownload();
                        else if (isExe) triggerExeDownload();
                        else triggerZipDownload();
                      },
                      children: "Click here to retry"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    className: "cursor-button-ghost cursor-success-done-btn",
                    onClick: onClose,
                    children: "Done"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
const TRACK_PRESETS = {
  neon: {
    stepMs: 260,
    filterHz: 1150,
    bassHz: [65.41, 65.41, 77.78, 73.42],
    chordHz: [
      [261.63, 311.13, 392],
      [233.08, 293.66, 349.23],
      [207.65, 261.63, 311.13],
      [233.08, 293.66, 392]
    ],
    wave: "sawtooth"
  },
  lofi: {
    stepMs: 360,
    filterHz: 780,
    bassHz: [73.42, 65.41, 58.27, 65.41],
    chordHz: [
      [220, 261.63, 329.63, 392],
      [196, 246.94, 293.66, 349.23],
      [174.61, 220, 261.63, 329.63],
      [196, 246.94, 293.66, 392]
    ],
    wave: "triangle"
  },
  acoustic: {
    stepMs: 300,
    filterHz: 1350,
    bassHz: [82.41, 73.42, 65.41, 73.42],
    chordHz: [
      [246.94, 329.63, 392],
      [220, 293.66, 369.99],
      [196, 261.63, 329.63],
      [220, 293.66, 392]
    ],
    wave: "sine"
  }
};
function pickPreset(track) {
  const hint = `${(track == null ? void 0 : track.title) || ""} ${(track == null ? void 0 : track.genre) || ""} ${(track == null ? void 0 : track.id) ?? ""}`.toLowerCase();
  if (hint.includes("lofi") || hint.includes("rain") || hint.includes("2")) {
    return TRACK_PRESETS.lofi;
  }
  if (hint.includes("acoustic") || hint.includes("sunset") || hint.includes("3")) {
    return TRACK_PRESETS.acoustic;
  }
  return TRACK_PRESETS.neon;
}
class DemoAudioSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.stepTimer = null;
    this.stepIndex = 0;
    this.activePresetKey = null;
    this.isPlaying = false;
    this.isMuted = false;
  }
  ensureContext() {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.value = 1100;
      this.filter.Q.value = 1.2;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.14;
      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {
      });
    }
    return this.ctx;
  }
  triggerNote(freq, durationSec, type, gainLevel) {
    if (!this.ctx || !this.filter || this.ctx.state === "closed") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(1e-4, now);
    env.gain.exponentialRampToValueAtTime(gainLevel, now + 0.025);
    env.gain.exponentialRampToValueAtTime(1e-4, now + durationSec);
    osc.connect(env);
    env.connect(this.filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.03);
  }
  playStep(preset) {
    if (!this.isPlaying || !this.ctx) return;
    const bar = Math.floor(this.stepIndex / 4) % preset.chordHz.length;
    const beatInBar = this.stepIndex % 4;
    const chord = preset.chordHz[bar];
    if (beatInBar === 0) {
      this.triggerNote(preset.bassHz[bar], 0.42, "triangle", 0.34);
      chord.forEach((hz) => this.triggerNote(hz, 0.55, preset.wave, 0.14));
    } else {
      const arpNote = chord[beatInBar % chord.length];
      this.triggerNote(arpNote, 0.24, preset.wave, 0.11);
      if (beatInBar === 2) {
        this.triggerNote(preset.bassHz[bar] * 2, 0.22, "sine", 0.18);
      }
    }
    this.stepIndex += 1;
  }
  start(track, muted = false) {
    this.isMuted = Boolean(muted);
    const ctx = this.ensureContext();
    if (!ctx) return;
    const preset = pickPreset(track);
    const presetKey = `${(track == null ? void 0 : track.id) ?? (track == null ? void 0 : track.title) ?? "neon"}`;
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.activePresetKey !== presetKey) {
      this.stepIndex = 0;
      this.activePresetKey = presetKey;
    }
    this.isPlaying = true;
    this.filter.frequency.setTargetAtTime(preset.filterHz, ctx.currentTime, 0.05);
    this.setMuted(this.isMuted);
    this.playStep(preset);
    this.stepTimer = setInterval(() => this.playStep(preset), preset.stepMs);
  }
  setMuted(muted) {
    this.isMuted = Boolean(muted);
    if (!this.ctx || !this.masterGain || this.ctx.state === "closed") return;
    const target = this.isMuted || !this.isPlaying ? 0 : 0.14;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
  }
  stop() {
    this.isPlaying = false;
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.ctx && this.masterGain && this.ctx.state !== "closed") {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    }
  }
  dispose() {
    this.stop();
    if (this.ctx && this.ctx.state !== "closed") {
      this.ctx.close().catch(() => {
      });
    }
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
  }
}
const demoAudioSynth = new DemoAudioSynth();
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, Draggable);
}
const DEMO_TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "Synthwave Odyssey",
    format: "MP3",
    quality: "320 kbps",
    duration: 184,
    waveform: [40, 65, 85, 55, 95, 75, 100, 80, 60, 90, 70, 85, 50, 95, 80, 60, 75, 90, 65, 80, 55, 70, 85, 60]
  },
  {
    id: 2,
    title: "Midnight Rain Lofi",
    artist: "ChillHop Sessions",
    format: "FLAC",
    quality: "Lossless 24-bit",
    duration: 142,
    waveform: [30, 45, 60, 40, 70, 55, 65, 80, 50, 75, 60, 70, 45, 60, 55, 40, 65, 50, 45, 55, 40, 50, 60, 35]
  },
  {
    id: 3,
    title: "Acoustic Sunset",
    artist: "Live Studio Session",
    format: "MP4",
    quality: "1080p HD",
    duration: 215,
    waveform: [50, 70, 90, 60, 85, 95, 80, 100, 75, 90, 85, 95, 70, 85, 90, 65, 80, 95, 70, 85, 60, 75, 90, 55]
  }
];
const PLATFORMS = [
  { name: "YouTube", type: "Video & Audio", badge: "1080p / 320k" },
  { name: "Instagram", type: "Reels, Posts & Stories", badge: "High-Speed MP4" },
  { name: "TikTok", type: "Videos & Audio Stems", badge: "Original Audio" },
  { name: "Twitter / X", type: "Clips & Audio Spaces", badge: "Direct Stream" },
  { name: "SoundCloud", type: "Original Tracks & Sets", badge: "Lossless / MP3" },
  { name: "Reddit", type: "Video with Audio Multiplex", badge: "Merged Audio" },
  { name: "Facebook", type: "Reels & Public Videos", badge: "HD Video" },
  { name: "Twitch", type: "Clips & Highlights", badge: "1080p 60fps" },
  { name: "Vimeo", type: "High-Definition Showcase", badge: "Original Bitrate" },
  { name: "Bandcamp", type: "Independent Audio", badge: "Audiophile FLAC" },
  { name: "Bilibili", type: "Media & Playlists", badge: "Full HD" },
  { name: "Mixcloud", type: "DJ Sets & Podcasts", badge: "320 kbps Stream" }
];
const FAQS = [
  {
    q: "Why choose local software over web-based online converters?",
    a: "Cloud converter websites throttle download speeds to a single thread, introduce security risks via popup redirects, and frequently compress audio down to 128 kbps. SonicWave executes locally on your PC or Mac with a 16-stream parallel turbo engine, local FFmpeg & yt-dlp extraction, zero popups in the desktop client, and authentic 320 kbps MP3 and 1080p MP4 output."
  },
  {
    q: "Do I need to install Python, FFmpeg, or modify system environment variables?",
    a: "No. SonicWave is self-bootstrapping. When you launch start.bat on Windows or start.sh on macOS, the software automatically downloads and verifies the official yt-dlp and FFmpeg binaries into its local server directory. No manual configuration is required."
  },
  {
    q: "Does SonicWave support macOS (Apple Silicon & Intel)?",
    a: "Yes. SonicWave fully supports macOS across both Apple Silicon (M1/M2/M3/M4) and Intel x64 architectures. Download the macOS ZIP package, run start.sh in Terminal, and enjoy authentic 320 kbps MP3 and 1080p MP4 conversions with the exact same high-speed 16-stream parallel turbo engine."
  },
  {
    q: "Can I use SonicWave on my Android phone?",
    a: "Yes. SonicWave is available as a standalone Android APK (Android 8.0+). It embeds Python 3.11, yt-dlp, FFmpeg, and aria2c inside the app, running extraction on your device without a PC or server. Tap Share inside YouTube, Instagram, or TikTok and pick SonicWave to convert directly."
  },
  {
    q: "Which audio and video formats are supported?",
    a: "SonicWave supports MP3 (at 320k, 256k, 192k, and 128k CBR/VBR), AAC (M4A), uncompressed WAV, and FLAC for audio. For video, it supports MP4 in 1080p Full HD, 720p HD, and 480p SD with automatically multiplexed stereo audio."
  },
  {
    q: "Is SonicWave open-source and free of telemetry?",
    a: "Yes. SonicWave is completely free and open-source. There are no subscriptions, no locked tiers, and zero user telemetry or URL tracking. All conversions happen entirely on your machine."
  },
  {
    q: "Does SonicWave inject album artwork and ID3 metadata tags?",
    a: "Yes. Converted audio tracks automatically have ID3 tags embedded with the video title, uploader name, and high-resolution thumbnail artwork so your files display cleanly in Windows Media Player, Apple Music, iTunes, Groove, Spotify, and mobile players."
  },
  {
    q: "How are extraction rules updated when upstream video platforms change?",
    a: 'SonicWave includes a 1-click binary updater. Press Ctrl+K in the app and select "Update Engine (yt-dlp)" to pull the latest extraction definitions directly from the official upstream repository in seconds.'
  }
];
const FOOTER_COLUMNS = [
  {
    title: "Guides & Docs",
    links: [
      { label: "Engineering Guides", href: "/guides" },
      { label: "Spot Fake 320k MP3s", href: "/guides/mp3-320kbps-vs-128kbps-spectral-analysis" },
      { label: "Codec Comparison", href: "/guides/opus-aac-flac-wav-codec-comparison" },
      { label: "Changelog", href: "/changelog" }
    ]
  },
  {
    title: "Product & Docs",
    links: [
      { label: "Installation guide", href: "/install" },
      { label: "Supported platforms", href: "/supported-platforms" },
      { label: "Troubleshooting & FAQ", href: "/troubleshooting" },
      { label: "Features", href: "#features" },
      { label: "Speed comparison", href: "#comparison" },
      { label: "Specifications", href: "#specs" }
    ]
  },
  {
    title: "Company & legal",
    links: [
      { label: "About us", href: "/about" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
      { label: "Copyright & abuse", href: "/copyright-acceptable-use" },
      { label: "Contact & support", href: "/contact" }
    ]
  },
  {
    title: "Download",
    links: [
      { label: "All downloads", href: "/download" },
      { label: "Android (.apk)", href: "/SonicWave.apk" },
      { label: "Windows (.exe)", href: "/SonicWave-Custom-Installer.exe" },
      { label: "Windows (.zip)", href: "/SonicWave-v1.0.0-Windows.zip" },
      { label: "macOS (.zip)", href: "/SonicWave-v1.0.0-macOS.zip" },
      { label: "Fair use", href: "/copyright-acceptable-use" }
    ]
  }
];
function LandingPage({
  onNavigate,
  onReplayIntro
}) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState("exe");
  const [userPlatform, setUserPlatform] = useState(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return "win";
    const ua = navigator.userAgent || navigator.platform || "";
    if (/Android/i.test(ua)) return "android";
    return /Mac|iPhone|iPad/i.test(ua) ? "mac" : "win";
  });
  const [setupTab, setSetupTab] = useState(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return "win";
    const ua = navigator.userAgent || navigator.platform || "";
    if (/Android/i.test(ua)) return "android";
    return /Mac|iPhone|iPad/i.test(ua) ? "mac" : "win";
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDemoTrack, setSelectedDemoTrack] = useState(DEMO_TRACKS[0]);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoProgress, setDemoProgress] = useState(32);
  const [isMuted, setIsMuted] = useState(false);
  const [showcaseMode, setShowcaseMode] = useState("audio");
  const [selectedCarouselSlide, setSelectedCarouselSlide] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const progressTimerRef = useRef(null);
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const wrapRef = useRef(null);
  const knobRef = useRef(null);
  const trackRef = useRef(null);
  useEffect(() => {
    if (isPlayingDemo) {
      progressTimerRef.current = setInterval(() => {
        setDemoProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 500);
    } else {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      demoAudioSynth.stop();
    }
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [isPlayingDemo]);
  useEffect(() => {
    demoAudioSynth.setMuted(isMuted);
  }, [isMuted]);
  useEffect(() => () => demoAudioSynth.dispose(), []);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [ctaElevated, setCtaElevated] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);
      setCtaElevated(scrollY > 450);
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - winHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, scrollY / docHeight * 100)) : 0;
      setScrollProgress(progress);
      if (scrollY < 300 || docHeight > 0 && scrollY > docHeight - 240) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    const sectionIds = ["platforms", "how-it-works", "features", "comparison", "specs", "faq"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visibleEntries[0].target.id);
        } else if (window.scrollY < 300) {
          setActiveSection("");
        }
      },
      {
        rootMargin: "-20% 0px -50% 0px",
        threshold: [0, 0.2, 0.5, 0.8]
      }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);
  useGSAP(() => {
    gsap.fromTo(
      [".sw-hero-copy > *", wrapRef.current],
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "opacity,transform"
      }
    );
    if (knobRef.current && trackRef.current) {
      Draggable.create(knobRef.current, {
        type: "x",
        bounds: trackRef.current,
        onDrag: function() {
          const width = trackRef.current.offsetWidth;
          const pct = Math.max(0, Math.min(100, this.x / width * 100));
          setDemoProgress(pct);
        }
      });
    }
  }, { scope: containerRef });
  useEffect(() => {
    if (!isPlayingDemo) {
      gsap.killTweensOf(".cursor-waveform-col");
      gsap.set(".cursor-waveform-col", { scaleY: 1 });
    }
  }, [isPlayingDemo]);
  const handleSmoothScroll = (e, targetHref) => {
    if (!targetHref || !targetHref.startsWith("#")) return;
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (targetHref === "#hero" || targetHref === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetEl = document.querySelector(targetHref);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const handleTogglePlayDemo = () => {
    const next = !isPlayingDemo;
    if (next) {
      demoAudioSynth.start(selectedDemoTrack, isMuted);
    } else {
      demoAudioSynth.stop();
    }
    setIsPlayingDemo(next);
  };
  const handleSelectTrack = (track) => {
    demoAudioSynth.start(track, isMuted);
    setSelectedDemoTrack(track);
    setDemoProgress(0);
    setIsPlayingDemo(true);
  };
  const formatSeconds = (sec) => {
    const mins = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${mins}:${s < 10 ? "0" : ""}${s}`;
  };
  const handleDownloadZip = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("zip");
    triggerZipDownload();
    setIsDownloadSuccessOpen(true);
  };
  const handleDownloadExe = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("exe");
    triggerExeDownload();
    setIsDownloadSuccessOpen(true);
  };
  const handleDownloadMac = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("mac");
    triggerMacZipDownload();
    setIsDownloadSuccessOpen(true);
  };
  const handleDownloadApk = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("apk");
    triggerApkDownload();
    setIsDownloadSuccessOpen(true);
  };
  const handleDownloadClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (onNavigate) {
      onNavigate("download", "/download");
    } else {
      window.location.href = "/download";
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "cursor-canvas-root", "data-theme": "dark", ref: containerRef, children: [
    /* @__PURE__ */ jsx("a", { href: "#main-content", className: "cursor-skip-link", onClick: (e) => handleSmoothScroll(e, "#main-content"), children: "Skip to main content" }),
    /* @__PURE__ */ jsxs("header", { className: `cursor-top-nav ${isScrolled ? "is-scrolled" : ""}`, role: "banner", children: [
      /* @__PURE__ */ jsx("div", { className: "cursor-nav-progress-bar", style: { width: `${scrollProgress}%` }, "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs("div", { className: "cursor-nav-container", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/",
            className: "cursor-nav-brand",
            onClick: (e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
            title: "SonicWave - Back to Top",
            children: [
              /* @__PURE__ */ jsx(BrandLogo, { size: 24 }),
              /* @__PURE__ */ jsx("span", { className: "cursor-brand-title", children: "SonicWave" }),
              /* @__PURE__ */ jsx("span", { className: "cursor-nav-version-badge", children: "v1.0.0" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("nav", { className: "cursor-nav-links", "aria-label": "Main Navigation", children: [
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#features",
              className: `cursor-nav-link ${activeSection === "features" ? "is-active" : ""}`,
              onClick: (e) => {
                setActiveSection("features");
                handleSmoothScroll(e, "#features");
              },
              children: "Features"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/guides",
              className: "cursor-nav-link",
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guides", "/guides");
                }
              },
              children: "Guides"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/install",
              className: "cursor-nav-link",
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("install", "/install");
                }
              },
              children: "Docs"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/about",
              className: "cursor-nav-link",
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("about", "/about");
                }
              },
              children: "About"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/contact",
              className: "cursor-nav-link",
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("contact", "/contact");
                }
              },
              children: "Contact"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-nav-actions", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: `cursor-button-primary cursor-nav-download-btn ${ctaElevated ? "is-elevated" : ""}`,
              onClick: handleDownloadClick,
              id: "nav-download-btn",
              "aria-label": "Download SonicWave",
              children: [
                /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { className: "cursor-nav-download-text", children: "Download" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "cursor-nav-mobile-toggle",
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              "aria-expanded": isMobileMenuOpen,
              "aria-label": isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu",
              children: isMobileMenuOpen ? /* @__PURE__ */ jsx(X, { size: 16, strokeWidth: 1.5 }) : /* @__PURE__ */ jsx(Menu, { size: 16, strokeWidth: 1.5 })
            }
          )
        ] })
      ] }),
      isMobileMenuOpen && /* @__PURE__ */ jsxs("div", { className: "cursor-mobile-menu-drawer", role: "dialog", "aria-label": "Mobile Navigation", children: [
        /* @__PURE__ */ jsxs("nav", { className: "cursor-mobile-nav-links", "aria-label": "Mobile Navigation Links", children: [
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#features",
              className: `cursor-mobile-nav-link ${activeSection === "features" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("features");
                handleSmoothScroll(e, "#features");
              },
              children: "Features"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#how-it-works",
              className: `cursor-mobile-nav-link ${activeSection === "how-it-works" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("how-it-works");
                handleSmoothScroll(e, "#how-it-works");
              },
              children: "How it works"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#platforms",
              className: `cursor-mobile-nav-link ${activeSection === "platforms" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("platforms");
                handleSmoothScroll(e, "#platforms");
              },
              children: "Platforms"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#comparison",
              className: `cursor-mobile-nav-link ${activeSection === "comparison" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("comparison");
                handleSmoothScroll(e, "#comparison");
              },
              children: "Comparison"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#specs",
              className: `cursor-mobile-nav-link ${activeSection === "specs" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("specs");
                handleSmoothScroll(e, "#specs");
              },
              children: "Specs"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#faq",
              className: `cursor-mobile-nav-link ${activeSection === "faq" ? "is-active" : ""}`,
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                setActiveSection("faq");
                handleSmoothScroll(e, "#faq");
              },
              children: "FAQ"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/guides",
              className: "cursor-mobile-nav-link",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guides", "/guides");
                }
              },
              children: "Engineering Guides"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/install",
              className: "cursor-mobile-nav-link",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("install", "/install");
                }
              },
              children: "Docs & Guide"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/about",
              className: "cursor-mobile-nav-link",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("about", "/about");
                }
              },
              children: "About Us"
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/contact",
              className: "cursor-mobile-nav-link",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("contact", "/contact");
                }
              },
              children: "Contact & Support"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-mobile-menu-actions", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-primary cursor-mobile-download-btn cursor-btn-download-now",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                handleDownloadClick(e);
              },
              "aria-label": "Download SonicWave",
              children: [
                /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Download SonicWave" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary cursor-mobile-download-btn",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                handleDownloadExe(e);
              },
              children: [
                /* @__PURE__ */ jsx(WindowsIcon, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Windows Native (.exe)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary cursor-mobile-download-btn",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                handleDownloadZip(e);
              },
              children: [
                /* @__PURE__ */ jsx(FolderArchive, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Web Portable (.zip)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary cursor-mobile-download-btn",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                handleDownloadApk(e);
              },
              children: [
                /* @__PURE__ */ jsx(AndroidIcon, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Android Standalone (.apk)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary cursor-mobile-download-btn",
              onClick: (e) => {
                setIsMobileMenuOpen(false);
                handleDownloadMac(e);
              },
              children: [
                /* @__PURE__ */ jsx(AppleIcon, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "macOS Package (.zip)" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("main", { id: "main-content", tabIndex: -1, "aria-label": "SonicWave Product Overview", children: [
      /* @__PURE__ */ jsxs("section", { className: "cursor-hero-section", id: "hero", children: [
        /* @__PURE__ */ jsx("div", { className: "cursor-hero-container", children: /* @__PURE__ */ jsxs("div", { className: "sw-hero-split", children: [
          /* @__PURE__ */ jsxs("div", { className: "sw-hero-copy", children: [
            /* @__PURE__ */ jsx("h1", { className: "cursor-display-xl", children: "Local media studio & audio engineering guides" }),
            /* @__PURE__ */ jsxs("p", { className: "cursor-body-lg", children: [
              "Download high-fidelity audio & video, inspect spectra, trim and normalize tracks offline, or explore FFmpeg codec guides on ",
              userPlatform === "android" ? "Android, Windows, and macOS" : userPlatform === "mac" ? "macOS, Windows, and Android" : "Windows, macOS, and Android",
              "."
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-hero-cta-row", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  className: "cursor-button-primary cursor-btn-lg cursor-btn-download-now",
                  onClick: handleDownloadClick,
                  id: "hero-download-btn",
                  "aria-label": "Download SonicWave",
                  children: [
                    /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                    /* @__PURE__ */ jsx("span", { children: "Download App" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: "/guides",
                  className: "cursor-button-secondary cursor-btn-lg",
                  onClick: (e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate("guides", "/guides");
                    }
                  },
                  children: [
                    /* @__PURE__ */ jsx(Music2, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                    /* @__PURE__ */ jsx("span", { children: "Engineering Guides" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-hero-sub-formats", children: [
              /* @__PURE__ */ jsxs("span", { className: "cursor-hero-format-detected", children: [
                /* @__PURE__ */ jsx("span", { className: "cursor-status-dot", "aria-hidden": "true" }),
                userPlatform === "android" ? "Detected Android" : userPlatform === "mac" ? "Detected macOS" : "Detected Windows"
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "·" }),
              /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadExe, children: [
                /* @__PURE__ */ jsx(WindowsIcon, { size: 14 }),
                " Windows (.exe)"
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "·" }),
              /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadZip, children: [
                /* @__PURE__ */ jsx(FolderArchive, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
                " Portable (.zip)"
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "·" }),
              /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadApk, children: [
                /* @__PURE__ */ jsx(AndroidIcon, { size: 14 }),
                " Android (.apk)"
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "·" }),
              /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadMac, children: [
                /* @__PURE__ */ jsx(AppleIcon, { size: 14 }),
                " macOS (.zip)"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "sw-hero-visual", "aria-hidden": "true", children: /* @__PURE__ */ jsx(AudioGlyphField, { isPlaying: isPlayingDemo }) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "cursor-product-panel-wrap", ref: wrapRef, children: /* @__PURE__ */ jsxs("div", { className: "cursor-product-screenshot-card", ref: cardRef, "aria-label": "SonicWave Desktop Software Preview", children: [
          /* @__PURE__ */ jsxs("div", { className: "cursor-window-bar", children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-window-left", children: [
              /* @__PURE__ */ jsx("span", { className: "cursor-status-dot-sm", "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { className: "cursor-window-title", children: "SonicWave Studio · 16-stream local engine" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "cursor-window-right", children: /* @__PURE__ */ jsx("span", { className: "cursor-mono-status", children: /* @__PURE__ */ jsxs("span", { children: [
              "Port 3001 · ",
              selectedDemoTrack.quality,
              " · 44.1 kHz"
            ] }) }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-window-content", "data-showcase-mode": showcaseMode, children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-preview-top-strip", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-preview-status", children: [
                /* @__PURE__ */ jsx("span", { className: "cursor-accent-indicator", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: showcaseMode === "carousel" ? "4-item gallery extraction" : showcaseMode === "android" ? "Android Share Sheet pipeline" : "Audio extraction & analyzer" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-showcase-controls", children: [
                /* @__PURE__ */ jsxs("div", { className: "cursor-showcase-tabs", role: "tablist", "aria-label": "SonicWave showcase modes", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": showcaseMode === "audio",
                      className: `cursor-showcase-tab ${showcaseMode === "audio" ? "active" : ""}`,
                      onClick: () => setShowcaseMode("audio"),
                      children: "Studio audio"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": showcaseMode === "carousel",
                      className: `cursor-showcase-tab ${showcaseMode === "carousel" ? "active" : ""}`,
                      onClick: () => setShowcaseMode("carousel"),
                      children: "Carousel & photos"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": showcaseMode === "android",
                      className: `cursor-showcase-tab ${showcaseMode === "android" ? "active" : ""}`,
                      onClick: () => setShowcaseMode("android"),
                      children: "Android app"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "cursor-preview-tags", children: showcaseMode === "carousel" ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "Original JPG/PNG" }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag", children: "Batch ZIP" })
                ] }) : showcaseMode === "android" ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "ARM64 APK" }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag", children: PACKAGE_SPECS.androidApk.sizeLabel })
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "320 kbps MP3" }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag", children: "FLAC 24-bit" })
                ] }) })
              ] })
            ] }),
            showcaseMode === "carousel" && /* @__PURE__ */ jsx("div", { className: "cursor-showcase-panel", role: "tabpanel", "aria-label": "Carousel and photo extraction preview", children: /* @__PURE__ */ jsxs("div", { className: "cursor-carousel-grid", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-carousel-sidebar", children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-micro-label", children: "Detected gallery items (4 slides)" }),
                [
                  { idx: 0, label: "Slide 01 • Studio Session.jpg", res: "1080 × 1350 • 1.8 MB" },
                  { idx: 1, label: "Slide 02 • Gear Chain.jpg", res: "1080 × 1350 • 2.1 MB" },
                  { idx: 2, label: "Slide 03 • Mastering Rack.png", res: "1440 × 1440 • 3.4 MB" },
                  { idx: 3, label: "Slide 04 • Reel Clip.mp4", res: "1080 × 1920 • 60 FPS" }
                ].map((slide) => /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: `cursor-track-row ${selectedCarouselSlide === slide.idx ? "active" : ""}`,
                    onClick: () => setSelectedCarouselSlide(slide.idx),
                    children: [
                      /* @__PURE__ */ jsx("div", { className: "cursor-track-icon", children: /* @__PURE__ */ jsxs("span", { style: { fontSize: 12, fontFamily: "var(--cursor-font-mono)" }, children: [
                        "0",
                        slide.idx + 1
                      ] }) }),
                      /* @__PURE__ */ jsxs("div", { className: "cursor-track-details", children: [
                        /* @__PURE__ */ jsx("span", { className: "cursor-track-title", children: slide.label }),
                        /* @__PURE__ */ jsx("span", { className: "cursor-track-artist", children: slide.res })
                      ] })
                    ]
                  },
                  slide.idx
                ))
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-visualizer-surface", children: [
                /* @__PURE__ */ jsxs("div", { className: "cursor-vis-head", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "cursor-vis-title", children: [
                      "Instagram Carousel · Slide 01",
                      "Instagram Carousel · Slide 02",
                      "Reddit / X High-Res Photo · Slide 03",
                      "Instagram Reel HD Clip · Slide 04"
                    ][selectedCarouselSlide] }),
                    /* @__PURE__ */ jsx("div", { className: "cursor-vis-sub", children: "Zero watermark · EXIF preserved · Individual save or gallery ZIP archive" })
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-vis-badge", children: "Batch ZIP ready" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "cursor-carousel-stage", children: [0, 1, 2, 3].map((idx) => /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCarouselSlide(idx),
                    className: `cursor-carousel-card ${selectedCarouselSlide === idx ? "active" : ""}`,
                    children: [
                      /* @__PURE__ */ jsxs("span", { className: "cursor-carousel-card-num", children: [
                        "0",
                        idx + 1
                      ] }),
                      /* @__PURE__ */ jsx("span", { className: "cursor-carousel-card-kind", children: idx === 3 ? "1080p MP4" : "Original photo" })
                    ]
                  },
                  idx
                )) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-controls-row", children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-mono-time", children: "instagram.com/p/C9xSonicWave · 4 items" }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "Save all (.zip)" })
                ] })
              ] })
            ] }) }),
            showcaseMode === "android" && /* @__PURE__ */ jsx("div", { className: "cursor-showcase-panel", role: "tabpanel", "aria-label": "Android Share Sheet extraction preview", children: /* @__PURE__ */ jsxs("div", { className: "cursor-android-grid", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-visualizer-surface", children: [
                /* @__PURE__ */ jsxs("div", { className: "cursor-vis-head", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "cursor-vis-title", children: "On-device Android Share Sheet pipeline" }),
                    /* @__PURE__ */ jsx("div", { className: "cursor-vis-sub", children: "Tap Share in YouTube, Instagram, X, or TikTok → pick SonicWave → saved to Downloads" })
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: "cursor-vis-badge", children: "Android 8.0–15" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-android-steps", children: [
                  /* @__PURE__ */ jsxs("div", { className: "cursor-android-step", children: [
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "Step 1" }),
                    /* @__PURE__ */ jsx("span", { children: "Share any link directly to SonicWave from native social apps" })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "cursor-android-step", children: [
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "Step 2" }),
                    /* @__PURE__ */ jsx("span", { children: "Embedded FFmpeg + yt-dlp extracts 320k MP3, M4A, or 1080p MP4 locally" })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "cursor-android-step", children: [
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "Step 3" }),
                    /* @__PURE__ */ jsx("span", { children: "Plays offline with built-in background audio & media notification controls" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-visualizer-surface cursor-mobile-sheet-mock", children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-micro-label", children: "Android share intent" }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-mobile-sheet-card", children: [
                  /* @__PURE__ */ jsx("div", { className: "cursor-track-title", children: "SonicWave Converter" }),
                  /* @__PURE__ */ jsx("div", { className: "cursor-track-artist", children: "URL detected • Ready to extract" }),
                  /* @__PURE__ */ jsxs("div", { className: "cursor-mobile-format-pills", children: [
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag active", children: "MP3 320k" }),
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag", children: "MP4 1080p" }),
                    /* @__PURE__ */ jsx("span", { className: "cursor-spec-tag", children: "Photos ZIP" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: "/SonicWave.apk",
                    download: "SonicWave.apk",
                    className: "cursor-button-primary",
                    style: { justifyContent: "center", marginTop: "auto" },
                    children: [
                      /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
                      /* @__PURE__ */ jsxs("span", { children: [
                        "Download APK (",
                        PACKAGE_SPECS.androidApk.sizeLabel,
                        ")"
                      ] })
                    ]
                  }
                )
              ] })
            ] }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-demo-grid", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-demo-tracks", children: [
                /* @__PURE__ */ jsx("span", { className: "cursor-micro-label", children: "Sample presets" }),
                DEMO_TRACKS.map((t) => /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    className: `cursor-track-row ${selectedDemoTrack.id === t.id ? "active" : ""}`,
                    onClick: () => handleSelectTrack(t),
                    "aria-pressed": selectedDemoTrack.id === t.id,
                    "aria-label": `Audition sample preset: ${t.title} by ${t.artist} (${t.quality})`,
                    children: [
                      /* @__PURE__ */ jsx("div", { className: "cursor-track-icon", children: t.format === "MP4" ? /* @__PURE__ */ jsx(Video, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }) : /* @__PURE__ */ jsx(Music2, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                      /* @__PURE__ */ jsxs("div", { className: "cursor-track-details", children: [
                        /* @__PURE__ */ jsx("span", { className: "cursor-track-title", children: t.title }),
                        /* @__PURE__ */ jsxs("span", { className: "cursor-track-artist", children: [
                          t.artist,
                          " • ",
                          t.quality
                        ] })
                      ] }),
                      selectedDemoTrack.id === t.id && isPlayingDemo && /* @__PURE__ */ jsxs("div", { className: "cursor-mini-eq", "aria-hidden": "true", children: [
                        /* @__PURE__ */ jsx("span", { className: "eq-bar b1" }),
                        /* @__PURE__ */ jsx("span", { className: "eq-bar b2" }),
                        /* @__PURE__ */ jsx("span", { className: "eq-bar b3" })
                      ] })
                    ]
                  },
                  t.id
                ))
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "cursor-visualizer-surface", children: [
                /* @__PURE__ */ jsxs("div", { className: "cursor-vis-head", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("p", { className: "cursor-vis-title", children: selectedDemoTrack.title }),
                    /* @__PURE__ */ jsxs("p", { className: "cursor-vis-sub", children: [
                      selectedDemoTrack.artist,
                      " • Embedded ID3 Tags"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "cursor-vis-badge", children: [
                    selectedDemoTrack.format,
                    " • ",
                    selectedDemoTrack.quality
                  ] })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "cursor-waveform-spectrum", "aria-hidden": "true", children: selectedDemoTrack.waveform.map((val, idx) => {
                  const isActive = idx / selectedDemoTrack.waveform.length * 100 <= demoProgress;
                  const animatedHeight = isPlayingDemo ? Math.min(100, Math.max(15, val + Math.sin(idx + demoProgress * 0.5) * 18)) : val * 0.5;
                  return /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `cursor-waveform-col ${isActive ? "active" : ""}`,
                      style: {
                        height: `${animatedHeight}%`,
                        transition: "height 160ms var(--cursor-ease)"
                      },
                      "aria-hidden": "true"
                    },
                    idx
                  );
                }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-scrubber-row", children: [
                  /* @__PURE__ */ jsx("span", { className: "cursor-mono-time", children: formatSeconds(Math.floor(demoProgress / 100 * selectedDemoTrack.duration)) }),
                  /* @__PURE__ */ jsxs(
                    "div",
                    {
                      className: "cursor-track-bar",
                      ref: trackRef,
                      role: "slider",
                      tabIndex: 0,
                      "aria-label": "Demo audio scrubber",
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": Math.round(demoProgress),
                      "aria-valuetext": `${formatSeconds(Math.floor(demoProgress / 100 * selectedDemoTrack.duration))} of ${formatSeconds(selectedDemoTrack.duration)}`,
                      onKeyDown: (e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                          e.preventDefault();
                          setDemoProgress((p) => Math.min(100, p + 5));
                        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                          e.preventDefault();
                          setDemoProgress((p) => Math.max(0, p - 5));
                        } else if (e.key === "Home") {
                          e.preventDefault();
                          setDemoProgress(0);
                        } else if (e.key === "End") {
                          e.preventDefault();
                          setDemoProgress(100);
                        }
                      },
                      onClick: (e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickX = e.clientX - rect.left;
                        const pct = Math.max(0, Math.min(100, clickX / rect.width * 100));
                        setDemoProgress(pct);
                      },
                      children: [
                        /* @__PURE__ */ jsx("div", { className: "cursor-track-bar-fill", style: { width: `${demoProgress}%` } }),
                        /* @__PURE__ */ jsx("div", { className: "cursor-track-knob", ref: knobRef, style: { left: `${demoProgress}%` } })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { className: "cursor-mono-time", children: formatSeconds(selectedDemoTrack.duration) })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-controls-row", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "cursor-play-btn",
                      onClick: handleTogglePlayDemo,
                      "aria-label": isPlayingDemo ? "Pause Demo Audio" : "Play Demo Audio",
                      children: isPlayingDemo ? /* @__PURE__ */ jsx(Pause, { size: 16, fill: "currentColor" }) : /* @__PURE__ */ jsx(Play, { size: 16, fill: "currentColor", style: { marginLeft: "1px" } })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "cursor-button-secondary cursor-btn-sm cursor-vis-cta-bridge",
                      onClick: handleDownloadClick,
                      "aria-label": "Download SonicWave to convert your own media files",
                      children: /* @__PURE__ */ jsx("span", { children: "Convert your own media →" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "cursor-icon-btn",
                      onClick: () => setIsMuted(!isMuted),
                      title: isMuted ? "Unmute" : "Mute",
                      "aria-label": isMuted ? "Unmute demo audio" : "Mute demo audio",
                      children: isMuted ? /* @__PURE__ */ jsx(VolumeX, { size: 16 }) : /* @__PURE__ */ jsx(Volume2, { size: 16 })
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section", id: "platforms", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Supported platforms" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "One binary, every media platform" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Continuous upstream extractor updates supporting 1,000+ media sites with automatic audio extraction and video demuxing." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "cursor-platforms-grid", children: PLATFORMS.map((p, idx) => /* @__PURE__ */ jsxs("div", { className: "cursor-platform-tile", children: [
          /* @__PURE__ */ jsxs("div", { className: "cursor-platform-top", children: [
            /* @__PURE__ */ jsx("span", { className: "cursor-platform-name", children: p.name }),
            /* @__PURE__ */ jsx("span", { className: "cursor-platform-tag", children: p.badge })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "cursor-platform-desc", children: p.type })
        ] }, idx)) }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-callout-panel", children: [
          /* @__PURE__ */ jsx(Zap, { size: 16, strokeWidth: 1.5, className: "cursor-accent-icon", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { children: "Supports YouTube Shorts, 4K, Playlists, Instagram Reels, TikTok Sounds, Twitter/X Clips, Facebook, SoundCloud Sets, Vimeo, and Reddit video track fusion with zero cloud proxies." })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section cursor-section-alt", id: "how-it-works", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header cursor-install-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Installation" }),
          /* @__PURE__ */ jsxs("h2", { className: "cursor-display-lg", children: [
            "Up and running in ",
            /* @__PURE__ */ jsx("span", { className: "cursor-accent-counter", children: "30" }),
            " seconds"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "No manual Python installations. No environment variable configuration. Download, extract, and convert." }),
          /* @__PURE__ */ jsx("div", { className: "cursor-setup-tabs", children: [
            { id: "win", label: "Windows (start.bat)", Icon: WindowsIcon },
            { id: "mac", label: "macOS (start.sh)", Icon: AppleIcon },
            { id: "android", label: "Android (.apk)", Icon: AndroidIcon }
          ].map(({ id, label, Icon }) => {
            const active = setupTab === id;
            return /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSetupTab(id),
                className: `cursor-setup-tab ${active ? "active" : ""}`,
                children: [
                  /* @__PURE__ */ jsx(Icon, { size: 14 }),
                  /* @__PURE__ */ jsx("span", { children: label })
                ]
              },
              id
            );
          }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "cursor-steps-wrapper", children: /* @__PURE__ */ jsxs("div", { className: "cursor-steps-grid", children: [
          /* @__PURE__ */ jsxs("div", { className: "cursor-step-card", "data-step": "1", children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-step-header", children: [
              /* @__PURE__ */ jsx("div", { className: "cursor-step-index", children: "01" }),
              /* @__PURE__ */ jsx("div", { className: "cursor-step-icon-badge", children: /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, className: "step-icon-download", "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: setupTab === "android" ? "Download APK" : "Download & extract" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: setupTab === "android" ? "Download SonicWave.apk directly to your Android device and tap Install (enable unknown sources if prompted)." : setupTab === "mac" ? "Download the SonicWave macOS ZIP package and extract it to your Applications or home folder." : "Download the SonicWave Windows ZIP package or Custom Installer and extract it to any folder." }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-mono-snippet", title: setupTab === "android" ? "Android APK installer" : setupTab === "mac" ? "macOS portable zip archive" : "Windows portable zip archive", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-snippet-left", children: [
                /* @__PURE__ */ jsx(FolderArchive, { size: 14, strokeWidth: 1.5, className: "cursor-snippet-icon", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("code", { children: setupTab === "android" ? "SonicWave.apk" : setupTab === "mac" ? "SonicWave-v1.0.0-macOS.zip" : "SonicWave-v1.0.0-Windows.zip" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-snippet-tag", children: setupTab === "android" ? PACKAGE_SPECS.androidApk.sizeLabel : setupTab === "mac" ? PACKAGE_SPECS.macZip.sizeLabel : PACKAGE_SPECS.windowsZip.sizeLabel })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-step-card", "data-step": "2", children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-step-header", children: [
              /* @__PURE__ */ jsx("div", { className: "cursor-step-index", children: "02" }),
              /* @__PURE__ */ jsx("div", { className: "cursor-step-icon-badge", children: /* @__PURE__ */ jsx(Terminal, { size: 16, strokeWidth: 1.5, className: "step-icon-terminal", "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: setupTab === "android" ? "Share or paste link" : setupTab === "mac" ? "Run start.sh" : "Launch start.bat" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: setupTab === "android" ? /* @__PURE__ */ jsxs(Fragment, { children: [
              "Tap ",
              /* @__PURE__ */ jsx("strong", { children: "Share" }),
              " inside YouTube, Instagram, or TikTok and pick ",
              /* @__PURE__ */ jsx("strong", { children: "SonicWave" }),
              ", or paste any link in the app."
            ] }) : setupTab === "mac" ? /* @__PURE__ */ jsxs(Fragment, { children: [
              "Open Terminal in the extracted folder and run ",
              /* @__PURE__ */ jsx("strong", { children: "./start.sh" }),
              " to verify yt-dlp & FFmpeg and open the app."
            ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              "Double-click ",
              /* @__PURE__ */ jsx("strong", { children: "start.bat" }),
              ". The launcher boots the local server, fetches yt-dlp & FFmpeg, and opens the studio."
            ] }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-mono-snippet", title: setupTab === "android" ? "System Share Sheet" : "Self-bootstrapping script", children: [
              /* @__PURE__ */ jsxs("div", { className: "cursor-snippet-left", children: [
                /* @__PURE__ */ jsx(Terminal, { size: 14, strokeWidth: 1.5, className: "cursor-snippet-icon", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("code", { children: setupTab === "android" ? "ACTION_SEND · Share sheet" : setupTab === "mac" ? "./start.sh" : ".\\start.bat" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "cursor-snippet-tag status-live", children: "Auto-setup" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-step-card", "data-step": "3", children: [
            /* @__PURE__ */ jsxs("div", { className: "cursor-step-header", children: [
              /* @__PURE__ */ jsx("div", { className: "cursor-step-index", children: "03" }),
              /* @__PURE__ */ jsx("div", { className: "cursor-step-icon-badge", children: /* @__PURE__ */ jsx(Music2, { size: 16, strokeWidth: 1.5, className: "step-icon-music", "aria-hidden": "true" }) })
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: setupTab === "android" ? "Convert on-device" : "Convert and stream" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: setupTab === "android" ? "Embedded yt-dlp & FFmpeg save 320 kbps MP3 or 1080p MP4 directly into Downloads/SonicWave/." : "Paste any media URL, pick 320 kbps MP3 or 1080p MP4 with 16-stream downloads, preview locally, and save to disk." }),
            /* @__PURE__ */ jsx("div", { className: "cursor-mono-snippet", title: "Supported audio and video codecs", children: /* @__PURE__ */ jsxs("div", { className: "cursor-snippet-formats", children: [
              /* @__PURE__ */ jsx("span", { className: "format-chip active", children: "MP3" }),
              /* @__PURE__ */ jsx("span", { className: "format-chip", children: "MP4" }),
              /* @__PURE__ */ jsx("span", { className: "format-chip", children: "WAV" }),
              /* @__PURE__ */ jsx("span", { className: "format-chip", children: "FLAC" }),
              /* @__PURE__ */ jsx("span", { className: "format-chip", children: "M4A" })
            ] }) })
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section", id: "features", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Engine architecture" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "Engineered for fidelity and speed" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Local desktop and mobile software built to replace ad-funded web converters." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-features-grid", children: [
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Zap, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "16-stream parallel download" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Splits downloads across 16 parallel TCP connections to bypass single-stream throttling on long tracks and mixes." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Music2, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "True 320 kbps and lossless audio" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "No fake upscaling. Extract genuine 320 kbps CBR/VBR MP3, or export uncompressed WAV and lossless FLAC." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Video, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "1080p Full HD video merge" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Downloads the highest video stream and muxes it with stereo audio via local FFmpeg." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(ShieldCheck, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Local execution, zero telemetry" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "No third-party servers between you and the source. Extraction, conversion, and tagging happen on your device." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Tag, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Automatic ID3 tags and cover art" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Every converted track embeds title, artist, and high-resolution cover artwork directly into the audio file." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-feature-card", children: [
            /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Play, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
              /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Studio player and local library" }),
              /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Audition converted tracks in the docked player with waveform playback, local history, and 1-click saving." })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section cursor-section-alt", id: "comparison", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Benchmark comparison" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "SonicWave vs. typical web converters" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Why running native desktop software on Windows is faster, cleaner, and safer than browser-based converter sites." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "cursor-table-wrap", children: /* @__PURE__ */ jsxs("table", { className: "cursor-comparison-table", "aria-label": "Feature Comparison Matrix", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { className: "th-spec", children: "Metric" }),
            /* @__PURE__ */ jsx("th", { className: "th-sonic", children: "SonicWave for Windows" }),
            /* @__PURE__ */ jsx("th", { className: "th-others", children: "Typical Online Web Converters" })
          ] }) }),
          /* @__PURE__ */ jsxs("tbody", { children: [
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Download speed" }),
                /* @__PURE__ */ jsx("span", { children: "Parallel TCP chunking" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16, strokeWidth: 1.5 }),
                /* @__PURE__ */ jsx("span", { children: "16-stream parallel download" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Throttled single-thread (1–3 MB/s capped)" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Advertisements & redirects" }),
                /* @__PURE__ */ jsx("span", { children: "Malware, banners & popups" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Zero popups or redirects (ad-free desktop app)" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Deceptive popups, fake download buttons" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Audio authenticity" }),
                /* @__PURE__ */ jsx("span", { children: "Bitrate encoding & fidelity" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "True 320 kbps MP3, FLAC & WAV" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Fake 128k transcode labeled as 320k" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Media length limits" }),
                /* @__PURE__ */ jsx("span", { children: "Maximum supported duration" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Unlimited (Download 5-hour sets & mixes)" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Hard-capped at 10 to 20 minutes max" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Privacy & data security" }),
                /* @__PURE__ */ jsx("span", { children: "Telemetry and logging" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Runs 100% locally on your machine" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "URLs and IP addresses logged on remote cloud" })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsxs("td", { className: "td-spec", children: [
                /* @__PURE__ */ jsx("strong", { children: "Integrated media player" }),
                /* @__PURE__ */ jsx("span", { children: "In-app listening & preview" })
              ] }),
              /* @__PURE__ */ jsx("td", { className: "td-sonic", children: /* @__PURE__ */ jsxs("div", { className: "status-cell good", children: [
                /* @__PURE__ */ jsx(CheckCircle2, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Desktop player with waveform visualizer" })
              ] }) }),
              /* @__PURE__ */ jsx("td", { className: "td-others", children: /* @__PURE__ */ jsxs("div", { className: "status-cell bad", children: [
                /* @__PURE__ */ jsx(XCircle, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "None (Raw download link only)" })
              ] }) })
            ] })
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section", id: "specs", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Hardware requirements" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "System specifications" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Lightweight, responsive, and self-contained." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-specs-grid", children: [
          /* @__PURE__ */ jsxs("div", { className: "cursor-spec-card", children: [
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-label", children: "Operating system" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-value", children: "Windows, Android & macOS" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-detail", children: "Android 8.0+ • Win 11/10 (64-bit) • macOS 12+ (Apple Silicon & Intel)" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-spec-card", children: [
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-label", children: "Processor" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-value", children: "Intel Core, AMD Ryzen • Apple M1-M4" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-detail", children: "Dual-Core 1.5 GHz or Apple Silicon" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-spec-card", children: [
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-label", children: "Memory" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-value", children: "2 GB RAM" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-detail", children: "4 GB Recommended" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cursor-spec-card", children: [
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-label", children: "Disk footprint" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-value", children: "~120 MB Free Space" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-spec-detail", children: "Auto-provisions local binaries" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section", id: "knowledge-base", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Browser tools & guides" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "Audio engineering tools & technical articles" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Inspect local audio files directly in your browser or read deep dives on codecs, spectral forensics, and metadata framing." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-features-grid", children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/download",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("download", "/download");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Zap, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Desktop & Android Audio Analyzer" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Check MP3, WAV, FLAC, and M4A headers, peak/RMS dBFS, ID3 tags, and 16 kHz spectral shelves offline inside the SonicWave app." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/download",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("download", "/download");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Music2, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Desktop & Android Audio Editor" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Trim clips, apply fade-in/out curves, normalize peaks to -1.0 dBFS, and export clean 16-bit WAV offline inside the SonicWave app." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/guides/mp3-320kbps-vs-128kbps-spectral-analysis",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guide-mp3-320kbps-vs-128kbps-spectral-analysis", "/guides/mp3-320kbps-vs-128kbps-spectral-analysis");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Music2, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "How to Spot Fake 320 kbps MP3s" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Learn how perceptual low-pass filters work and why upscaled 128k files reveal a brick-wall cutoff near 16 kHz." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/guides/opus-aac-flac-wav-codec-comparison",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guide-opus-aac-flac-wav-codec-comparison", "/guides/opus-aac-flac-wav-codec-comparison");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Tag, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Opus vs. AAC vs. FLAC vs. WAV" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Compare compression models, generation loss, and when direct M4A stream copy outperforms transcoding." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/guides/id3v2-metadata-album-art-architecture",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guide-id3v2-metadata-album-art-architecture", "/guides/id3v2-metadata-album-art-architecture");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(HardDrive, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Inside ID3v2.4, Vorbis & MP4 Tags" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "How syncsafe headers, APIC cover frames, and Vorbis comment blocks embed album art reliably across devices." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/guides",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guides", "/guides");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Terminal, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "All Engineering Guides" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Browse the full technical knowledge base covering DASH stream muxing, faststart atoms, and archiving." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/changelog",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("changelog", "/changelog");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(ShieldCheck, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "Engineering Changelog" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "Review ongoing releases, security audits, mobile engine milestones, and web platform updates." })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/guides/ffmpeg-muxing-faststart-dash-streams",
              className: "cursor-feature-card",
              style: { textDecoration: "none" },
              onClick: (e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("guide-ffmpeg-muxing-faststart-dash-streams", "/guides/ffmpeg-muxing-faststart-dash-streams");
                }
              },
              children: [
                /* @__PURE__ */ jsx("div", { className: "cursor-card-icon-box", children: /* @__PURE__ */ jsx(Zap, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
                /* @__PURE__ */ jsxs("div", { className: "cursor-feature-copy", children: [
                  /* @__PURE__ */ jsx("h3", { className: "cursor-card-title", children: "DASH Streams & FFmpeg Faststart" }),
                  /* @__PURE__ */ jsx("p", { className: "cursor-card-body", children: "How adaptive video/audio streams are muxed without re-encoding and why moov atom placement speeds up seeking." })
                ] })
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section cursor-section-alt", id: "faq", children: /* @__PURE__ */ jsxs("div", { className: "cursor-container-narrow", children: [
        /* @__PURE__ */ jsxs("div", { className: "cursor-section-header", children: [
          /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Questions & answers" }),
          /* @__PURE__ */ jsx("h2", { className: "cursor-display-lg", children: "Frequently asked questions" }),
          /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Everything you need to know about SonicWave for Windows, Android, and macOS." })
        ] }),
        /* @__PURE__ */ jsx(
          FaqAccordion,
          {
            items: FAQS.map((faq) => ({
              question: faq.q,
              answer: faq.a
            }))
          }
        )
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "cursor-section", children: /* @__PURE__ */ jsx("div", { className: "cursor-container", children: /* @__PURE__ */ jsxs("div", { className: "cursor-cta-panel", children: [
        /* @__PURE__ */ jsx("span", { className: "cursor-eyebrow", children: "Get started" }),
        /* @__PURE__ */ jsxs("h2", { className: "cursor-display-md", children: [
          "Download SonicWave for ",
          userPlatform === "android" ? "Android, Windows & macOS" : userPlatform === "mac" ? "macOS, Windows & Android" : "Windows, Android & macOS"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "cursor-subhead", children: "Extract 320 kbps audio and 1080p video locally with zero popups or subscription limits." }),
        /* @__PURE__ */ jsx("div", { className: "cursor-cta-actions", children: /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "cursor-button-primary cursor-btn-lg cursor-btn-download-now",
            onClick: handleDownloadClick,
            id: "bottom-download-btn",
            "aria-label": "Download SonicWave",
            children: [
              /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { children: "Download SonicWave" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "cursor-hero-sub-formats", style: { marginTop: "16px" }, children: [
          /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadExe, children: [
            /* @__PURE__ */ jsx(WindowsIcon, { size: 13 }),
            " Windows Native (.exe)"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "•" }),
          /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadZip, children: [
            /* @__PURE__ */ jsx(FolderArchive, { size: 13 }),
            " Web Portable (.zip)"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "•" }),
          /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadApk, children: [
            /* @__PURE__ */ jsx(AndroidIcon, { size: 13 }),
            " Android (.apk)"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "cursor-hero-format-divider", children: "•" }),
          /* @__PURE__ */ jsxs("button", { type: "button", className: "cursor-hero-format-link", onClick: handleDownloadMac, children: [
            /* @__PURE__ */ jsx(AppleIcon, { size: 13 }),
            " macOS (.zip)"
          ] })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "cursor-micro-note", children: "Android 8.0+ • Windows 11 & 10 • macOS Sonoma, Ventura & Monterey (Apple Silicon & Intel) • 100% Free & Open Source" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsx(
      HalftoneWordmarkFooter,
      {
        wordmark: "sonicwave",
        label: "SonicWave Media",
        meta: "©2026 · Windows, Android & macOS · 16-stream local",
        columns: FOOTER_COLUMNS,
        backToTop: true,
        height: "560px",
        crop: 0.04,
        dotGap: 6,
        radius: 85,
        grain: 0.35,
        preset: "night",
        onNavigate: (href) => {
          if (href === "/SonicWave-Custom-Installer.exe") {
            handleDownloadExe();
          } else if (href === "/SonicWave-v1.0.0-Windows.zip") {
            handleDownloadZip();
          } else if (href === "/SonicWave-v1.0.0-macOS.zip") {
            handleDownloadMac();
          } else if (href === "/SonicWave.apk") {
            handleDownloadApk();
          } else if (onNavigate) {
            if (href === "/download") onNavigate("download", "/download");
            else if (href === "/guides") onNavigate("guides", "/guides");
            else if (href.startsWith("/guides/")) onNavigate(`guide-${href.slice("/guides/".length)}`, href);
            else if (href === "/changelog") onNavigate("changelog", "/changelog");
            else if (href === "/about" || href === "/about-us") onNavigate("about", "/about");
            else if (href === "/install") onNavigate("install", "/install");
            else if (href === "/supported-platforms") onNavigate("platforms-guide", "/supported-platforms");
            else if (href === "/troubleshooting") onNavigate("troubleshooting", "/troubleshooting");
            else if (href === "/privacy") onNavigate("privacy", "/privacy");
            else if (href === "/terms") onNavigate("terms", "/terms");
            else if (href === "/copyright-acceptable-use") onNavigate("copyright", "/copyright-acceptable-use");
            else if (href === "/contact") onNavigate("contact", "/contact");
            else onNavigate("landing", href);
          } else {
            window.location.href = href;
          }
        },
        palette: {
          background: "#0f0f10",
          ink: "#ededed",
          warm: "#1ed760"
        }
      }
    ),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate,
        downloadType,
        onSwitchType: (type) => setDownloadType(type)
      }
    )
  ] });
}
function useDocumentMetadata({ title, description, canonical, noindex = false }) {
  useEffect(() => {
    const originalTitle = document.title;
    if (title) {
      document.title = title;
    }
    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute("content") : "";
    if (description) {
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute("content", description);
    }
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const originalCanonical = canonicalLink ? canonicalLink.getAttribute("href") : "";
    if (canonical) {
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonical);
    }
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const originalRobots = robotsMeta ? robotsMeta.getAttribute("content") : null;
    if (noindex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement("meta");
        robotsMeta.setAttribute("name", "robots");
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute("content", "noindex, follow");
    }
    window.scrollTo(0, 0);
    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute("content", originalDesc);
      if (canonicalLink && originalCanonical) canonicalLink.setAttribute("href", originalCanonical);
      if (robotsMeta) {
        if (originalRobots) {
          robotsMeta.setAttribute("content", originalRobots);
        } else {
          robotsMeta.remove();
        }
      }
    };
  }, [title, description, canonical, noindex]);
}
function DownloadPage({ onNavigate }) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState("exe");
  const [copiedCmd, setCopiedCmd] = useState("");
  const [userPlatform] = useState(() => {
    if (typeof window === "undefined" || typeof navigator === "undefined") return "win";
    const ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) return "android";
    if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
    return "win";
  });
  useDocumentMetadata({
    title: "Download SonicWave : Official Windows, Android & macOS Installers",
    description: "Download SonicWave v1.0.0 for Windows (Custom Native Installer & Portable ZIP), Android (Embedded Engine APK), and macOS. 100% free, open-source, with 16x parallel turbo media conversion.",
    canonical: "https://sonicwave.js.org/download"
  });
  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(""), 2500);
  };
  const startDownload = (type) => {
    setDownloadType(type);
    if (type === "exe") triggerExeDownload();
    else if (type === "apk") triggerApkDownload();
    else if (type === "zip") triggerZipDownload();
    else if (type === "mac") triggerMacZipDownload();
    setIsDownloadSuccessOpen(true);
  };
  return /* @__PURE__ */ jsxs("div", { className: "cursor-canvas-root legal-shell", "data-theme": "dark", style: { minHeight: "100vh", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsx("header", { className: "cursor-top-nav", role: "banner", children: /* @__PURE__ */ jsxs("div", { className: "cursor-nav-container", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/",
          className: "cursor-nav-brand",
          onClick: (e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("landing", "/");
            else window.location.href = "/";
          },
          "aria-label": "SonicWave Home",
          children: [
            /* @__PURE__ */ jsx(BrandLogo, { size: 24 }),
            /* @__PURE__ */ jsx("span", { className: "cursor-brand-title", children: "SonicWave" }),
            /* @__PURE__ */ jsxs("span", { className: "cursor-nav-version-badge", children: [
              "v",
              PACKAGE_SPECS.version
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "cursor-nav-actions", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: "cursor-button-secondary cursor-btn-sm",
          onClick: (e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("landing", "/");
            else window.location.href = "/";
          },
          children: [
            /* @__PURE__ */ jsx(ArrowLeft, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { children: "Back to home" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxs("main", { className: "legal-main download-page-main", id: "main-content", children: [
      /* @__PURE__ */ jsx("nav", { "aria-label": "Breadcrumb", style: { marginBottom: "24px" }, children: /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: () => onNavigate && onNavigate("landing", "/"),
            style: { background: "none", border: "none", color: "var(--cursor-ink-muted)", cursor: "pointer", padding: 0, fontSize: "inherit", textDecoration: "none" },
            children: "Home"
          }
        ),
        /* @__PURE__ */ jsx("span", { style: { opacity: 0.5 }, children: "›" }),
        /* @__PURE__ */ jsx("span", { style: { color: "var(--cursor-ink)", fontWeight: 500 }, children: "Download Center" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "legal-header-block", style: { textAlign: "center", maxWidth: "720px", margin: "0 auto 32px" }, children: [
        /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "Official distributions • Windows • Android • macOS" }),
        /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", style: { fontSize: "clamp(32px, 4.5vw, 40px)", marginTop: "8px" }, children: "Download SonicWave" }),
        /* @__PURE__ */ jsx("p", { style: { fontSize: "16px", color: "var(--cursor-ink-muted)", lineHeight: 1.55, margin: "8px 0 0" }, children: "Choose the package for your device. Every build runs locally with our 16-stream parallel engine and zero telemetry or ads." })
      ] }),
      /* @__PURE__ */ jsxs(
        "div",
        {
          style: {
            backgroundColor: "var(--cursor-surface-1)",
            border: "1px solid var(--cursor-hairline)",
            borderRadius: "12px",
            padding: "16px 20px",
            marginBottom: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px"
          },
          children: [
            /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: [
              userPlatform === "android" ? /* @__PURE__ */ jsx(AndroidIcon, { size: 20, style: { color: "var(--cursor-primary-text)" } }) : userPlatform === "mac" ? /* @__PURE__ */ jsx(AppleIcon, { size: 20, style: { color: "var(--cursor-primary-text)" } }) : /* @__PURE__ */ jsx(WindowsIcon, { size: 20, style: { color: "var(--cursor-primary-text)" } }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { style: { fontSize: "14px", fontWeight: 500, color: "var(--cursor-ink)" }, children: [
                  "Detected operating system: ",
                  userPlatform === "android" ? "Android" : userPlatform === "mac" ? "macOS" : "Microsoft Windows"
                ] }),
                /* @__PURE__ */ jsx("div", { style: { fontSize: "13px", fontVariantNumeric: "tabular-nums", color: "var(--cursor-ink-muted)" }, children: userPlatform === "android" ? `Recommended: Android Standalone APK (${PACKAGE_SPECS.androidApk.sizeLabel}) — on-device extraction with Share Sheet support` : userPlatform === "mac" ? `Recommended: macOS Portable Package (${PACKAGE_SPECS.macZip.sizeLabel}) — Apple Silicon & Intel ready` : `Recommended: Windows Custom Installer (${PACKAGE_SPECS.windowsExe.sizeLabel}) — native desktop window & shortcuts` })
              ] })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: "cursor-button-primary cursor-btn-sm",
                onClick: () => startDownload(userPlatform === "android" ? "apk" : userPlatform === "mac" ? "mac" : "exe"),
                children: [
                  /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
                  /* @__PURE__ */ jsxs("span", { children: [
                    "Download for ",
                    userPlatform === "android" ? "Android" : userPlatform === "mac" ? "macOS" : "Windows"
                  ] })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "h2",
        {
          style: {
            fontSize: "20px",
            fontWeight: 500,
            color: "var(--cursor-ink)",
            margin: "0 0 16px",
            letterSpacing: "-0.01em"
          },
          children: "Official distribution packages"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "download-methods-grid", children: [
        /* @__PURE__ */ jsxs("div", { className: `download-method-card ${userPlatform === "win" ? "is-recommended" : ""}`, children: [
          /* @__PURE__ */ jsxs("div", { className: "download-card-header", children: [
            /* @__PURE__ */ jsx("div", { className: `download-card-icon-box ${userPlatform === "win" ? "brand-accent" : ""}`, children: /* @__PURE__ */ jsx(WindowsIcon, { size: 16 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("span", { className: `download-card-method-tag ${userPlatform === "win" ? "brand-accent" : ""}`, children: [
                "Method 01",
                userPlatform === "win" ? " · Recommended" : " · Native desktop"
              ] }),
              /* @__PURE__ */ jsx("h3", { className: "download-card-title", children: "Windows Custom Installer (.exe)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "download-card-desc", children: [
            "Frameless installer that sets up ",
            /* @__PURE__ */ jsx("code", { children: "SonicWave.exe" }),
            ", Desktop & Start Menu shortcuts, and opens in a standalone window without browser tabs."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "download-card-specs", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "File:" }),
              " ",
              /* @__PURE__ */ jsx("code", { children: PACKAGE_SPECS.windowsExe.filename })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Size:" }),
              " ",
              PACKAGE_SPECS.windowsExe.sizeLabel,
              " • ",
              /* @__PURE__ */ jsx("strong", { children: "OS:" }),
              " Win 11 & 10 (64-bit)"
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Status:" }),
              " SHA-256 verified • Uninstaller included"
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-primary download-card-btn",
              onClick: () => startDownload("exe"),
              children: [
                /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Download Installer (.exe)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "download-card-guide", children: [
            /* @__PURE__ */ jsx("h4", { className: "download-card-guide-title", children: "How to Install & Use:" }),
            /* @__PURE__ */ jsxs("ol", { className: "download-card-guide-list", children: [
              /* @__PURE__ */ jsxs("li", { children: [
                "Double-click ",
                /* @__PURE__ */ jsx("code", { children: "SonicWave-Custom-Installer.exe" })
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "Click ",
                /* @__PURE__ */ jsx("strong", { children: "Install Now" }),
                " or pick an install folder"
              ] }),
              /* @__PURE__ */ jsx("li", { children: "Launch SonicWave from your Desktop shortcut" }),
              /* @__PURE__ */ jsxs("li", { style: { marginTop: "4px", color: "var(--cursor-ink-subtle)" }, children: [
                "SmartScreen note: if Windows prompts “Windows protected your PC”, click ",
                /* @__PURE__ */ jsx("u", { children: "More info" }),
                " → ",
                /* @__PURE__ */ jsx("u", { children: "Run anyway" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: `download-method-card ${userPlatform === "android" ? "is-recommended" : ""}`, children: [
          /* @__PURE__ */ jsxs("div", { className: "download-card-header", children: [
            /* @__PURE__ */ jsx("div", { className: `download-card-icon-box ${userPlatform === "android" ? "brand-accent" : ""}`, children: /* @__PURE__ */ jsx(AndroidIcon, { size: 16 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("span", { className: `download-card-method-tag ${userPlatform === "android" ? "brand-accent" : ""}`, children: [
                "Method 02",
                userPlatform === "android" ? " · Recommended" : " · On-device mobile"
              ] }),
              /* @__PURE__ */ jsx("h3", { className: "download-card-title", children: "Android Standalone APK (.apk)" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "download-card-desc", children: "Standalone mobile app bundling Python 3.11, FFmpeg, and yt-dlp. Converts directly on phone hardware via Share Sheet with no PC needed." }),
          /* @__PURE__ */ jsxs("div", { className: "download-card-specs", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "File:" }),
              " ",
              /* @__PURE__ */ jsx("code", { children: PACKAGE_SPECS.androidApk.filename })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Size:" }),
              " ",
              PACKAGE_SPECS.androidApk.sizeLabel,
              " • ",
              /* @__PURE__ */ jsx("strong", { children: "OS:" }),
              " Android 8.0–15"
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Signature:" }),
              " Release keystore (v1–v3) • SDK 34"
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-primary download-card-btn",
              onClick: () => startDownload("apk"),
              children: [
                /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "Download APK (",
                  PACKAGE_SPECS.androidApk.sizeLabel,
                  ")"
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "download-card-guide", children: [
            /* @__PURE__ */ jsx("h4", { className: "download-card-guide-title", children: "How to Install & Use:" }),
            /* @__PURE__ */ jsxs("ol", { className: "download-card-guide-list", children: [
              /* @__PURE__ */ jsxs("li", { children: [
                "Tap ",
                /* @__PURE__ */ jsx("strong", { children: "Download APK" }),
                " on your phone"
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "If prompted, confirm ",
                /* @__PURE__ */ jsx("strong", { children: "Download anyway" })
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "Tap ",
                /* @__PURE__ */ jsx("code", { children: "SonicWave.apk" }),
                " and enable ",
                /* @__PURE__ */ jsx("strong", { children: "Install unknown apps" }),
                " for your browser"
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "Open SonicWave, or tap ",
                /* @__PURE__ */ jsx("strong", { children: "Share" }),
                " in YouTube, Instagram, or TikTok to convert directly"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "download-method-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "download-card-header", children: [
            /* @__PURE__ */ jsx("div", { className: "download-card-icon-box", children: /* @__PURE__ */ jsx(FolderArchive, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("span", { className: "download-card-method-tag", children: "Method 03 • Portable web package" }),
              /* @__PURE__ */ jsx("h3", { className: "download-card-title", children: "Windows Portable ZIP (.zip)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "download-card-desc", children: [
            "Portable distribution with a 1-click ",
            /* @__PURE__ */ jsx("code", { children: "start.bat" }),
            " launcher. Runs SonicWave inside Chrome, Edge, or Firefox without system installation."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "download-card-specs", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "File:" }),
              " ",
              /* @__PURE__ */ jsx("code", { children: PACKAGE_SPECS.windowsZip.filename })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Size:" }),
              " ",
              PACKAGE_SPECS.windowsZip.sizeLabel,
              " • ",
              /* @__PURE__ */ jsx("strong", { children: "OS:" }),
              " Win 11 & 10"
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Launcher:" }),
              " 1-click ",
              /* @__PURE__ */ jsx("code", { children: "start.bat" }),
              " • Auto-bootstrap"
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary download-card-btn",
              onClick: () => startDownload("zip"),
              children: [
                /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Download Portable ZIP (.zip)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "download-card-guide", children: [
            /* @__PURE__ */ jsx("h4", { className: "download-card-guide-title", children: "How to Install & Use:" }),
            /* @__PURE__ */ jsxs("ol", { className: "download-card-guide-list", children: [
              /* @__PURE__ */ jsxs("li", { children: [
                "Extract ",
                /* @__PURE__ */ jsx("code", { children: "SonicWave-v1.0.0-Windows.zip" }),
                " to any folder"
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "Double-click ",
                /* @__PURE__ */ jsx("code", { children: "start.bat" })
              ] }),
              /* @__PURE__ */ jsxs("li", { children: [
                "The script provisions local binaries and opens the studio at ",
                /* @__PURE__ */ jsx("code", { children: "localhost:5173" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: `download-method-card ${userPlatform === "mac" ? "is-recommended" : ""}`, children: [
          /* @__PURE__ */ jsxs("div", { className: "download-card-header", children: [
            /* @__PURE__ */ jsx("div", { className: `download-card-icon-box ${userPlatform === "mac" ? "brand-accent" : ""}`, children: /* @__PURE__ */ jsx(AppleIcon, { size: 16 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("span", { className: `download-card-method-tag ${userPlatform === "mac" ? "brand-accent" : ""}`, children: [
                "Method 04",
                userPlatform === "mac" ? " · Recommended" : " · macOS portable"
              ] }),
              /* @__PURE__ */ jsx("h3", { className: "download-card-title", children: "macOS Portable ZIP (.zip)" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "download-card-desc", children: [
            "Configured for macOS 12+ (Sonoma, Ventura, Monterey) with POSIX launcher ",
            /* @__PURE__ */ jsx("code", { children: "start.sh" }),
            " supporting Apple Silicon and Intel Macs."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "download-card-specs", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "File:" }),
              " ",
              /* @__PURE__ */ jsx("code", { children: PACKAGE_SPECS.macZip.filename })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Size:" }),
              " ",
              PACKAGE_SPECS.macZip.sizeLabel,
              " • ",
              /* @__PURE__ */ jsx("strong", { children: "OS:" }),
              " macOS 12+ (Arm64 & x64)"
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("strong", { children: "Launcher:" }),
              " POSIX ",
              /* @__PURE__ */ jsx("code", { children: "start.sh" }),
              " • Auto-bootstrap"
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary download-card-btn",
              onClick: () => startDownload("mac"),
              children: [
                /* @__PURE__ */ jsx(Download, { size: 16, strokeWidth: 1.5, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Download macOS (.zip)" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "download-card-guide", children: [
            /* @__PURE__ */ jsx("h4", { className: "download-card-guide-title", children: "How to Install & Use:" }),
            /* @__PURE__ */ jsxs("ol", { className: "download-card-guide-list", children: [
              /* @__PURE__ */ jsxs("li", { children: [
                "Unzip ",
                /* @__PURE__ */ jsx("code", { children: "SonicWave-v1.0.0-macOS.zip" })
              ] }),
              /* @__PURE__ */ jsx("li", { children: "Open Terminal in the extracted folder and run:" }),
              /* @__PURE__ */ jsx("li", { style: { listStyle: "none", margin: "4px 0 4px -16px" }, children: /* @__PURE__ */ jsxs("div", { style: { background: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: "6px", padding: "6px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [
                /* @__PURE__ */ jsx("code", { style: { color: "var(--cursor-primary-text)", fontSize: "12px", fontFamily: "var(--cursor-font-mono)" }, children: "bash start.sh" }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleCopy("bash start.sh", "mac-cmd"),
                    style: { background: "none", border: "none", color: "var(--cursor-ink-subtle)", cursor: "pointer", padding: 2 },
                    title: "Copy command",
                    "aria-label": "Copy bash start.sh command",
                    children: copiedCmd === "mac-cmd" ? /* @__PURE__ */ jsx(Check, { size: 14, strokeWidth: 1.5, style: { color: "var(--cursor-semantic-success)" } }) : /* @__PURE__ */ jsx(Copy, { size: 14, strokeWidth: 1.5 })
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsx("li", { children: "The script provisions yt-dlp & FFmpeg and opens the studio in your browser" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { style: { marginBottom: "64px" }, children: [
        /* @__PURE__ */ jsx("h2", { style: { fontSize: "20px", fontWeight: 500, color: "var(--cursor-ink)", marginBottom: "16px" }, children: "Package comparison matrix" }),
        /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", backgroundColor: "var(--cursor-surface-1)", border: "1px solid var(--cursor-hairline)", borderRadius: "12px" }, children: /* @__PURE__ */ jsxs("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: "13px", textAlign: "left", fontVariantNumeric: "tabular-nums" }, children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { backgroundColor: "var(--cursor-surface-2)", borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("th", { style: { padding: "12px 16px", fontWeight: 500, color: "var(--cursor-ink-muted)" }, children: "Capability" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "12px 16px", fontWeight: 500, color: "var(--cursor-primary-text)" }, children: "Windows Native (.exe)" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "12px 16px", fontWeight: 500, color: "var(--cursor-primary-text)" }, children: "Android APK (.apk)" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "12px 16px", fontWeight: 500, color: "var(--cursor-ink)" }, children: "Web Portable (.zip)" }),
            /* @__PURE__ */ jsx("th", { style: { padding: "12px 16px", fontWeight: 500, color: "var(--cursor-ink)" }, children: "macOS Package (.zip)" })
          ] }) }),
          /* @__PURE__ */ jsxs("tbody", { style: { color: "var(--cursor-ink-muted)" }, children: [
            /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-ink)", fontWeight: 500 }, children: "Execution mode" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Native frameless window" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "On-device mobile app" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Local web browser" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Local web browser" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-ink)", fontWeight: 500 }, children: "Browser tabs required" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "No (0 tabs)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "No (0 tabs)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Yes (1 tab)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Yes (1 tab)" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-ink)", fontWeight: 500 }, children: "16-stream acceleration" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "Yes (16 streams)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "Yes (Embedded engine)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "Yes (16 streams)" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-semantic-success)", fontWeight: 500 }, children: "Yes (16 streams)" })
            ] }),
            /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-ink)", fontWeight: 500 }, children: "System integration" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "Desktop & Start Menu" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: "System Share Sheet" }),
              /* @__PURE__ */ jsxs("td", { style: { padding: "12px 16px" }, children: [
                "Manual ",
                /* @__PURE__ */ jsx("code", { children: "start.bat" })
              ] }),
              /* @__PURE__ */ jsxs("td", { style: { padding: "12px 16px" }, children: [
                "Terminal ",
                /* @__PURE__ */ jsx("code", { children: "start.sh" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px", color: "var(--cursor-ink)", fontWeight: 500 }, children: "Archive size" }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: PACKAGE_SPECS.windowsExe.sizeLabel }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: PACKAGE_SPECS.androidApk.sizeLabel }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: PACKAGE_SPECS.windowsZip.sizeLabel }),
              /* @__PURE__ */ jsx("td", { style: { padding: "12px 16px" }, children: PACKAGE_SPECS.macZip.sizeLabel })
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("section", { style: { marginBottom: "40px" }, children: [
        /* @__PURE__ */ jsx("h2", { style: { fontSize: "20px", fontWeight: 500, color: "var(--cursor-ink)", marginBottom: "16px" }, children: "Frequently asked installation questions" }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "12px" }, children: [
          /* @__PURE__ */ jsxs("div", { style: { backgroundColor: "var(--cursor-surface-1)", border: "1px solid var(--cursor-hairline)", borderRadius: "12px", padding: "20px" }, children: [
            /* @__PURE__ */ jsx("h3", { style: { fontSize: "15px", fontWeight: 500, color: "var(--cursor-ink)", margin: "0 0 8px" }, children: "Why does Windows Defender SmartScreen appear when running the Custom Installer?" }),
            /* @__PURE__ */ jsxs("p", { style: { fontSize: "14px", color: "var(--cursor-ink-muted)", margin: 0, lineHeight: 1.55 }, children: [
              "Windows SmartScreen flags newly released open-source binaries that do not carry commercial EV code-signing certificates. SonicWave is open-source and verifiable on GitHub. Click ",
              /* @__PURE__ */ jsx("strong", { children: "More info" }),
              " and then ",
              /* @__PURE__ */ jsx("strong", { children: "Run anyway" }),
              "."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { backgroundColor: "var(--cursor-surface-1)", border: "1px solid var(--cursor-hairline)", borderRadius: "12px", padding: "20px" }, children: [
            /* @__PURE__ */ jsx("h3", { style: { fontSize: "15px", fontWeight: 500, color: "var(--cursor-ink)", margin: "0 0 8px" }, children: "How do I install the Android APK without “App not installed as package appears to be invalid”?" }),
            /* @__PURE__ */ jsxs("p", { style: { fontSize: "14px", color: "var(--cursor-ink-muted)", margin: 0, lineHeight: 1.55 }, children: [
              "Delete any older APK files from your Downloads folder and download the ",
              PACKAGE_SPECS.androidApk.sizeLabel,
              " release APK above. It is signed with full v1, v2, and v3 signatures and 4-byte zip alignment for Android 8.0 through Android 15."
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { backgroundColor: "var(--cursor-surface-1)", border: "1px solid var(--cursor-hairline)", borderRadius: "12px", padding: "20px" }, children: [
            /* @__PURE__ */ jsx("h3", { style: { fontSize: "15px", fontWeight: 500, color: "var(--cursor-ink)", margin: "0 0 8px" }, children: "Do I need to install Python or FFmpeg manually?" }),
            /* @__PURE__ */ jsx("p", { style: { fontSize: "14px", color: "var(--cursor-ink-muted)", margin: 0, lineHeight: 1.55 }, children: "No. On Windows and macOS, SonicWave automatically downloads and verifies yt-dlp and FFmpeg on first run. On Android, the Python runtime and FFmpeg binaries are embedded inside the APK." })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("footer", { style: { borderTop: "1px solid var(--cursor-hairline)", padding: "32px 24px", backgroundColor: "var(--cursor-canvas-deep)", fontSize: "13px", color: "var(--cursor-ink-muted)" }, children: /* @__PURE__ */ jsxs("div", { style: { maxWidth: "1400px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }, children: [
      /* @__PURE__ */ jsx("div", { children: "© 2026 SonicWave Media. Released under MIT License." }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "20px" }, children: [
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigate && onNavigate("install", "/install"), style: { background: "none", border: "none", color: "var(--cursor-ink-muted)", cursor: "pointer", padding: 0 }, children: "Install guide" }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigate && onNavigate("platforms-guide", "/supported-platforms"), style: { background: "none", border: "none", color: "var(--cursor-ink-muted)", cursor: "pointer", padding: 0 }, children: "Platforms" }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigate && onNavigate("troubleshooting", "/troubleshooting"), style: { background: "none", border: "none", color: "var(--cursor-ink-muted)", cursor: "pointer", padding: 0 }, children: "Troubleshooting" }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => onNavigate && onNavigate("privacy", "/privacy"), style: { background: "none", border: "none", color: "var(--cursor-ink-muted)", cursor: "pointer", padding: 0 }, children: "Privacy" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate,
        downloadType,
        onSwitchType: (type) => setDownloadType(type)
      }
    )
  ] });
}
const DESTINATION_CARDS = [
  {
    title: "Download SonicWave",
    desc: "Get the offline Windows, macOS, and Android app with built-in Audio Analyser & Audio Editor.",
    href: "/download",
    view: "download",
    icon: Download,
    badge: "App"
  },
  {
    title: "Engineering Guides",
    desc: "Deep technical articles on spotting upscaled 320k MP3s, codec selection, and FFmpeg DASH muxing.",
    href: "/guides",
    view: "guides",
    icon: BookOpen,
    badge: "Articles"
  },
  {
    title: "Supported Platforms",
    desc: "Compatibility matrix for YouTube, Instagram, TikTok, Twitter/X, SoundCloud & 1000+ sites.",
    href: "/supported-platforms",
    view: "platforms-guide",
    icon: Cpu,
    badge: "Specs"
  },
  {
    title: "Troubleshooting & FAQ",
    desc: "Diagnostic guides for bot verification, network timeouts, and SmartScreen alerts.",
    href: "/troubleshooting",
    view: "troubleshooting",
    icon: HelpCircle,
    badge: "Help"
  },
  {
    title: "Contact & Support",
    desc: "Get in touch with the development team or submit GitHub issues for assistance.",
    href: "/contact",
    view: "contact",
    icon: FileQuestion,
    badge: "Support"
  }
];
function NotFound({ onNavigate }) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  useDocumentMetadata({
    title: "404: Page Not Found : SonicWave",
    description: "The requested page could not be found. Return to the SonicWave homepage or setup guide.",
    canonical: "https://sonicwave.js.org/404",
    noindex: true
  });
  const handleLinkClick = (e, path, view) => {
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(view, path);
    } else {
      window.location.href = path;
    }
  };
  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerZipDownload();
    setIsDownloadSuccessOpen(true);
  };
  return /* @__PURE__ */ jsxs("div", { className: "cursor-canvas-root legal-shell", "data-theme": "dark", children: [
    /* @__PURE__ */ jsx("header", { className: "cursor-top-nav", role: "banner", children: /* @__PURE__ */ jsxs("div", { className: "cursor-nav-container", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/",
          className: "cursor-nav-brand",
          onClick: (e) => handleLinkClick(e, "/", "landing"),
          "aria-label": "SonicWave Home",
          children: [
            /* @__PURE__ */ jsx(BrandLogo, { size: 24 }),
            /* @__PURE__ */ jsx("span", { className: "cursor-brand-title", children: "SonicWave" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-nav-version-badge", children: "404" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("nav", { className: "cursor-nav-links", "aria-label": "Quick Navigation", children: [
        /* @__PURE__ */ jsx("a", { href: "/", className: "cursor-nav-link", onClick: (e) => handleLinkClick(e, "/", "landing"), children: "Home" }),
        /* @__PURE__ */ jsx("a", { href: "/guides", className: "cursor-nav-link", onClick: (e) => handleLinkClick(e, "/guides", "guides"), children: "Guides" }),
        /* @__PURE__ */ jsx("a", { href: "/install", className: "cursor-nav-link", onClick: (e) => handleLinkClick(e, "/install", "install"), children: "Docs" }),
        /* @__PURE__ */ jsx("a", { href: "/about", className: "cursor-nav-link", onClick: (e) => handleLinkClick(e, "/about", "about"), children: "About" }),
        /* @__PURE__ */ jsx("a", { href: "/contact", className: "cursor-nav-link", onClick: (e) => handleLinkClick(e, "/contact", "contact"), children: "Support" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "cursor-nav-actions", children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: "cursor-button-primary cursor-nav-download-btn",
          onClick: handleDownload,
          children: [
            /* @__PURE__ */ jsx(WindowsIcon, { size: 14 }),
            /* @__PURE__ */ jsx("span", { children: "Download .zip" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxs("main", { className: "not-found-main", id: "main-content", children: [
      /* @__PURE__ */ jsxs("div", { className: "not-found-hero", children: [
        /* @__PURE__ */ jsxs("div", { className: "not-found-badge", children: [
          /* @__PURE__ */ jsx("span", { className: "not-found-dot", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { children: "HTTP 404 • Route not found" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "not-found-waveform", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("span", { className: "nf-bar nf-bar-1" }),
          /* @__PURE__ */ jsx("span", { className: "nf-bar nf-bar-2" }),
          /* @__PURE__ */ jsx("span", { className: "nf-bar nf-bar-3" }),
          /* @__PURE__ */ jsx("span", { className: "nf-bar nf-bar-4" }),
          /* @__PURE__ */ jsx("span", { className: "nf-bar nf-bar-5" })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "not-found-code", children: "404" }),
        /* @__PURE__ */ jsx("h2", { className: "not-found-title", children: "Audio Frequency Lost in Static" }),
        /* @__PURE__ */ jsx("p", { className: "not-found-desc", children: "The page, route, or resource you are looking for does not exist, has been relocated, or is temporarily out of broadcast range. The converter engine is running smoothly." }),
        /* @__PURE__ */ jsxs("div", { className: "not-found-actions", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-primary cursor-btn-lg not-found-btn",
              onClick: (e) => handleLinkClick(e, "/", "landing"),
              children: [
                /* @__PURE__ */ jsx(Home, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Return to Homepage" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-secondary cursor-btn-lg not-found-btn",
              onClick: (e) => handleLinkClick(e, "/install", "install"),
              children: [
                /* @__PURE__ */ jsx(BookOpen, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Installation Guide" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-ghost cursor-btn-lg not-found-back-btn",
              onClick: () => window.history.back(),
              children: [
                /* @__PURE__ */ jsx(ArrowLeft, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Go Back" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "not-found-directory", "aria-label": "Suggested Destinations", children: [
        /* @__PURE__ */ jsxs("div", { className: "not-found-directory-header", children: [
          /* @__PURE__ */ jsx("h3", { className: "not-found-directory-title", children: "Popular destinations" }),
          /* @__PURE__ */ jsx("p", { className: "not-found-directory-sub", children: "Jump directly to a section across SonicWave" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "not-found-grid", children: DESTINATION_CARDS.map((card) => {
          const IconComponent = card.icon;
          return /* @__PURE__ */ jsxs(
            "a",
            {
              href: card.href,
              className: "not-found-card",
              onClick: (e) => handleLinkClick(e, card.href, card.view),
              children: [
                /* @__PURE__ */ jsxs("div", { className: "not-found-card-top", children: [
                  /* @__PURE__ */ jsx("div", { className: "not-found-card-icon", children: /* @__PURE__ */ jsx(IconComponent, { size: 18 }) }),
                  /* @__PURE__ */ jsx("span", { className: "not-found-card-badge", children: card.badge })
                ] }),
                /* @__PURE__ */ jsx("h4", { className: "not-found-card-title", children: card.title }),
                /* @__PURE__ */ jsx("p", { className: "not-found-card-desc", children: card.desc }),
                /* @__PURE__ */ jsxs("div", { className: "not-found-card-footer", children: [
                  /* @__PURE__ */ jsx("span", { children: "Navigate" }),
                  /* @__PURE__ */ jsx(ArrowRight, { size: 13, className: "not-found-arrow" })
                ] })
              ]
            },
            card.title
          );
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("footer", { className: "legal-footer", children: /* @__PURE__ */ jsxs("div", { className: "legal-footer-container", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-top", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-brand", children: [
          /* @__PURE__ */ jsx(BrandLogo, { size: 20 }),
          /* @__PURE__ */ jsx("span", { className: "legal-footer-name", children: "SonicWave" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-nav", "aria-label": "Footer Navigation", children: [
          /* @__PURE__ */ jsx("a", { href: "/", onClick: (e) => handleLinkClick(e, "/", "landing"), children: "Home" }),
          /* @__PURE__ */ jsx("a", { href: "/install", onClick: (e) => handleLinkClick(e, "/install", "install"), children: "Install Guide" }),
          /* @__PURE__ */ jsx("a", { href: "/supported-platforms", onClick: (e) => handleLinkClick(e, "/supported-platforms", "platforms-guide"), children: "Platforms & Formats" }),
          /* @__PURE__ */ jsx("a", { href: "/troubleshooting", onClick: (e) => handleLinkClick(e, "/troubleshooting", "troubleshooting"), children: "Troubleshooting" }),
          /* @__PURE__ */ jsx("a", { href: "/privacy", onClick: (e) => handleLinkClick(e, "/privacy", "privacy"), children: "Privacy Policy" }),
          /* @__PURE__ */ jsx("a", { href: "/terms", onClick: (e) => handleLinkClick(e, "/terms", "terms"), children: "Terms" }),
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => handleLinkClick(e, "/contact", "contact"), children: "Contact" }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "legal-external-link",
              children: [
                "GitHub ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 11, "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " SonicWave Contributors. 404 Error Handler • Open Source Media Utility."
        ] }),
        /* @__PURE__ */ jsx("span", { children: "MIT License." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate
      }
    )
  ] });
}
const LEGAL_TABS = [
  { id: "about", label: "About Us", path: "/about", icon: Info },
  { id: "privacy", label: "Privacy Policy", path: "/privacy", icon: ShieldCheck },
  { id: "terms", label: "Terms of Use", path: "/terms", icon: FileText },
  { id: "copyright", label: "Copyright & Abuse", path: "/copyright-acceptable-use", icon: Scale },
  { id: "contact", label: "Contact & Support", path: "/contact", icon: HelpCircle }
];
function LegalLayout({
  activeTab,
  onNavigate,
  children
}) {
  const handleLinkClick = (e, path, view) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view, path);
    } else {
      window.location.href = path;
    }
  };
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState("exe");
  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("exe");
    triggerExeDownload();
    setIsDownloadSuccessOpen(true);
  };
  return /* @__PURE__ */ jsxs("div", { className: "cursor-canvas-root legal-shell", children: [
    /* @__PURE__ */ jsx("header", { className: "cursor-top-nav", role: "banner", children: /* @__PURE__ */ jsxs("div", { className: "cursor-nav-container", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/",
          className: "cursor-nav-brand",
          onClick: (e) => handleLinkClick(e, "/", "landing"),
          "aria-label": "SonicWave Home",
          children: [
            /* @__PURE__ */ jsx(BrandLogo, { size: 24 }),
            /* @__PURE__ */ jsx("span", { className: "cursor-brand-title", children: "SonicWave" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-nav-version-badge", children: "Legal" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "cursor-nav-actions", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/",
            className: "cursor-button-secondary cursor-btn-sm",
            onClick: (e) => handleLinkClick(e, "/", "landing"),
            children: [
              /* @__PURE__ */ jsx(ArrowLeft, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { children: "Back to home" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "cursor-button-primary cursor-nav-download-btn",
            onClick: handleDownload,
            "aria-label": "Download SonicWave for Windows",
            children: [
              /* @__PURE__ */ jsx(WindowsIcon, { size: 14 }),
              /* @__PURE__ */ jsx("span", { className: "cursor-nav-download-text", children: "Download (.exe)" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("main", { id: "main-content", tabIndex: -1, className: "legal-main", role: "main", children: /* @__PURE__ */ jsxs("div", { className: "legal-container", children: [
      /* @__PURE__ */ jsx("nav", { className: "legal-tabs-bar", "aria-label": "Legal document tabs", children: LEGAL_TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ jsxs(
          "a",
          {
            href: tab.path,
            className: `legal-tab-item ${isActive ? "active" : ""}`,
            onClick: (e) => handleLinkClick(e, tab.path, tab.id),
            "aria-current": isActive ? "page" : void 0,
            children: [
              /* @__PURE__ */ jsx(Icon, { size: 14, "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { children: tab.label })
            ]
          },
          tab.id
        );
      }) }),
      /* @__PURE__ */ jsx("article", { className: "legal-article", children }),
      /* @__PURE__ */ jsx("div", { className: "legal-crossnav-grid", children: LEGAL_TABS.filter((t) => t.id !== activeTab).map((t) => {
        const Icon = t.icon;
        return /* @__PURE__ */ jsxs(
          "a",
          {
            href: t.path,
            className: "legal-crossnav-card",
            onClick: (e) => handleLinkClick(e, t.path, t.id),
            children: [
              /* @__PURE__ */ jsx("div", { className: "legal-crossnav-icon-wrap", children: /* @__PURE__ */ jsx(Icon, { size: 16 }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "legal-crossnav-title", children: t.label }),
                /* @__PURE__ */ jsx("span", { className: "legal-crossnav-desc", children: "View official policy →" })
              ] })
            ]
          },
          t.id
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsx("footer", { className: "legal-footer", role: "contentinfo", children: /* @__PURE__ */ jsxs("div", { className: "legal-footer-container", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-top", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-brand", children: [
          /* @__PURE__ */ jsx("strong", { children: "SonicWave Media Converter" }),
          /* @__PURE__ */ jsx("p", { children: "Windows 64-bit Native Utility • MIT Licensed Open Source" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-links", children: [
          /* @__PURE__ */ jsx("a", { href: "/", onClick: (e) => handleLinkClick(e, "/", "landing"), children: "Home" }),
          /* @__PURE__ */ jsx("a", { href: "/guides", onClick: (e) => handleLinkClick(e, "/guides", "guides"), children: "Guides" }),
          /* @__PURE__ */ jsx("a", { href: "/changelog", onClick: (e) => handleLinkClick(e, "/changelog", "changelog"), children: "Changelog" }),
          /* @__PURE__ */ jsx("a", { href: "/install", onClick: (e) => handleLinkClick(e, "/install", "install"), children: "Installation" }),
          /* @__PURE__ */ jsx("a", { href: "/supported-platforms", onClick: (e) => handleLinkClick(e, "/supported-platforms", "platforms-guide"), children: "Platforms & Formats" }),
          /* @__PURE__ */ jsx("a", { href: "/troubleshooting", onClick: (e) => handleLinkClick(e, "/troubleshooting", "troubleshooting"), children: "Troubleshooting" }),
          /* @__PURE__ */ jsx("a", { href: "/about", onClick: (e) => handleLinkClick(e, "/about", "about"), children: "About Us" }),
          /* @__PURE__ */ jsx("a", { href: "/privacy", onClick: (e) => handleLinkClick(e, "/privacy", "privacy"), children: "Privacy Policy" }),
          /* @__PURE__ */ jsx("a", { href: "/terms", onClick: (e) => handleLinkClick(e, "/terms", "terms"), children: "Terms of Use" }),
          /* @__PURE__ */ jsx("a", { href: "/copyright-acceptable-use", onClick: (e) => handleLinkClick(e, "/copyright-acceptable-use", "copyright"), children: "Copyright & Abuse" }),
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => handleLinkClick(e, "/contact", "contact"), children: "Contact & Support" }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "legal-external-link",
              children: [
                "GitHub ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 11, "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " SonicWave Contributors. All rights reserved."
        ] }),
        /* @__PURE__ */ jsx("span", { children: "Released under the terms of the MIT License." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate,
        downloadType,
        onSwitchType: (type) => setDownloadType(type)
      }
    )
  ] });
}
function AboutUs({ onNavigate }) {
  useDocumentMetadata({
    title: "About Us : SonicWave Open-Source Media Project",
    description: "Learn about SonicWave, our mission to provide clean local media conversion, our open-source philosophy, engineering standards, and the team behind the software.",
    canonical: "https://sonicwave.js.org/about"
  });
  return /* @__PURE__ */ jsxs(LegalLayout, { activeTab: "about", onNavigate, children: [
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        /* @__PURE__ */ jsx(Info, { size: 12, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "OPEN-SOURCE ARCHITECTURE & EDITORIAL MISSION" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "About SonicWave" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Open-Source Media Technology • Founded 2026 • Maintained by Ansh Khare & Contributors" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "legal-callout-title", children: "The SonicWave Philosophy" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave was born to solve a pervasive problem across the modern internet: cloud media conversion websites have become predatory, insecure, and heavily throttled. Many existing tools bombard users with deceptive popups, inject malicious browser extensions, compromise user privacy, and aggressively compress audio down to muddy bitrates." }),
      /* @__PURE__ */ jsxs("p", { className: "legal-callout-text", style: { marginTop: "0.75rem" }, children: [
        "We built SonicWave as an open-source, privacy-first alternative. By running conversion pipelines locally on the user’s personal hardware via battle-tested open-source engines (",
        /* @__PURE__ */ jsx("strong", { children: "yt-dlp" }),
        " and ",
        /* @__PURE__ */ jsx("strong", { children: "FFmpeg" }),
        "), SonicWave delivers authentic 320 kbps MP3 audio, 1080p MP4 video, and multi-threaded parallel downloads without collecting user data or hosting media on cloud servers."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Our Mission & Purpose" }),
      /* @__PURE__ */ jsx("p", { children: "Our mission is to empower creators, researchers, music enthusiasts, and everyday internet users with high-fidelity, transparent media archiving tools that respect personal privacy and digital freedom." }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(ShieldCheck, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "Privacy by Design" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Media files, downloaded audio, and video URLs are never stored on a centralized SonicWave server. Media transcoding happens entirely within a local sandbox on your personal device." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Zap, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "16-Stream Turbo Acceleration" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "While cloud conversion portals throttle speeds to sell “premium” tiers, SonicWave utilizes 16 parallel fragment streams to max out your device’s network bandwidth natively." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Lock, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "Zero Bundled Adware or Malware" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "SonicWave is clean software. We do not bundle third-party toolbars, search engine hijackers, cryptocurrency miners, or background tracking services. What you download is purely the tool." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Code2, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "100% Free & Open Source" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Released under the permissive MIT license, our entire codebase is open, auditable, and freely inspectable by security researchers and software engineers worldwide." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Engineering Architecture & Technology Stack" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave distinguishes itself through its modular, multi-platform engineering architecture designed for performance, reliability, and security:" }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-checklist", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Decoupled Presentation & Discovery Website:" }),
          " Our public web portal (hosted on Vercel’s high-performance edge network) serves comprehensive technical documentation, codec guides, API specifications, and official installation binaries."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Native Desktop Application (Electron + Express):" }),
          " The Windows desktop version bundles a lightweight local Node.js Express service (listening securely on ",
          /* @__PURE__ */ jsx("code", { children: "localhost:3001" }),
          ") with an isolated Chromium runtime, providing a Spotify-themed studio with zero browser address bars or tab distractions."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Self-Bootstrapping Engine Pipeline:" }),
          " Upon initial startup, SonicWave automatically provisions verified platform binaries for ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          " and ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
          " into its local binary directory with SHA verification, ensuring smooth execution without manual system path editing."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "On-Device Mobile Architecture:" }),
          " For mobile users on Android, SonicWave features a native Android application packaging an embedded Python/FFmpeg engine that integrates directly into the system Share Sheet for 1-tap downloads."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Who We Are: The Team & Community" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "SonicWave was founded and is actively maintained by ",
        /* @__PURE__ */ jsx("strong", { children: "Ansh Khare" }),
        " (GitHub: ",
        /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux", target: "_blank", rel: "noopener noreferrer", children: "@ANShKhare-ux" }),
        "), a software engineer and UI/UX designer passionate about digital audio fidelity, developer tools, and open-source transparency."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", style: { marginTop: "16px" }, children: [
        /* @__PURE__ */ jsxs("h4", { style: { color: "var(--cursor-ink, #f1f5f9)", fontSize: "1rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ jsx(Users, { size: 16 }),
          " Open Source Collaboration"
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "legal-callout-text", children: [
          "The project flourishes thanks to contributions, bug reports, and feedback from open-source developers worldwide. We build upon the tireless work of the global open-source community, particularly the maintainers of ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          ", the ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
          " project, React, and Electron."
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { marginTop: "1rem", display: "flex", gap: "12px", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "cursor-button-primary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px" },
              children: [
                /* @__PURE__ */ jsx(Terminal, { size: 14 }),
                " View GitHub Repository ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 12 })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/contact",
              onClick: (e) => {
                e.preventDefault();
                if (onNavigate) onNavigate("contact", "/contact");
              },
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px" },
              children: [
                "Contact Maintainers ",
                /* @__PURE__ */ jsx(ArrowRight, { size: 12 })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Content Quality & Editorial Standards" }),
      /* @__PURE__ */ jsx("p", { children: "Every conversion guide, troubleshooting document, and architectural specification published on SonicWave is authored in-house with rigorous technical accuracy." }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Empirical Benchmarks:" }),
          " All bitrate numbers (e.g., 320 kbps Constant Bitrate, 128 kbps OPUS transcoding), codec parameters (",
          /* @__PURE__ */ jsx("code", { children: "libmp3lame" }),
          ", ",
          /* @__PURE__ */ jsx("code", { children: "aac" }),
          ", ",
          /* @__PURE__ */ jsx("code", { children: "copy" }),
          " stream pass-through), and speed measurements are verified against real FFmpeg output spectra."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Continual Documentation Maintenance:" }),
          " Upstream platforms frequently modify their player APIs and extractor endpoints. We continually revise our ",
          /* @__PURE__ */ jsx("a", { href: "/supported-platforms", onClick: (e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("platforms-guide", "/supported-platforms");
          }, children: "Supported Platforms Guide" }),
          " and ",
          /* @__PURE__ */ jsx("a", { href: "/troubleshooting", onClick: (e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("troubleshooting", "/troubleshooting");
          }, children: "Troubleshooting Knowledge Base" }),
          " to provide working diagnostic steps."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Human Review:" }),
          " We do not publish automated spam, mass programmatic link farms, or machine-spun text. All documentation is reviewed for readability, accessibility, and utility."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Copyright Ethics & Responsible Use" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave strongly respects intellectual property rights, creators, and musicians. We maintain strict compliance policies:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsx("h4", { style: { color: "var(--cursor-ink, #f1f5f9)", fontSize: "0.95rem", marginBottom: "0.5rem" }, children: "Personal Archiving & Fair Use" }),
          /* @__PURE__ */ jsx("p", { children: "SonicWave is designed strictly for lawful personal use, such as archiving copyright-free audio, independent content created under Creative Commons licenses, podcast episodes for offline study, educational commentary, and backup of personal media." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsx("h4", { style: { color: "var(--cursor-ink, #f1f5f9)", fontSize: "0.95rem", marginBottom: "0.5rem" }, children: "No Circumvention of Digital Rights" }),
          /* @__PURE__ */ jsx("p", { children: "SonicWave does not bypass, strip, or decrypt DRM (Digital Rights Management) technologies like Widevine, FairPlay, or PlayReady. It interfaces only with public media streams intended for standard web delivery." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { style: { marginTop: "0.75rem" }, children: [
        "For detailed guidelines or to submit copyright claims, review our ",
        /* @__PURE__ */ jsx("a", { href: "/copyright-acceptable-use", onClick: (e) => {
          e.preventDefault();
          if (onNavigate) onNavigate("copyright", "/copyright-acceptable-use");
        }, children: "Copyright & Acceptable Use Policy" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. How We Fund the Project" }),
      /* @__PURE__ */ jsx("p", { children: "Transparency about funding is essential for maintaining trust with our community and partners:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Paywalls or Hidden Subscriptions:" }),
          " The SonicWave software is completely free ($0/month) and will remain free forever under the MIT License."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Non-Intrusive Public Advertising:" }),
          " To cover ongoing web hosting costs, domain renewals, CI/CD automated testing infrastructure, and project maintenance, we display non-intrusive standard web advertising on our public documentation website via trusted ad networks like Google AdSense."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Ad-Free Desktop Experience:" }),
          " Advertisements appear solely on the public informational website. The standalone Windows desktop and Android applications contain zero advertising banners, zero popups, and zero promotional trackers."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "7. Contact & Community Inquiries" }),
      /* @__PURE__ */ jsx("p", { children: "We value feedback, questions, and collaboration from our users. You can reach out directly:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-contact-box", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Official Project Email:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "https://mail.google.com/mail/?view=cm&fs=1&to=preetiansh16@gmail.com&su=[SonicWave%20Inquiry]", target: "_blank", rel: "noopener noreferrer", children: "preetiansh16@gmail.com" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "GitHub Issue Tracker:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3/issues", target: "_blank", rel: "noopener noreferrer", children: "https://github.com/ANShKhare-ux/YTMP3/issues" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Help Desk & Self-Service Guides:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => {
            e.preventDefault();
            if (onNavigate) onNavigate("contact", "/contact");
          }, children: "SonicWave Contact & Support Hub" })
        ] })
      ] })
    ] })
  ] });
}
function PrivacyPolicy({ onNavigate }) {
  useDocumentMetadata({
    title: "Privacy Policy : SonicWave Windows Media Converter",
    description: "Learn how data, local media conversion, storage, and device privacy are handled across the SonicWave website and Windows utility.",
    canonical: "https://sonicwave.js.org/privacy"
  });
  return /* @__PURE__ */ jsxs(LegalLayout, { activeTab: "privacy", onNavigate, children: [
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        /* @__PURE__ */ jsx(Shield, { size: 12, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "DATA TRANSPARENCY & PRIVACY NOTICE" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Privacy Policy" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Last Updated: October 27, 2026 • Version 1.0.0" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "legal-callout-title", children: "Summary of Core Privacy Practices" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave is an open-source media conversion and playback utility. To provide complete transparency, this policy distinguishes the data practices of our public marketing website (hosted on Vercel) from those of the downloadable Windows desktop software (which executes locally on your hardware)." }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Transparent Advertising & Google AdSense:" }),
          " To support open-source hosting, continuous integration, and technical documentation maintenance, the public website displays non-intrusive advertisements served through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on prior visits. Users can opt out of personalized advertising at any time (see Section 4). The downloadable desktop software remains 100% ad-free and tracker-free."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Local Media Processing:" }),
          " Media downloading, extraction, and format transcoding in the desktop application are performed locally via ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          " and ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
          " on your personal computer. Media files are not uploaded to a centralized SonicWave server."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Direct Upstream Requests:" }),
          " When you request media extraction, your local computer communicates directly with the target content platform (e.g., YouTube, SoundCloud). Those platforms receive your IP address and request headers directly."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Local Storage Control:" }),
          " Browser local storage is used strictly for functional state (UI theme and conversion history cache) and can be cleared by the user at any time."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Scope & Architecture Overview" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "This Privacy Policy applies to the SonicWave website located at ",
        /* @__PURE__ */ jsx("code", { children: "https://sonicwave.js.org/" }),
        " (the “Website”) and the SonicWave desktop application and local conversion server (the “Application”)."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave is built with a dual architecture. Understanding where and how your data moves depends on which component you interact with:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Globe, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "The Website (Vercel)" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "A static web deployment providing product documentation, architectural specifications, and the official downloadable package. It does not ingest media or perform server-side conversions." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(HardDrive, { size: 18, className: "legal-card-icon", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "The Desktop App (Local PC)" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "A standalone utility running a local Node.js Express service (",
            /* @__PURE__ */ jsx("code", { children: "localhost:3001" }),
            ") and local child processes (",
            /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
            " and ",
            /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
            "). Conversions execute directly on your machine."
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Data Collected by the Website" }),
      /* @__PURE__ */ jsx("h3", { children: "2.1 Hosting Provider Infrastructure Logs" }),
      /* @__PURE__ */ jsx("p", { children: "The Website is hosted on Vercel Inc. When you visit the Website, Vercel’s edge routing servers automatically collect standard HTTP request logs. These logs typically include:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsx("li", { children: "Your Internet Protocol (IP) address;" }),
        /* @__PURE__ */ jsx("li", { children: "Your browser type, version, and operating system (User-Agent string);" }),
        /* @__PURE__ */ jsx("li", { children: "The date and time of the request;" }),
        /* @__PURE__ */ jsx("li", { children: "The referring URL and requested pages;" }),
        /* @__PURE__ */ jsx("li", { children: "HTTP response status and diagnostic network data." })
      ] }),
      /* @__PURE__ */ jsx("p", { children: "These server-level access logs are processed by Vercel for infrastructure stability, security analysis, DDoS detection, and edge routing compliance, subject to Vercel’s Privacy Policy. The SonicWave maintainers do not operate a separate database of website visitor records." }),
      /* @__PURE__ */ jsx("h3", { children: "2.2 Web Analytics & Infrastructure" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "The Website uses Vercel Web Analytics (",
        /* @__PURE__ */ jsx("code", { children: "@vercel/analytics" }),
        ") to monitor aggregate visitor volume and page performance. Vercel Web Analytics does not record raw IP addresses, does not store personal data, and does not track users across independent websites. We do not sell visitor data or run clandestine tracking pixels."
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "2.3 Website Local Storage Usage" }),
      /* @__PURE__ */ jsx("p", { children: "The Website uses browser local storage exclusively for functional UI state (such as audio player preferences or recent documentation bookmarks)." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Data Practices of the Windows Desktop Application" }),
      /* @__PURE__ */ jsx("h3", { children: "3.1 Local Media Conversion Pipeline" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "When you download and launch SonicWave on Windows (via ",
        /* @__PURE__ */ jsx("code", { children: "start.bat" }),
        "), all media processing tasks operate through local child processes:"
      ] }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Metadata Resolution:" }),
          " When you submit a URL from a supported platform, the local ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          " binary fetches video metadata (title, artist, duration, thumbnail URL) directly from the source platform."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Media Extraction:" }),
          " The media stream is downloaded directly from the source platform to your computer’s local storage directory (",
          /* @__PURE__ */ jsx("code", { children: "server/downloads/" }),
          ")."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Audio & Video Muxing:" }),
          " Local ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
          " transcodes audio to your chosen format (MP3, WAV, FLAC, M4A) or packages MP4 video. No audio or video data is transmitted to SonicWave developers or external transcoding services."
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "3.2 Direct Communication with Third-Party Media Platforms" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Because SonicWave executes ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
        " directly on your PC, network connections to target platforms (such as YouTube, SoundCloud, Instagram, TikTok, Twitter/X, and Reddit) are established directly between your computer and those third-party services."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Consequently, those platforms receive your IP address, device request headers, and the specific content URL you requested, exactly as if you were visiting that service directly in a browser. Their handling of that network request is governed by their respective terms of service and privacy policies." }),
      /* @__PURE__ */ jsxs("h3", { children: [
        "3.3 Optional Cookie Authentication (",
        /* @__PURE__ */ jsx("code", { children: "cookies.txt" }),
        ")"
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "If you optionally choose to place a ",
        /* @__PURE__ */ jsx("code", { children: "cookies.txt" }),
        " file in your local ",
        /* @__PURE__ */ jsx("code", { children: "server/" }),
        " folder to bypass platform bot detection or access age-restricted content that you are authorized to view, those session cookies are passed directly by ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
        " to the target media platform on your behalf."
      ] }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave never extracts, transmits, or uploads your personal credentials or cookies to external servers. The file remains entirely on your machine." }),
      /* @__PURE__ */ jsx("h3", { children: "3.4 Local Data Storage & Automatic Eviction" }),
      /* @__PURE__ */ jsx("p", { children: "The Application maintains two local data stores to provide an audition player and history:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Temporary Download Cache:" }),
          " Converted files are stored in ",
          /* @__PURE__ */ jsx("code", { children: "server/downloads/" }),
          ". The backend includes an automated disk-cleaning mechanism (",
          /* @__PURE__ */ jsx("code", { children: "cleanOldDownloads" }),
          ") that evicts downloaded files older than 2 hours (120 minutes) to prevent disk saturation."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Persistent Conversion History:" }),
          " A record of up to 50 recent conversion titles, formats, thumbnails, and timestamps is stored locally in ",
          /* @__PURE__ */ jsx("code", { children: "server/data/history.json" }),
          " and mirrored to browser ",
          /* @__PURE__ */ jsx("code", { children: "localStorage" }),
          " (",
          /* @__PURE__ */ jsx("code", { children: "sonicwave_history" }),
          ")."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Users can clear their conversion history at any time using the “Clear All History” option in the converter library or via the Command Palette (",
        /* @__PURE__ */ jsx("code", { children: "Ctrl+K" }),
        ")."
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "3.5 Engine Updates" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "When you invoke the “Update Engine” command in the Application, SonicWave queries the official public GitHub Releases API for ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
        " (",
        /* @__PURE__ */ jsx("code", { children: "https://api.github.com/repos/yt-dlp/yt-dlp/releases/latest" }),
        ") to inspect and download the latest verified executable. This communication is governed by GitHub’s Privacy Statement."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Third-Party Advertising, Cookies & Google AdSense Compliance" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "To maintain free web hosting, automated build testing, and continuous open-source documentation updates, our public website (",
        /* @__PURE__ */ jsx("code", { children: "https://sonicwave.js.org/" }),
        ") delivers non-intrusive standard web advertising served through Google AdSense."
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "4.1 Google AdSense & Third-Party Cookies" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Third-Party Vendors:" }),
          " Third-party vendors, including Google LLC, use cookies and web beacons to serve advertisements based on a user’s prior visits to this website or other websites on the Internet."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Advertising Cookies:" }),
          " Google’s use of advertising cookies (such as DoubleClick and Google advertising cookies) enables it and its partners to serve targeted, relevant ads to our users based on their navigation history across our site and other destinations across the web."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Desktop & Mobile App Exemption:" }),
          " Advertisements appear exclusively on our public informational website. The downloadable desktop software (",
          /* @__PURE__ */ jsx("code", { children: "SonicWave.exe" }),
          ", portable zip) and Android APK are completely ad-free, contain no tracking beacons, and make no ad network connections."
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "4.2 User Opt-Out Choices & Ad Personalization Controls" }),
      /* @__PURE__ */ jsx("p", { children: "Users have complete control over personalized advertising preferences:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Google Ad Settings:" }),
          " You can opt out of personalized advertising by visiting Google’s Ads Settings page: ",
          /* @__PURE__ */ jsx("a", { href: "https://www.google.com/settings/ads", target: "_blank", rel: "noopener noreferrer", children: "https://www.google.com/settings/ads" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Third-Party Advertising Opt-Out:" }),
          " Alternatively, you can opt out of a third-party vendor’s use of cookies for personalized advertising by visiting the Network Advertising Initiative (NAI) opt-out page at ",
          /* @__PURE__ */ jsx("a", { href: "https://www.aboutads.info/choices/", target: "_blank", rel: "noopener noreferrer", children: "https://www.aboutads.info/choices/" }),
          " or the Digital Advertising Alliance of Canada at ",
          /* @__PURE__ */ jsx("a", { href: "https://youradchoices.ca/", target: "_blank", rel: "noopener noreferrer", children: "https://youradchoices.ca/" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "European EDAA Opt-Out:" }),
          " Users residing in the European Economic Area (EEA) and the United Kingdom can manage their cookie consent and behavioral advertising preferences at ",
          /* @__PURE__ */ jsx("a", { href: "https://www.youronlinechoices.eu/", target: "_blank", rel: "noopener noreferrer", children: "https://www.youronlinechoices.eu/" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "For more information on how Google collects and processes data when you interact with sites using Google AdSense, please review Google’s partner policy at ",
        /* @__PURE__ */ jsx("a", { href: "https://policies.google.com/technologies/partner-sites", target: "_blank", rel: "noopener noreferrer", children: "How Google uses information from sites or apps that use our services" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Data Retention & Security" }),
      /* @__PURE__ */ jsx("p", { children: "Because SonicWave does not operate a user account system, cloud database, or centralized file store:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsx("li", { children: "We do not store passwords, user emails, or payment credentials." }),
        /* @__PURE__ */ jsx("li", { children: "We have no access to the files you convert, the URLs you inspect, or the media stored on your machine." }),
        /* @__PURE__ */ jsx("li", { children: "You retain full ownership and administrative control over your local Application directory, configuration, and downloaded files." })
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Child process executions within SonicWave pass explicit argument arrays (via Node.js ",
        /* @__PURE__ */ jsx("code", { children: "child_process.execFile" }),
        " and ",
        /* @__PURE__ */ jsx("code", { children: "spawn" }),
        ") rather than unescaped shell strings, protecting against command injection vulnerabilities."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Your Privacy Rights & Choices" }),
      /* @__PURE__ */ jsx("p", { children: "Depending on your jurisdiction, you have the following rights and capabilities regarding SonicWave:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Erasing Local Data:" }),
          " You can wipe all history and stored preferences at any time by clearing your browser’s local storage or deleting the ",
          /* @__PURE__ */ jsx("code", { children: "server/data/history.json" }),
          " file."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Deleting Converted Media:" }),
          " You can delete all media files in ",
          /* @__PURE__ */ jsx("code", { children: "server/downloads/" }),
          " manually or let the automated 2-hour TTL eviction routine remove them automatically."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Disabling Network Activity:" }),
          " When the Application is closed, no background services or daemons remain running on your computer."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "7. Changes to this Policy" }),
      /* @__PURE__ */ jsx("p", { children: "We may update this Privacy Policy periodically to reflect architectural updates or regulatory changes. Any modifications will be posted to this page with an updated “Last Updated” timestamp. We encourage users to review this page periodically." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "8. Privacy Inquiries & Contact" }),
      /* @__PURE__ */ jsx("p", { children: "If you have questions, feedback, or concerns regarding this Privacy Policy or SonicWave’s technical data practices, please open an issue or inquiry on our official project repository:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-contact-box", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Official Maintainer Email:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "https://mail.google.com/mail/?view=cm&fs=1&to=preetiansh16@gmail.com&su=[SonicWave%20Privacy%20Inquiry]", target: "_blank", rel: "noopener noreferrer", children: "preetiansh16@gmail.com" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Project Repository:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3", target: "_blank", rel: "noopener noreferrer", children: "https://github.com/ANShKhare-ux/YTMP3" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Maintainer Communication:" }),
          " GitHub Issues & Discussions (",
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => {
            e.preventDefault();
            onNavigate("contact", "/contact");
          }, children: "Contact & Support Page" }),
          ")"
        ] })
      ] })
    ] })
  ] });
}
function TermsOfUse({ onNavigate }) {
  useDocumentMetadata({
    title: "Terms of Use : SonicWave Windows Media Converter",
    description: "Review the terms of use for SonicWave. Understand permitted personal use, software licensing under MIT, disclaimers, and user responsibilities.",
    canonical: "https://sonicwave.js.org/terms"
  });
  return /* @__PURE__ */ jsxs(LegalLayout, { activeTab: "terms", onNavigate, children: [
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        /* @__PURE__ */ jsx(FileText, { size: 12, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "LEGAL AGREEMENT & USAGE TERMS" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Terms of Use" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Last Updated: October 27, 2026 • Version 1.0.0" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "legal-callout-title", children: "Important Notice Before You Use SonicWave" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave is an open-source technical utility designed to assist users in extracting, transcoding, and auditioning digital audio and video on their personal computers. By accessing the SonicWave website or downloading, installing, or executing the software, you agree to these Terms of Use and our Copyright & Acceptable Use Policy." }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Lawful Personal Use:" }),
          " You agree to use SonicWave only for content you own, have permission to download, or are authorized to archive under applicable copyright laws."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Open Source License:" }),
          " The underlying source code is released under the permissive MIT License."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Circumvention Representation:" }),
          " SonicWave is not represented as granting you any rights or licenses to third-party content."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Provided “As Is”:" }),
          " The software and website are provided without warranties regarding uninterrupted platform availability."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Acceptance of Terms" }),
      /* @__PURE__ */ jsx("p", { children: "These Terms of Use (“Terms”) constitute an agreement between you (“User” or “you”) and the SonicWave open-source project and its maintainers (“SonicWave”, “we”, or “us”)." }),
      /* @__PURE__ */ jsxs("p", { children: [
        "By accessing or using the website at ",
        /* @__PURE__ */ jsx("code", { children: "https://sonicwave.js.org/" }),
        " (the “Website”), or downloading, cloning, or running the SonicWave desktop bundle and server (the “Software”), you acknowledge that you have read, understood, and agreed to be bound by these Terms and our ",
        /* @__PURE__ */ jsx("a", { href: "/privacy", onClick: (e) => {
          e.preventDefault();
          onNavigate("privacy", "/privacy");
        }, children: "Privacy Policy" }),
        ". If you do not agree to these Terms, you must discontinue use of the Website and uninstall the Software."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Open Source Licensing & Ownership" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "The SonicWave software codebase and packaging scripts are licensed under the terms of the ",
        /* @__PURE__ */ jsx("strong", { children: "MIT License" }),
        " (Copyright © 2026 Ansh Khare and SonicWave Contributors)."
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "You are granted the right to inspect, copy, modify, merge, publish, and distribute copies of the Software in accordance with the MIT License terms. The full license text is maintained in the root ",
        /* @__PURE__ */ jsx("code", { children: "LICENSE" }),
        " file of our public repository."
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Third-party media engines bundled with or called by SonicWave (specifically ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
        " and ",
        /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
        ") are independent open-source projects governed by their respective licenses (The Unlicense, GPL/LGPL). SonicWave claims no ownership over upstream engines."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Permitted Use & User Responsibilities" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave is provided as a general-purpose technical utility for format shifting, offline listening, and personal media archiving. You agree to use the Software and Website strictly in compliance with all applicable local, national, and international laws, regulations, and third-party contracts." }),
      /* @__PURE__ */ jsx("p", { children: "You specifically agree and warrant that:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsx("li", { children: "You will only access, convert, download, or store content where you are the copyright holder, have obtained express authorization from the rights holder, or where your action is legally permissible under applicable copyright statutes (such as fair use, fair dealing, or personal private archiving exemptions)." }),
        /* @__PURE__ */ jsx("li", { children: "You will respect the terms of service, developer guidelines, and content policies of any third-party platform accessed through the Software (including YouTube, SoundCloud, Instagram, TikTok, and Twitter/X)." }),
        /* @__PURE__ */ jsx("li", { children: "You are solely responsible for all content you choose to fetch, transcode, store, or distribute using the Software." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Prohibited Uses" }),
      /* @__PURE__ */ jsx("p", { children: "You may not use the Website or Software for any unlawful, infringing, or abusive purpose, including but not limited to:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Copyright Infringement:" }),
          " Converting, downloading, or redistributing copyrighted commercial music, movies, audiobooks, or broadcasts without legal right or authorization;"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Commercial Redistribution:" }),
          " Selling, renting, publicly performing, or broadcasting unauthorized copies of third-party media;"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Abusive Infrastructure Load:" }),
          " Scripting excessive, parallel, or automated requests intended to flood, disrupt, or impair third-party hosting services or the SonicWave website;"
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Malicious Modification:" }),
          " Distributing altered or trojanized versions of SonicWave containing malware, spyware, unauthorized telemetry, or cryptominers."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "For detailed intellectual property rules, refer to our ",
        /* @__PURE__ */ jsx("a", { href: "/copyright-acceptable-use", onClick: (e) => {
          e.preventDefault();
          onNavigate("copyright", "/copyright-acceptable-use");
        }, children: "Copyright & Acceptable Use Policy" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Technical Dependencies & Limitations" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave relies on external technologies and platform architectures that are beyond our control:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Upstream Platform Changes:" }),
          " Content streaming platforms frequently alter their website structures, authentication mechanisms, and API protocols. These changes can cause media extraction to fail temporarily until upstream ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          " definitions are updated."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Guarantee of Compatibility:" }),
          " We do not guarantee that SonicWave will successfully extract media from any specific URL or platform at any given time."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Local Hardware Performance:" }),
          " Conversion speed, audio quality, and multi-thread capabilities depend on your personal computer’s CPU, RAM, storage throughput, and local internet connection bandwidth."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Disclaimer of Warranties" }),
      /* @__PURE__ */ jsx("p", { children: "TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, THE WEBSITE, SOFTWARE, DOCUMENTATION, AND ALL RELATED SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE”, WITHOUT WARRANTY OF ANY KIND, EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE." }),
      /* @__PURE__ */ jsx("p", { children: "THE AUTHORS AND CONTRIBUTORS EXPRESSLY DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, ACCURACY, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SOFTWARE WILL BE UNINTERRUPTED, TIMELY, SECURE, ACCURATE, OR ERROR-FREE, OR THAT ANY DEFECTS WILL BE CORRECTED." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "7. Limitation of Liability" }),
      /* @__PURE__ */ jsx("p", { children: "TO THE MAXIMUM EXTENT PERMITTED UNDER APPLICABLE LAW, IN NO EVENT SHALL THE AUTHORS, COPYRIGHT HOLDERS, MAINTAINERS, OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, LOSS OF USE, DATA, REVENUE, PROFITS, SYSTEM DAMAGE, OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OR INABILITY TO USE THE SOFTWARE OR WEBSITE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE." }),
      /* @__PURE__ */ jsx("p", { children: "BECAUSE CERTAIN JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF CERTAIN WARRANTIES OR LIABILITIES, PORTIONS OF THE ABOVE LIMITATIONS MAY NOT APPLY TO YOU UNDER LOCAL MANDATORY CONSUMER PROTECTION STATUTES." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "8. Modifications to Terms" }),
      /* @__PURE__ */ jsx("p", { children: "We reserve the right to revise or update these Terms at any time. When changes occur, we will update the “Last Updated” date at the top of this page. Your continued use of the Website or Software after any such update constitutes your acceptance of the revised Terms." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "9. Contact & Questions" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "For questions, technical clarifications, or contributions related to these Terms of Use, please refer to our ",
        /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => {
          e.preventDefault();
          onNavigate("contact", "/contact");
        }, children: "Contact & Support Page" }),
        " or open an inquiry on our public repository:"
      ] }),
      /* @__PURE__ */ jsx("div", { className: "legal-contact-box", children: /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("strong", { children: "GitHub Repository:" }),
        " ",
        /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3", target: "_blank", rel: "noopener noreferrer", children: "https://github.com/ANShKhare-ux/YTMP3" })
      ] }) })
    ] })
  ] });
}
function CopyrightPolicy({ onNavigate }) {
  useDocumentMetadata({
    title: "Copyright & Acceptable Use Policy : SonicWave",
    description: "Guidelines on authorized media downloading, personal archiving, copyright compliance, and acceptable use of the SonicWave conversion utility.",
    canonical: "https://sonicwave.js.org/copyright-acceptable-use"
  });
  return /* @__PURE__ */ jsxs(LegalLayout, { activeTab: "copyright", onNavigate, children: [
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        /* @__PURE__ */ jsx(Scale, { size: 12, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "INTELLECTUAL PROPERTY & ACCEPTABLE USE" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Copyright & Acceptable Use Policy" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Last Updated: October 27, 2026 • Version 1.0.0" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "legal-callout-title", children: "Core Principle: Respect Intellectual Property" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave is built as an open-source format-conversion tool. It is not an authorization mechanism, and it does not grant users rights or licenses to third-party creative content. Users must only download, transcode, or archive media they have the lawful right to access and store." }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Lawful Content Only:" }),
          " You may only process content that you own, that is published under open licenses (such as Creative Commons or Public Domain), or that you are authorized to archive under applicable copyright exceptions."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Server-Side Media Storage:" }),
          " The SonicWave website does not host, index, store, or distribute user-converted media files. All conversions occur locally on the user’s personal hardware."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Commercial Redistribution:" }),
          " Using SonicWave to create unauthorized copies for sale, public broadcast, or commercial redistribution is strictly prohibited."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Purpose & Guiding Philosophy" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave respects the intellectual property rights of artists, musicians, filmmakers, broadcasters, and content creators worldwide. We expect all individuals using our website and desktop software to conduct themselves with the same standard of integrity." }),
      /* @__PURE__ */ jsx("p", { children: "The software functions analogously to a browser, audio recorder, or media player: it is a neutral technical tool capable of format conversion. The existence of format-conversion capabilities does not mean that every media stream available on the Internet may be legally downloaded or distributed." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Permitted & Lawful Uses" }),
      /* @__PURE__ */ jsx("p", { children: "You may only use SonicWave to convert, download, or store digital media under the following conditions:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(CheckCircle, { size: 18, className: "legal-card-icon text-green", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "1. Your Own Content" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Media that you personally created, produced, or recorded, where you hold all underlying copyrights and proprietary rights." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(CheckCircle, { size: 18, className: "legal-card-icon text-green", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "2. Explicit Authorization" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Media where the copyright holder has granted express written permission or published the work under an open license (such as Creative Commons or Public Domain)." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(CheckCircle, { size: 18, className: "legal-card-icon text-green", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "3. Statutory Exemptions" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Content processed in strict accordance with statutory copyright exceptions recognized in your jurisdiction (such as fair use, fair dealing, or personal private archiving)." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(CheckCircle, { size: 18, className: "legal-card-icon text-green", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("h3", { children: "4. Educational / Analysis" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Legitimate format inspection, audio waveform analysis, accessibility transcoding, or educational research permitted under local law." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Prohibited & Unacceptable Activities" }),
      /* @__PURE__ */ jsx("p", { children: "The following activities are strictly prohibited when using the SonicWave Software or Website:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Unauthorized Downloading of Copyrighted Material:" }),
          " Downloading commercial music tracks, full-length movies, audiobooks, paywalled podcasts, or television broadcasts without the copyright owner’s express authorization."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Commercial Exploitation:" }),
          " Selling, licensing, monetizing, or publicly broadcasting media converted or extracted using the Software without a valid commercial license."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Circumvention of Technological Protections:" }),
          " Using the Software to defeat, decrypt, or circumvent digital rights management (DRM) or access-control technologies where prohibited by applicable law."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Mass Harvester / Scraper Abuse:" }),
          " Utilizing the tool to conduct automated mass scraping, bulk harvesting, or denial-of-service traffic patterns against third-party media platforms."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "False Representation:" }),
          " Falsely representing or implying that SonicWave has an official partnership, authorization, or affiliation with YouTube, Google, Meta, Instagram, TikTok, Twitter/X, SoundCloud, or any other media platform."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Technical Nature of SonicWave & Hosting Realities" }),
      /* @__PURE__ */ jsx("p", { children: "It is essential to clarify the technical boundaries of what SonicWave does and does not control:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Cloud Media Repository:" }),
          " SonicWave does not operate a central server that downloads, transcodes, indexes, or caches user media. The website (",
          /* @__PURE__ */ jsx("code", { children: "https://sonicwave.js.org/" }),
          ") is a static showcase and distribution portal."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Local Execution:" }),
          " Conversions execute locally on the user’s personal computer. Converted files exist only in the user’s local ",
          /* @__PURE__ */ jsx("code", { children: "server/downloads/" }),
          " directory on their personal drive."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "No Remote File Custody:" }),
          " The SonicWave project maintainers have no technical visibility into, possession of, or ability to modify or delete files stored locally on an end user’s private machine."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Copyright Concerns & Takedown Inquiries" }),
      /* @__PURE__ */ jsx("p", { children: "Because SonicWave does not host, store, or transmit third-party media files, we cannot delete media hosted on third-party platforms (such as YouTube, Vimeo, or SoundCloud). Requests to remove content from those platforms must be directed to the respective hosting provider." }),
      /* @__PURE__ */ jsxs("p", { children: [
        "However, we take the integrity of our open-source codebase and promotional materials seriously. If you are a copyright owner or authorized agent who believes that any material on the SonicWave ",
        /* @__PURE__ */ jsx("strong", { children: "website or repository" }),
        " (such as documentation, promotional screenshots, or code assets) infringes your copyright, please submit a detailed inquiry containing:"
      ] }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsx("li", { children: "Identification of the copyrighted work claimed to have been infringed;" }),
        /* @__PURE__ */ jsx("li", { children: "Identification of the specific URL, file path, or material on our website or repository that you claim is infringing;" }),
        /* @__PURE__ */ jsx("li", { children: "Sufficient contact information (including your name, email address, and organization);" }),
        /* @__PURE__ */ jsx("li", { children: "A statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law;" }),
        /* @__PURE__ */ jsx("li", { children: "A statement made under penalty of perjury that the information in your notification is accurate and that you are authorized to act on behalf of the owner." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-contact-box", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Submission Channel:" }),
          " File a formal inquiry via our GitHub project repository: ",
          /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3/issues", target: "_blank", rel: "noopener noreferrer", children: "https://github.com/ANShKhare-ux/YTMP3/issues" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Notice:" }),
          " SonicWave does not maintain a statutory registered DMCA agent. Project maintainers review repository inquiries diligently in accordance with open-source project standards."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Policy Updates" }),
      /* @__PURE__ */ jsx("p", { children: "We may update this Copyright & Acceptable Use Policy from time to time to address emerging legal developments or technological updates. Continued use of the Software or Website signifies acceptance of the updated terms." })
    ] })
  ] });
}
function GitHubIcon({ size = 20, className = "" }) {
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsx("path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" }),
        /* @__PURE__ */ jsx("path", { d: "M9 18c-4.51 2-5-2-7-2" })
      ]
    }
  );
}
const TROUBLESHOOTING_GUIDES = [
  {
    id: "updater",
    title: "How do I update the extraction engine (yt-dlp)?",
    content: 'When upstream media platforms update their player code, extractions can fail. SonicWave includes a 1-click binary updater: In the application, press Ctrl+K (or ⌘K on macOS) to open the Command Palette, then select "Update Engine (yt-dlp)". This contacts the official GitHub Releases API and pulls the latest executable definitions directly into your local server directory in seconds.'
  },
  {
    id: "start-bat",
    title: "start.bat fails or reports missing Node.js",
    content: 'Ensure you have Node.js (version 20.x or 22.x LTS) installed from nodejs.org and that "node" is added to your Windows PATH environment variable. In PowerShell, if script execution policies block npm scripts, run "npm.cmd run dev" or right-click start.bat and select "Run as Administrator".'
  },
  {
    id: "cookies",
    title: 'Platform blocks or "Sign in to confirm you are not a bot" errors',
    content: 'Platforms like YouTube and Instagram occasionally present bot challenges to cloud IP addresses or frequent downloaders. SonicWave supports an optional Netscape cookie jar: Export your browser cookies into a plain text file named "cookies.txt", place it in the "server/" folder, and restart start.bat. SonicWave passes these cookies locally to yt-dlp to satisfy upstream verification without uploading them anywhere.'
  },
  {
    id: "disk-space",
    title: "Where are my downloaded files saved?",
    content: 'During local conversion, files are written to "server/downloads/". When you click "Download" in the web UI, the browser saves the final MP3 or MP4 file to your standard Windows "Downloads" folder. SonicWave automatically cleans temporary server downloads older than 2 hours (120 minutes) to save hard drive space.'
  },
  {
    id: "formats",
    title: "Which audio and video formats are supported?",
    content: "SonicWave supports audio extraction in MP3 (320k Studio CBR, 256k High, 192k Standard, 128k Light), AAC / M4A (instant direct stream copy), uncompressed WAV, and audiophile FLAC. For video, it packages MP4 files in 1080p Full HD, 720p HD, and 480p SD with stereo audio muxing."
  }
];
function ContactSupport({ onNavigate }) {
  useDocumentMetadata({
    title: "Contact & Support : SonicWave Media Utility",
    description: "Get in touch with the SonicWave maintainers. Access direct email support, community troubleshooting guides, binary updates, and open-source GitHub issue tracking.",
    canonical: "https://sonicwave.js.org/contact"
  });
  const [openGuide, setOpenGuide] = useState("updater");
  const [copied, setCopied] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);
  const [formError, setFormError] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", category: "General Inquiry", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const toggleGuide = (id) => {
    setOpenGuide((prev) => prev === id ? null : id);
  };
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("preetiansh16@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  const getInquiryPayload = () => {
    const cleanName = formState.name.trim() || "User";
    const cleanEmail = formState.email.trim();
    const cleanMessage = formState.message.trim();
    const rawSubject = `[SonicWave ${formState.category}] from ${cleanName}`;
    const rawBody = `Sender Name: ${cleanName}
Sender Email: ${cleanEmail || "Not provided"}
Category: ${formState.category}

Message:
${cleanMessage}`;
    const subject = encodeURIComponent(rawSubject);
    const body = encodeURIComponent(rawBody);
    return {
      formattedText: `To: preetiansh16@gmail.com
Subject: ${rawSubject}

${rawBody}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=preetiansh16@gmail.com&su=${subject}&body=${body}`,
      mailtoUrl: `mailto:preetiansh16@gmail.com?subject=${subject}&body=${body}`
    };
  };
  const validateInquiryForm = () => {
    if (!formState.name.trim()) return "Please enter your name before sending.";
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      return "Please enter a valid email address so we can reply.";
    }
    if (formState.message.trim().length < 10) {
      return "Please enter at least 10 characters describing your inquiry.";
    }
    return "";
  };
  const handleCopyInquiry = async () => {
    const err = validateInquiryForm();
    if (err && !isSubmitted) {
      setFormError(err);
      return;
    }
    setFormError("");
    const { formattedText } = getInquiryPayload();
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopiedInquiry(true);
      setTimeout(() => setCopiedInquiry(false), 2200);
    } catch {
      setFormError('Clipboard access was blocked. Use "Open Default Mail App" or copy preetiansh16@gmail.com above.');
    }
  };
  const handleSubmitForm = (e) => {
    e.preventDefault();
    const err = validateInquiryForm();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError("");
    setIsSubmitted(true);
    const { gmailUrl } = getInquiryPayload();
    const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setPopupBlocked(!opened);
  };
  return /* @__PURE__ */ jsxs(LegalLayout, { activeTab: "contact", onNavigate, children: [
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        /* @__PURE__ */ jsx(HelpCircle, { size: 12, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "HELP DESK & COMMUNITY ASSISTANCE" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Contact & Support" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Community-Driven Technical Support • Direct Inquiries • Open Source Project" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h3", { className: "legal-callout-title", children: "Support Channels & Technical Inquiries" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave is an open-source technical utility maintained on GitHub. We believe in total transparency and accessibility: whether you have questions about our software, need technical troubleshooting, have commercial or AdSense inquiries, or wish to report a bug, multiple verified communication channels are available below." }),
      /* @__PURE__ */ jsxs("div", { style: { marginTop: "12px", display: "flex", alignItems: "center", gap: "8px", color: "var(--cursor-primary-text)", fontSize: "13px" }, children: [
        /* @__PURE__ */ jsx(Clock, { size: 14, strokeWidth: 1.5 }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Average response turnaround: ",
          /* @__PURE__ */ jsx("strong", { children: "24 to 48 hours" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Verified Communication Channels" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-contact-channel-card", style: { borderLeft: "3px solid var(--cursor-primary)" }, children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-channel-header", children: [
            /* @__PURE__ */ jsx("div", { className: "legal-channel-icon-wrap", style: { color: "var(--cursor-primary-text)" }, children: /* @__PURE__ */ jsx(Mail, { size: 16, strokeWidth: 1.5 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "legal-channel-title", children: "Direct Maintainer Email" }),
              /* @__PURE__ */ jsx("span", { className: "legal-channel-badge", style: { color: "var(--cursor-primary-text)" }, children: "Official email" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "legal-channel-desc", children: "For general inquiries, editorial questions, partnership or AdSense queries, and formal notices. Contact the project lead directly." }),
          /* @__PURE__ */ jsxs("div", { style: { backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", padding: "10px 14px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }, children: [
            /* @__PURE__ */ jsx("code", { style: { color: "var(--cursor-ink)", fontSize: "13px", fontFamily: "var(--cursor-font-mono)" }, children: "preetiansh16@gmail.com" }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: handleCopyEmail,
                style: { background: "transparent", border: "none", color: copied ? "var(--cursor-primary-text)" : "var(--cursor-ink-subtle)", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontFamily: "var(--cursor-font-mono)" },
                "aria-label": "Copy email address",
                children: copied ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Check, { size: 14, strokeWidth: 1.5 }),
                  " Copied"
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Copy, { size: 14, strokeWidth: 1.5 }),
                  " Copy"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "https://mail.google.com/mail/?view=cm&fs=1&to=preetiansh16@gmail.com&su=[SonicWave%20Inquiry]",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "cursor-button-primary legal-channel-btn",
                style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" },
                children: [
                  /* @__PURE__ */ jsx(Mail, { size: 13, "aria-hidden": "true" }),
                  " Compose in Gmail (Web) ",
                  /* @__PURE__ */ jsx(ExternalLink, { size: 12, "aria-hidden": "true" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "mailto:preetiansh16@gmail.com?subject=[SonicWave%20Inquiry]",
                className: "cursor-button-secondary legal-channel-btn",
                style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "0.82rem" },
                children: "Open in Default Mail App (mailto)"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-contact-channel-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-channel-header", children: [
            /* @__PURE__ */ jsx("div", { className: "legal-channel-icon-wrap", children: /* @__PURE__ */ jsx(GitHubIcon, { size: 20 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "legal-channel-title", children: "GitHub Issue Tracker" }),
              /* @__PURE__ */ jsx("span", { className: "legal-channel-badge", children: "Bug Reports" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "legal-channel-desc", children: "For bug reports, engine extraction failures, Windows installation errors, and feature requests. Please search existing issues before submitting a duplicate report." }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3/issues",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" },
              children: [
                "Open an Issue on GitHub ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 13, "aria-hidden": "true" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-contact-channel-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-channel-header", children: [
            /* @__PURE__ */ jsx("div", { className: "legal-channel-icon-wrap", children: /* @__PURE__ */ jsx(Terminal, { size: 20 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "legal-channel-title", children: "Repository & Documentation" }),
              /* @__PURE__ */ jsx("span", { className: "legal-channel-badge", children: "Knowledge Base" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "legal-channel-desc", children: "Inspect full architecture blueprints, API specifications, development guides, and packaging instructions directly in the project knowledge base." }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" },
              children: [
                "View Repository Docs ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 13, "aria-hidden": "true" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-contact-channel-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-channel-header", children: [
            /* @__PURE__ */ jsx("div", { className: "legal-channel-icon-wrap", children: /* @__PURE__ */ jsx(BookOpen, { size: 16, strokeWidth: 1.5 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "legal-channel-title", children: "About the Project & Team" }),
              /* @__PURE__ */ jsx("span", { className: "legal-channel-badge", children: "Transparency" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "legal-channel-desc", children: "Learn about SonicWave's mission, our open-source philosophy, our ethical standards, and the engineering principles behind our local media engine." }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/about",
              onClick: (e) => {
                e.preventDefault();
                if (onNavigate) onNavigate("about", "/about");
              },
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" },
              children: [
                "Read About Us ",
                /* @__PURE__ */ jsx(ChevronDown, { size: 13, style: { transform: "rotate(-90deg)" }, "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Send an Inquiry Message" }),
      /* @__PURE__ */ jsx("p", { children: "Fill out the form below to initiate an inquiry directly with our engineering team:" }),
      isSubmitted ? /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", style: { borderLeft: "3px solid var(--cursor-semantic-success)" }, children: [
        /* @__PURE__ */ jsxs("h4", { style: { color: "var(--cursor-semantic-success)", display: "flex", alignItems: "center", gap: "8px", margin: 0, fontWeight: 500 }, children: [
          /* @__PURE__ */ jsx(CheckCircle2, { size: 16, strokeWidth: 1.5 }),
          " Thank You for Your Message"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "legal-callout-text", style: { marginTop: "8px" }, children: popupBlocked ? "Your browser blocked the Gmail popup tab. Copy your formatted inquiry or use a fallback option below:" : "Your inquiry has been formatted. If your email composer did not open automatically, choose an option below:" }),
        formError && /* @__PURE__ */ jsx("p", { role: "alert", style: { color: "var(--cursor-semantic-danger)", fontSize: "13px", marginTop: "8px" }, children: formError }),
        /* @__PURE__ */ jsxs("div", { style: { marginTop: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: getInquiryPayload().gmailUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "cursor-button-primary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px" },
              children: [
                /* @__PURE__ */ jsx(Mail, { size: 14, strokeWidth: 1.5 }),
                " Open in Gmail (Web) ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 12, strokeWidth: 1.5 })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: getInquiryPayload().mailtoUrl,
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px" },
              children: "Open Default Mail App"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: handleCopyInquiry,
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer" },
              children: copiedInquiry ? "Inquiry copied" : "Copy Formatted Inquiry"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setIsSubmitted(false);
                setPopupBlocked(false);
              },
              className: "cursor-button-secondary legal-channel-btn",
              style: { display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer" },
              children: "Edit / Send Another"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmitForm, noValidate: true, style: { backgroundColor: "var(--cursor-surface-2)", border: "1px solid var(--cursor-hairline)", borderRadius: "12px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px", color: "var(--cursor-ink)" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { style: { display: "block", fontSize: "13px", color: "var(--cursor-ink-muted)", marginBottom: "6px" }, htmlFor: "contact-name", children: "Your Name" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "contact-name",
                type: "text",
                required: true,
                placeholder: "Alex Morgan",
                value: formState.name,
                onChange: (e) => setFormState({ ...formState, name: e.target.value }),
                style: { width: "100%", padding: "10px 12px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: "8px", color: "var(--cursor-ink)", fontSize: "14px" }
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { style: { display: "block", fontSize: "13px", color: "var(--cursor-ink-muted)", marginBottom: "6px" }, htmlFor: "contact-email", children: "Your Email Address" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "contact-email",
                type: "email",
                required: true,
                placeholder: "alex@example.com",
                value: formState.email,
                onChange: (e) => setFormState({ ...formState, email: e.target.value }),
                style: { width: "100%", padding: "10px 12px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: "8px", color: "var(--cursor-ink)", fontSize: "14px" }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { style: { display: "block", fontSize: "13px", color: "var(--cursor-ink-muted)", marginBottom: "6px" }, htmlFor: "contact-category", children: "Inquiry Subject / Category" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              id: "contact-category",
              value: formState.category,
              onChange: (e) => setFormState({ ...formState, category: e.target.value }),
              style: { width: "100%", padding: "10px 12px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: "8px", color: "var(--cursor-ink)", fontSize: "14px" },
              children: [
                /* @__PURE__ */ jsx("option", { value: "General Inquiry", children: "General Question / Feedback" }),
                /* @__PURE__ */ jsx("option", { value: "Technical Support", children: "Technical Support / Installation Help" }),
                /* @__PURE__ */ jsx("option", { value: "Bug Report", children: "Bug Report / Extraction Failure" }),
                /* @__PURE__ */ jsx("option", { value: "Advertising / AdSense", children: "Advertising & Sponsorship Inquiry" }),
                /* @__PURE__ */ jsx("option", { value: "Copyright / DMCA", children: "Copyright Notice / Legal Concern" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { style: { display: "block", fontSize: "13px", color: "var(--cursor-ink-muted)", marginBottom: "6px" }, htmlFor: "contact-message", children: "Your Message" }),
          /* @__PURE__ */ jsx(
            "textarea",
            {
              id: "contact-message",
              required: true,
              rows: 4,
              placeholder: "Describe your inquiry or issue",
              value: formState.message,
              onChange: (e) => setFormState({ ...formState, message: e.target.value }),
              style: { width: "100%", padding: "10px 12px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: "8px", color: "var(--cursor-ink)", fontSize: "14px", resize: "vertical" }
            }
          )
        ] }),
        formError && /* @__PURE__ */ jsx(
          "div",
          {
            role: "alert",
            style: {
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid rgba(229, 72, 77, 0.4)",
              backgroundColor: "rgba(229, 72, 77, 0.12)",
              color: "var(--cursor-semantic-danger)",
              fontSize: "13px"
            },
            children: formError
          }
        ),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: handleCopyInquiry,
                className: "cursor-button-secondary legal-channel-btn",
                style: { display: "inline-flex", alignItems: "center", gap: "6px", cursor: "pointer" },
                children: copiedInquiry ? "Inquiry copied" : "Copy Formatted Inquiry"
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: getInquiryPayload().mailtoUrl,
                className: "cursor-button-secondary legal-channel-btn",
                style: { display: "inline-flex", alignItems: "center", gap: "6px" },
                children: [
                  /* @__PURE__ */ jsx(Mail, { size: 14, strokeWidth: 1.5 }),
                  " Default Mail App"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "submit",
              className: "cursor-button-primary",
              style: { padding: "10px 20px", fontSize: "14px" },
              children: [
                /* @__PURE__ */ jsx(Send, { size: 14, strokeWidth: 1.5 }),
                " Send via Gmail"
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Immediate Self-Help Troubleshooting" }),
      /* @__PURE__ */ jsx("p", { children: "Before filing an issue, check whether your question is resolved in our verified technical knowledge base below:" }),
      /* @__PURE__ */ jsx("div", { className: "legal-accordion-list", children: TROUBLESHOOTING_GUIDES.map((item) => {
        const isOpen = openGuide === item.id;
        return /* @__PURE__ */ jsxs("div", { className: `legal-accordion-item ${isOpen ? "open" : ""}`, children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "legal-accordion-trigger",
              onClick: () => toggleGuide(item.id),
              "aria-expanded": isOpen,
              children: [
                /* @__PURE__ */ jsx("span", { className: "legal-accordion-title", children: item.title }),
                isOpen ? /* @__PURE__ */ jsx(ChevronUp, { size: 16, "aria-hidden": "true" }) : /* @__PURE__ */ jsx(ChevronDown, { size: 16, "aria-hidden": "true" })
              ]
            }
          ),
          isOpen && /* @__PURE__ */ jsx("div", { className: "legal-accordion-content", children: /* @__PURE__ */ jsx("p", { children: item.content }) })
        ] }, item.id);
      }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. How to Report a Technical Bug" }),
      /* @__PURE__ */ jsx("p", { children: "To help maintainers diagnose and resolve issues swiftly, include the following evidence in your GitHub report:" }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-checklist", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Operating System:" }),
          " e.g., Windows 11 (64-bit), Windows 10 (64-bit)."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Engine Versions:" }),
          " Check the terminal output when running ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          " (e.g., ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp v2026.08.19" }),
          ", ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg 6.1.1" }),
          ")."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Requested Format:" }),
          " Specific format and bitrate (e.g., MP3 320k, MP4 1080p)."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Error Message:" }),
          " Copy and paste the exact terminal or console error message. Never include private authentication credentials or personal tokens."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Formal & Administrative Notices" }),
      /* @__PURE__ */ jsx("p", { children: "For legal inquiries, copyright notices, or security vulnerability disclosures:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-contact-box", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Official Project & Legal Email:" }),
          " ",
          /* @__PURE__ */ jsx("a", { href: "https://mail.google.com/mail/?view=cm&fs=1&to=preetiansh16@gmail.com&su=[SonicWave%20Legal/Security]", target: "_blank", rel: "noopener noreferrer", children: "preetiansh16@gmail.com" })
        ] }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Security & Legal Notices:" }),
          " Inquiries may also be submitted through our GitHub repository issue tracker at ",
          /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3/issues", target: "_blank", rel: "noopener noreferrer", children: "https://github.com/ANShKhare-ux/YTMP3/issues" }),
          " with the label ",
          /* @__PURE__ */ jsx("code", { children: "[Security]" }),
          " or ",
          /* @__PURE__ */ jsx("code", { children: "[Legal]" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "legal-note-text", children: "Note for rights holders: As SonicWave does not host or store files online, requests to remove third-party content must be directed to the third-party platform hosting that media." })
      ] })
    ] })
  ] });
}
const DOCS_TABS = [
  { id: "guides", label: "Engineering Guides", path: "/guides", view: "guides", icon: BookOpen },
  { id: "install", label: "Installation Guide", path: "/install", view: "install", icon: Download },
  { id: "platforms", label: "Platforms & Codecs", path: "/supported-platforms", view: "platforms-guide", icon: Layers },
  { id: "troubleshooting", label: "Troubleshooting", path: "/troubleshooting", view: "troubleshooting", icon: Terminal },
  { id: "changelog", label: "Changelog", path: "/changelog", view: "changelog", icon: History }
];
function DocsLayout({
  activeTab,
  onNavigate,
  children
}) {
  const handleLinkClick = (e, path, view) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view, path);
    } else {
      window.location.href = path;
    }
  };
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState("exe");
  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setDownloadType("exe");
    triggerExeDownload();
    setIsDownloadSuccessOpen(true);
  };
  return /* @__PURE__ */ jsxs("div", { className: "cursor-canvas-root legal-shell", "data-theme": "dark", children: [
    /* @__PURE__ */ jsx("header", { className: "cursor-top-nav", role: "banner", children: /* @__PURE__ */ jsxs("div", { className: "cursor-nav-container", children: [
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/",
          className: "cursor-nav-brand",
          onClick: (e) => handleLinkClick(e, "/", "landing"),
          "aria-label": "SonicWave Home",
          children: [
            /* @__PURE__ */ jsx(BrandLogo, { size: 24 }),
            /* @__PURE__ */ jsx("span", { className: "cursor-brand-title", children: "SonicWave" }),
            /* @__PURE__ */ jsx("span", { className: "cursor-nav-version-badge", children: "Docs" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "cursor-nav-actions", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/",
            className: "cursor-button-secondary cursor-btn-sm",
            onClick: (e) => handleLinkClick(e, "/", "landing"),
            children: [
              /* @__PURE__ */ jsx(ArrowLeft, { size: 14, strokeWidth: 1.5, "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { children: "Back to home" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "cursor-button-primary cursor-nav-download-btn",
            onClick: handleDownload,
            "aria-label": "Download SonicWave for Windows",
            children: [
              /* @__PURE__ */ jsx(WindowsIcon, { size: 14 }),
              /* @__PURE__ */ jsx("span", { className: "cursor-nav-download-text", children: "Download (.exe)" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("main", { id: "main-content", tabIndex: -1, className: "legal-main", role: "main", children: /* @__PURE__ */ jsxs("div", { className: "legal-container", children: [
      /* @__PURE__ */ jsx("nav", { className: "legal-tabs-bar", "aria-label": "Documentation section tabs", children: DOCS_TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return /* @__PURE__ */ jsxs(
          "a",
          {
            href: tab.path,
            className: `legal-tab-item ${isActive ? "active" : ""}`,
            onClick: (e) => handleLinkClick(e, tab.path, tab.view),
            "aria-current": isActive ? "page" : void 0,
            children: [
              /* @__PURE__ */ jsx(Icon, { size: 14, "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("span", { children: tab.label })
            ]
          },
          tab.id
        );
      }) }),
      /* @__PURE__ */ jsx("article", { className: "legal-article", children }),
      /* @__PURE__ */ jsxs("div", { className: "legal-crossnav-grid", children: [
        DOCS_TABS.filter((t) => t.id !== activeTab).slice(0, 3).map((t) => {
          const Icon = t.icon;
          return /* @__PURE__ */ jsxs(
            "a",
            {
              href: t.path,
              className: "legal-crossnav-card",
              onClick: (e) => handleLinkClick(e, t.path, t.view),
              children: [
                /* @__PURE__ */ jsx("div", { className: "legal-crossnav-icon-wrap", children: /* @__PURE__ */ jsx(Icon, { size: 16 }) }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("h4", { className: "legal-crossnav-title", children: t.label }),
                  /* @__PURE__ */ jsx("span", { className: "legal-crossnav-desc", children: "Open resource →" })
                ] })
              ]
            },
            t.id
          );
        }),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/contact",
            className: "legal-crossnav-card",
            onClick: (e) => handleLinkClick(e, "/contact", "contact"),
            children: [
              /* @__PURE__ */ jsx("div", { className: "legal-crossnav-icon-wrap", children: /* @__PURE__ */ jsx(HelpCircle, { size: 16 }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "legal-crossnav-title", children: "Need Technical Help?" }),
                /* @__PURE__ */ jsx("span", { className: "legal-crossnav-desc", children: "Contact support →" })
              ] })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("footer", { className: "legal-footer", role: "contentinfo", children: /* @__PURE__ */ jsxs("div", { className: "legal-footer-container", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-top", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-brand", children: [
          /* @__PURE__ */ jsx("strong", { children: "SonicWave Documentation & Reference" }),
          /* @__PURE__ */ jsx("p", { children: "Windows 64-bit Native Utility • MIT Licensed Open Source" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-footer-links", children: [
          /* @__PURE__ */ jsx("a", { href: "/", onClick: (e) => handleLinkClick(e, "/", "landing"), children: "Home" }),
          /* @__PURE__ */ jsx("a", { href: "/guides", onClick: (e) => handleLinkClick(e, "/guides", "guides"), children: "Guides" }),
          /* @__PURE__ */ jsx("a", { href: "/changelog", onClick: (e) => handleLinkClick(e, "/changelog", "changelog"), children: "Changelog" }),
          /* @__PURE__ */ jsx("a", { href: "/install", onClick: (e) => handleLinkClick(e, "/install", "install"), children: "Installation" }),
          /* @__PURE__ */ jsx("a", { href: "/supported-platforms", onClick: (e) => handleLinkClick(e, "/supported-platforms", "platforms-guide"), children: "Platforms & Formats" }),
          /* @__PURE__ */ jsx("a", { href: "/troubleshooting", onClick: (e) => handleLinkClick(e, "/troubleshooting", "troubleshooting"), children: "Troubleshooting" }),
          /* @__PURE__ */ jsx("a", { href: "/about", onClick: (e) => handleLinkClick(e, "/about", "about"), children: "About" }),
          /* @__PURE__ */ jsx("a", { href: "/privacy", onClick: (e) => handleLinkClick(e, "/privacy", "privacy"), children: "Privacy" }),
          /* @__PURE__ */ jsx("a", { href: "/terms", onClick: (e) => handleLinkClick(e, "/terms", "terms"), children: "Terms" }),
          /* @__PURE__ */ jsx("a", { href: "/copyright-acceptable-use", onClick: (e) => handleLinkClick(e, "/copyright-acceptable-use", "copyright"), children: "Copyright" }),
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => handleLinkClick(e, "/contact", "contact"), children: "Support" }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://github.com/ANShKhare-ux/YTMP3",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "legal-external-link",
              children: [
                "GitHub ",
                /* @__PURE__ */ jsx(ExternalLink, { size: 11, "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-footer-bottom", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " SonicWave Contributors. All documentation open for lawful personal archiving."
        ] }),
        /* @__PURE__ */ jsx("span", { children: "Released under the MIT License." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate,
        downloadType,
        onSwitchType: (type) => setDownloadType(type)
      }
    )
  ] });
}
function InstallGuide({ onNavigate }) {
  const [isDownloadSuccessOpen, setIsDownloadSuccessOpen] = useState(false);
  const [downloadType, setDownloadType] = useState("exe");
  useDocumentMetadata({
    title: "SonicWave Installation Guide : Windows, macOS & Android Setup",
    description: "Step-by-step installation instructions for SonicWave on Windows 11/10, macOS (Apple Silicon & Intel), and Android phones. Learn how to extract packages, launch start scripts, or sideload the standalone APK.",
    canonical: "https://sonicwave.js.org/install"
  });
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "install", onNavigate, children: [
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "WINDOWS 11 & 10 • MACOS • ANDROID • SETUP GUIDE" }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "SonicWave Installation Guide" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Applies to SonicWave v1.0.0+ • Windows, macOS & Android Distributions" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h2", { className: "legal-callout-title", children: "At a Glance: Fast, Zero-Installer Setup" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "SonicWave is distributed as a clean, portable Windows archive that runs locally on your PC. It does not write to the Windows Registry, does not bundle third-party adware, and requires no administrative privileges to extract and run." }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Distribution package:" }),
          " Standalone portable ZIP archive (",
          PACKAGE_SPECS.windowsZip.sizeLabel,
          ") or custom EXE installer (",
          PACKAGE_SPECS.windowsExe.sizeLabel,
          ")."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Self-bootstrapping engine:" }),
          " Automatically verifies and provisions local ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          " and ",
          /* @__PURE__ */ jsx("code", { children: "ffmpeg" }),
          " binaries on first run."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Zero registry pollution:" }),
          " Simply delete the folder when you wish to remove it."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. System Requirements & Prerequisites" }),
      /* @__PURE__ */ jsx("p", { children: "Before running SonicWave, verify that your computer meets the following minimum and recommended hardware specifications:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Monitor, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "Operating System" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Windows:" }),
            " Windows 11 (64-bit), Windows 10 (64-bit, Version 1903 or later).",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("strong", { children: "macOS:" }),
            " macOS 12+ Monterey, Ventura, Sonoma, Sequoia (Apple Silicon M1/M2/M3/M4 & Intel x64).",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("strong", { children: "Android:" }),
            " Android 8.0 (Oreo) or later — standalone, no PC required.",
            /* @__PURE__ */ jsx("br", {}),
            "32-bit (x86) legacy Windows editions are not supported."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Cpu, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "Hardware & Memory" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { children: "RAM:" }),
            " 512 MB minimum, 2 GB recommended during active 16-stream parallel conversions.",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("strong", { children: "Storage:" }),
            " 250 MB free disk space for engine binaries and temporary media buffers."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Terminal, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "Node.js Runtime" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Required:" }),
            " Node.js v18.0.0 or later (Node.js v20 LTS recommended).",
            /* @__PURE__ */ jsx("br", {}),
            "Verify your installation by running ",
            /* @__PURE__ */ jsx("code", { children: "node --version" }),
            " in PowerShell or Command Prompt."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(HardDrive, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "Network & Firewalls" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Standard broadband internet connection. Local communication between client and server occurs on loopback ports ",
            /* @__PURE__ */ jsx("code", { children: "3001" }),
            " and ",
            /* @__PURE__ */ jsx("code", { children: "5173" }),
            " without exposing ports to public networks."
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Step-by-Step Installation Walkthrough" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Choose your preferred installation method below. We recommend the ",
        /* @__PURE__ */ jsx("strong", { children: "Custom Frameless GUI Installer (.exe)" }),
        " for the full native Windows experience with desktop shortcuts and automatic uninstaller support."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-card-box", style: { marginBottom: 24, border: "1px solid var(--cursor-primary)" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }, children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ jsx("span", { style: { color: "var(--cursor-primary-text)", fontFamily: "var(--cursor-font-mono)", fontSize: 12, fontWeight: 500 }, children: "Recommended" }),
            /* @__PURE__ */ jsx("h3", { style: { margin: 0, fontSize: 16 }, children: "Method 1: Custom Native GUI Installer (.exe)" })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/SonicWave-Custom-Installer.exe",
              download: "SonicWave-Custom-Installer.exe",
              className: "cursor-button-primary",
              onClick: (e) => {
                e.preventDefault();
                setDownloadType("exe");
                triggerExeDownload();
                setIsDownloadSuccessOpen(true);
              },
              children: [
                /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5 }),
                " Download Windows Native Installer (.exe)"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("p", { style: { margin: "0 0 10px", fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: "A standalone Spotify-styled frameless GUI installer that copies the pre-packaged media engine, registers desktop and Start Menu shortcuts, and integrates with Windows Settings." }),
        /* @__PURE__ */ jsxs("ol", { style: { margin: "0 0 0 18px", padding: 0, fontSize: 13.5, lineHeight: 1.8 }, children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Download & Run:" }),
            " Double-click ",
            /* @__PURE__ */ jsx("code", { children: "SonicWave-Custom-Installer.exe" }),
            " from your Downloads folder."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Configure Preferences:" }),
            " Choose your install path (default: ",
            /* @__PURE__ */ jsx("code", { children: "AppData\\Local\\Programs\\SonicWave" }),
            ") and toggle shortcut preferences."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Install:" }),
            " Click ",
            /* @__PURE__ */ jsx("strong", { children: "Install SonicWave" }),
            ". The installer provisions the full media engine in seconds."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Launch:" }),
            " Click ",
            /* @__PURE__ */ jsx("strong", { children: "Launch SonicWave Now" }),
            " to open the true native window application."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { style: { fontSize: 15, marginTop: 16 }, children: "Method 2: Standalone Portable ZIP Package (.zip)" }),
      /* @__PURE__ */ jsx("p", { style: { fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: "Best for USB drives, offline portable use, or running without installation:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Step 1: Download the Portable Package" }),
          /* @__PURE__ */ jsx("br", {}),
          "Download the latest release ZIP directly from the official verified domain:",
          /* @__PURE__ */ jsx("div", { style: { margin: "10px 0 16px" }, children: /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/SonicWave-v1.0.0-Windows.zip",
              download: "SonicWave-v1.0.0-Windows.zip",
              className: "cursor-button-secondary",
              style: { display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 13 },
              onClick: (e) => {
                e.preventDefault();
                setDownloadType("zip");
                triggerZipDownload();
                setIsDownloadSuccessOpen(true);
              },
              children: [
                /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5 }),
                " Download SonicWave v1.0.0 for Windows (.zip) — ",
                PACKAGE_SPECS.windowsZip.sizeLabel
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Step 2: Extract the ZIP Archive" }),
          /* @__PURE__ */ jsx("br", {}),
          "Right-click ",
          /* @__PURE__ */ jsx("code", { children: "SonicWave-v1.0.0-Windows.zip" }),
          " in your Downloads folder and select ",
          /* @__PURE__ */ jsx("strong", { children: "Extract All..." }),
          ". Choose a permanent location on your PC, such as ",
          /* @__PURE__ */ jsx("code", { children: "C:\\SonicWave" }),
          " or your personal Documents / Desktop folder."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Step 3: Launch via start.bat" }),
          /* @__PURE__ */ jsx("br", {}),
          "Open the extracted folder and double-click ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          ". This batch launcher performs the following automated tasks:",
          /* @__PURE__ */ jsxs("ul", { children: [
            /* @__PURE__ */ jsx("li", { children: "Checks for a valid Node.js and npm environment on your machine." }),
            /* @__PURE__ */ jsx("li", { children: "Installs necessary dependencies if first launched." }),
            /* @__PURE__ */ jsxs("li", { children: [
              "Calls ",
              /* @__PURE__ */ jsx("code", { children: "server/binManager.js" }),
              " to locate or automatically fetch the official ",
              /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
              " and ",
              /* @__PURE__ */ jsx("code", { children: "ffmpeg" }),
              " executables."
            ] }),
            /* @__PURE__ */ jsx("li", { children: "Launches the local conversion server (port 3001) and application interface (port 5173)." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Step 4: Start Converting & Listening" }),
          /* @__PURE__ */ jsx("br", {}),
          "Your default web browser will automatically open to ",
          /* @__PURE__ */ jsx("code", { children: "http://localhost:5173" }),
          ". Paste any supported media link, pick your format (such as 320 kbps MP3 or 1080p MP4), and convert immediately."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-card-box", style: { marginTop: 24, border: "1px solid var(--cursor-hairline-strong)" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }, children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ jsx("span", { style: { color: "var(--cursor-ink-subtle)", fontFamily: "var(--cursor-font-mono)", fontSize: 12 }, children: "macOS" }),
            /* @__PURE__ */ jsx("h3", { style: { margin: 0, fontSize: 16 }, children: "Method 3: macOS Standalone Package (.zip with start.sh)" })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/SonicWave-v1.0.0-macOS.zip",
              download: "SonicWave-v1.0.0-macOS.zip",
              className: "cursor-button-secondary",
              onClick: (e) => {
                e.preventDefault();
                setDownloadType("mac");
                triggerMacZipDownload();
                setIsDownloadSuccessOpen(true);
              },
              children: [
                /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5 }),
                " Download SonicWave for macOS (.zip) — ",
                PACKAGE_SPECS.macZip.sizeLabel
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("p", { style: { margin: "0 0 10px", fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: "Fully compatible with Apple Silicon (M1/M2/M3/M4) and Intel Macs running macOS Monterey, Ventura, Sonoma, or Sequoia." }),
        /* @__PURE__ */ jsxs("ol", { style: { margin: "0 0 0 18px", padding: 0, fontSize: 13.5, lineHeight: 1.8 }, children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Download & Unzip:" }),
            " Download ",
            /* @__PURE__ */ jsx("code", { children: "SonicWave-v1.0.0-macOS.zip" }),
            " and double-click to unzip it into your Applications or user folder."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Open Terminal:" }),
            " Right-click the extracted ",
            /* @__PURE__ */ jsx("code", { children: "SonicWave" }),
            " folder and select ",
            /* @__PURE__ */ jsx("strong", { children: "New Terminal at Folder" }),
            " (or navigate with ",
            /* @__PURE__ */ jsx("code", { children: "cd ~/Downloads/SonicWave" }),
            ")."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Launch start.sh:" }),
            " Make the script executable and launch by running:",
            /* @__PURE__ */ jsx("div", { style: { margin: "8px 0", padding: "12px 16px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: 8, fontFamily: "var(--cursor-font-mono)", fontSize: 13, color: "var(--cursor-ink)" }, children: "chmod +x start.sh && ./start.sh" }),
            "The launcher verifies Node.js, auto-provisions yt-dlp & FFmpeg for macOS, and launches the interface."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Convert & Enjoy:" }),
            " SonicWave will open in your browser or native window at ",
            /* @__PURE__ */ jsx("code", { children: "http://localhost:5173" }),
            "."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-card-box", style: { marginTop: 24, border: "1px solid var(--cursor-hairline-strong)" }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }, children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ jsx("span", { style: { color: "var(--cursor-ink-subtle)", fontFamily: "var(--cursor-font-mono)", fontSize: 12 }, children: "Android" }),
            /* @__PURE__ */ jsx("h3", { style: { margin: 0, fontSize: 16 }, children: "Method 4: Android Standalone App (.apk)" })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/SonicWave.apk",
              download: "SonicWave.apk",
              className: "cursor-button-primary",
              onClick: (e) => {
                e.preventDefault();
                setDownloadType("apk");
                triggerApkDownload();
                setIsDownloadSuccessOpen(true);
              },
              children: [
                /* @__PURE__ */ jsx(Download, { size: 14, strokeWidth: 1.5 }),
                " Download SonicWave for Android (.apk) — ",
                PACKAGE_SPECS.androidApk.sizeLabel
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("p", { style: { margin: "0 0 10px", fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
          "100% on-device conversion engine for Android smartphones and tablets (Android 8.0+). Embeds ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
          ", ",
          /* @__PURE__ */ jsx("code", { children: "FFmpeg" }),
          ", and ",
          /* @__PURE__ */ jsx("code", { children: "aria2c" }),
          " directly on your phone — no PC, no server, and no cloud conversion queues required."
        ] }),
        /* @__PURE__ */ jsxs("ol", { style: { margin: "0 0 0 18px", padding: 0, fontSize: 13.5, lineHeight: 1.8 }, children: [
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Download APK:" }),
            " Tap the download button above directly on your Android phone to save ",
            /* @__PURE__ */ jsx("code", { children: "SonicWave.apk" }),
            "."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Enable Unknown Apps:" }),
            ' When opening the APK, if Android displays "For your security, your phone is not allowed to install unknown apps from this source", tap ',
            /* @__PURE__ */ jsx("strong", { children: "Settings" }),
            " and toggle on ",
            /* @__PURE__ */ jsx("strong", { children: "Allow from this source" }),
            "."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Install:" }),
            " Tap ",
            /* @__PURE__ */ jsx("strong", { children: "Install" }),
            " on the package installer prompt."
          ] }),
          /* @__PURE__ */ jsxs("li", { children: [
            /* @__PURE__ */ jsx("strong", { children: "Convert via URL or Share Sheet:" }),
            " Open SonicWave to paste links directly, or tap ",
            /* @__PURE__ */ jsx("strong", { children: "Share" }),
            " inside the official YouTube, Instagram, or TikTok apps and select ",
            /* @__PURE__ */ jsx("strong", { children: "SonicWave" }),
            " to trigger one-tap conversions straight into your phone's ",
            /* @__PURE__ */ jsx("code", { children: "Downloads/SonicWave/" }),
            " folder."
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Resolving Windows SmartScreen & macOS Gatekeeper" }),
      /* @__PURE__ */ jsx("p", { children: "When launching SonicWave for the first time, your operating system may display a security verification prompt:" }),
      /* @__PURE__ */ jsx("h3", { style: { fontSize: 15, marginTop: 16 }, children: "Windows Defender SmartScreen (“Windows protected your PC”)" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "When double-clicking ",
        /* @__PURE__ */ jsx("code", { children: "start.bat" }),
        " or running binaries for the first time on Windows 10 or 11, you may encounter a blue Microsoft Defender SmartScreen popup stating:"
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, color: "var(--cursor-primary-text)", fontWeight: 500, marginBottom: 8 }, children: [
          /* @__PURE__ */ jsx(AlertTriangle, { size: 16, strokeWidth: 1.5 }),
          /* @__PURE__ */ jsx("span", { children: "Why Does Windows Show This Prompt?" })
        ] }),
        /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)", lineHeight: 1.6 }, children: [
          "Microsoft Defender SmartScreen displays this notification for any newly released open-source application that has not paid hundreds of dollars annually for a commercial Microsoft code-signing certificate. It does ",
          /* @__PURE__ */ jsx("strong", { children: "not" }),
          " mean the software contains malware. SonicWave is 100% open source under the MIT License and contains zero telemetry or hidden payloads."
        ] })
      ] }),
      /* @__PURE__ */ jsx("h4", { children: "How to Proceed Safely on Windows in 2 Clicks:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "On the blue “Windows protected your PC” dialog, click the small underline link labeled ",
          /* @__PURE__ */ jsx("strong", { children: "“More info”" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "A new button labeled ",
          /* @__PURE__ */ jsx("strong", { children: "“Run anyway”" }),
          " will appear in the bottom-right corner. Click it to launch the application."
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { style: { fontSize: 15, marginTop: 24 }, children: "macOS Gatekeeper (“Unidentified Developer” or “App cannot be opened”)" }),
      /* @__PURE__ */ jsx("p", { children: "On macOS, Apple Gatekeeper may notify you that the script or binary was downloaded from the internet:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Quick Finder Bypass:" }),
          " In Finder, right-click (or Control-click) ",
          /* @__PURE__ */ jsx("code", { children: "start.sh" }),
          " and choose ",
          /* @__PURE__ */ jsx("strong", { children: "Open" }),
          ". When macOS prompts with “Are you sure you want to open it?”, click ",
          /* @__PURE__ */ jsx("strong", { children: "Open" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Terminal Command:" }),
          " Alternatively, run this single terminal command to remove the quarantine flag:",
          /* @__PURE__ */ jsx("div", { style: { margin: "8px 0", padding: "12px 16px", backgroundColor: "var(--cursor-canvas-deep)", border: "1px solid var(--cursor-hairline)", borderRadius: 8, fontFamily: "var(--cursor-font-mono)", fontSize: 13, color: "var(--cursor-ink)" }, children: "xattr -d com.apple.quarantine start.sh" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { style: { fontSize: 15, marginTop: 24 }, children: "Android Play Protect & Unknown Apps Sideloading" }),
      /* @__PURE__ */ jsx("p", { children: "Because SonicWave for Android is distributed as an independent open-source APK without Google Play Store tracking:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Install Unknown Apps Prompt:" }),
          " When opening ",
          /* @__PURE__ */ jsx("code", { children: "SonicWave.apk" }),
          ", if Android prompts “For your security, your phone is not allowed to install unknown apps from this source”, tap ",
          /* @__PURE__ */ jsx("strong", { children: "Settings" }),
          " and toggle on ",
          /* @__PURE__ */ jsx("strong", { children: "Allow from this source" }),
          " for Chrome, Brave, or your Files app."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Google Play Protect Notice:" }),
          " If Google Play Protect displays “Unrecognized app”, tap ",
          /* @__PURE__ */ jsx("strong", { children: "More details" }),
          " → ",
          /* @__PURE__ */ jsx("strong", { children: "Install anyway" }),
          ". The SonicWave Android app is open-source, contains zero in-app ads, and never uploads your personal data or downloaded media."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Your operating system remembers this approval, so you will not be prompted again on future launches. You can also independently inspect the full source code on our public ",
        /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3", target: "_blank", rel: "noopener noreferrer", children: "GitHub repository" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Portable USB Flash Drive Workflow" }),
      /* @__PURE__ */ jsx("p", { children: "Because SonicWave operates entirely self-contained without system installation hooks, you can run it directly from a removable USB flash drive or external solid-state drive:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Extract the contents of ",
          /* @__PURE__ */ jsx("code", { children: "SonicWave-v1.0.0-Windows.zip" }),
          " directly onto your USB flash drive (e.g., ",
          /* @__PURE__ */ jsx("code", { children: "E:\\SonicWave" }),
          ")."
        ] }),
        /* @__PURE__ */ jsx("li", { children: "Plug the USB drive into any 64-bit Windows computer with Node.js installed." }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Double-click ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          " directly from the flash drive. All temporary download buffers and conversion history remain on your flash drive, leaving zero traces on the host computer."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Creating Desktop & Taskbar Shortcuts" }),
      /* @__PURE__ */ jsx("p", { children: "To access SonicWave conveniently from your Windows desktop or Start menu:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Open your extracted ",
          /* @__PURE__ */ jsx("code", { children: "SonicWave" }),
          " directory."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Right-click ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          " and select ",
          /* @__PURE__ */ jsx("strong", { children: "Show more options → Send to → Desktop (create shortcut)" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Right-click the newly created desktop shortcut, select ",
          /* @__PURE__ */ jsx("strong", { children: "Properties" }),
          ", and click ",
          /* @__PURE__ */ jsx("strong", { children: "Change Icon..." }),
          " to link to ",
          /* @__PURE__ */ jsx("code", { children: "favicon.ico" }),
          " inside the package."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Rename the shortcut to ",
          /* @__PURE__ */ jsx("strong", { children: "SonicWave" }),
          " for a clean desktop launcher experience."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Clean Uninstallation" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Unlike conventional software that clutters your Windows Registry or leaves hidden services in ",
        /* @__PURE__ */ jsx("code", { children: "AppData\\Local" }),
        ", removing SonicWave takes exactly one step:"
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Delete the extracted ",
        /* @__PURE__ */ jsx("code", { children: "SonicWave" }),
        " directory from your drive. That is all. Zero registry entries, zero background services, and zero tracking tokens remain behind."
      ] })
    ] }),
    /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Install and Launch SonicWave on Windows 11 and 10",
        "description": "Step-by-step instructions to download, extract, and run SonicWave portable media downloader for Windows.",
        "totalTime": "PT1M",
        "tool": [
          { "@type": "HowToTool", "name": "Windows 10 or 11 (64-bit)" },
          { "@type": "HowToTool", "name": "Node.js v18+" }
        ],
        "step": [
          {
            "@type": "HowToStep",
            "name": "Download the Portable ZIP",
            "text": "Download SonicWave-v1.0.0-Windows.zip from the official website.",
            "url": "https://sonicwave.js.org/install#step1"
          },
          {
            "@type": "HowToStep",
            "name": "Extract Archive",
            "text": "Right-click the ZIP and extract files to a chosen directory like C:\\SonicWave.",
            "url": "https://sonicwave.js.org/install#step2"
          },
          {
            "@type": "HowToStep",
            "name": "Launch start.bat",
            "text": "Double click start.bat to bootstrap yt-dlp and FFmpeg and launch local servers.",
            "url": "https://sonicwave.js.org/install#step3"
          },
          {
            "@type": "HowToStep",
            "name": "Start Converting",
            "text": "Open your browser to http://localhost:5173 to convert and audition media.",
            "url": "https://sonicwave.js.org/install#step4"
          }
        ]
      })
    } }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadSuccessOpen,
        onClose: () => setIsDownloadSuccessOpen(false),
        onNavigate,
        downloadType,
        onSwitchType: (type) => setDownloadType(type)
      }
    )
  ] });
}
function SupportedPlatforms({ onNavigate }) {
  useDocumentMetadata({
    title: "Supported Platforms & Media Formats : SonicWave Audio & Video Specs",
    description: "Technical guide to supported platforms (YouTube, SoundCloud, TikTok, Instagram, and 1,000+ sources), 320 kbps MP3, FLAC, WAV, AAC, and 1080p MP4 specs in SonicWave.",
    canonical: "https://sonicwave.js.org/supported-platforms"
  });
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "platforms", onNavigate, children: [
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "CODEC MATRIX • SPECIFICATIONS • PLATFORMS" }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Supported Platforms & Format Specifications" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Technical Reference for SonicWave v1.0.0 • Local FFmpeg 6.1.1 & yt-dlp Engine" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h2", { className: "legal-callout-title", children: "Architectural Summary: Lossless Extraction & Local Multiplexing" }),
      /* @__PURE__ */ jsxs("p", { className: "legal-callout-text", children: [
        "SonicWave bypasses cloud server bottlenecks by running the media extraction and transcode pipeline locally on your machine. All audio encoding is performed by an embedded FFmpeg binary using ",
        /* @__PURE__ */ jsx("code", { children: "libmp3lame" }),
        ", ",
        /* @__PURE__ */ jsx("code", { children: "flac" }),
        ", and native stream copy demuxers."
      ] }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Audio formats:" }),
          " MP3 (128k to 320k CBR/VBR), AAC (M4A stream copy), Lossless FLAC, and Uncompressed WAV."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Video formats:" }),
          " MP4 in 1080p Full HD, 720p HD, and 480p SD with stereo AAC/MP3 multiplexing."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "ID3 Metadata:" }),
          " Automated embedding of track title, artist name, and high-resolution album cover art."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Platform coverage:" }),
          " Over 1,000 websites supported via modular upstream extraction rules."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Audio Codec & Bitrate Specifications" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave provides four dedicated audio conversion profiles to balance between universal hardware compatibility, processing speed, and acoustic fidelity:" }),
      /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", margin: "20px 0" }, children: /* @__PURE__ */ jsxs("table", { className: "legal-table", style: { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13.5 }, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline-strong)", color: "var(--cursor-ink)" }, children: [
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Format" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Bitrate Options" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Encoding Method" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Metadata & Cover Art" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Best For" })
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "MP3 (.mp3)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "320k, 256k, 192k, 128k" }),
            /* @__PURE__ */ jsxs("td", { style: { padding: "12px 14px" }, children: [
              "FFmpeg ",
              /* @__PURE__ */ jsx("code", { children: "libmp3lame" }),
              " (CBR/VBR)"
            ] }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-semantic-success)" }, children: "ID3v2.4 + High-Res Cover" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Universal playback on car stereos, MP3 players, and mobile apps." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "M4A / AAC (.m4a)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Source Native (~128k - 256k)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Direct Stream Copy (0% recompression loss)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-semantic-success)" }, children: "MPEG-4 Metadata + Artwork" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Apple Music, iOS, iTunes, and instant near-zero conversion time." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "FLAC (.flac)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Variable (Lossless compression)" }),
            /* @__PURE__ */ jsxs("td", { style: { padding: "12px 14px" }, children: [
              "FFmpeg ",
              /* @__PURE__ */ jsx("code", { children: "flac" }),
              " encoder"
            ] }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-semantic-success)" }, children: "Vorbis Comments + Cover Art" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Archival storage, audiophile playback, and DAW editing." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "WAV (.wav)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "1411 kbps (16-bit / 44.1 kHz)" }),
            /* @__PURE__ */ jsxs("td", { style: { padding: "12px 14px" }, children: [
              "Uncompressed Linear PCM (",
              /* @__PURE__ */ jsx("code", { children: "pcm_s16le" }),
              ")"
            ] }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-ink-subtle)" }, children: "RIFF INFO Tags (Basic)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "DJ mixing, Ableton/FL Studio production, sound editing." })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Video Demuxing & Multiplexing Specifications" }),
      /* @__PURE__ */ jsx("p", { children: "Unlike simple downloaders that grab low-quality 720p streams with embedded low-bitrate audio, SonicWave uses local FFmpeg to independently pull the highest available video stream and the highest available audio stream, multiplexing them into a clean container:" }),
      /* @__PURE__ */ jsxs("div", { className: "legal-grid-two", children: [
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Video, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "1080p Full HD MP4" })
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            "Extracts 1920×1080 AVC/H.264 or VP9 video track, merges with highest bitrate audio stream into an MP4 container, and optimizes the file with the ",
            /* @__PURE__ */ jsx("code", { children: "faststart" }),
            " flag for instant seeking."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
          /* @__PURE__ */ jsxs("div", { className: "legal-card-icon-title", children: [
            /* @__PURE__ */ jsx(Video, { size: 18, className: "legal-card-icon" }),
            /* @__PURE__ */ jsx("h3", { children: "720p HD & 480p SD MP4" })
          ] }),
          /* @__PURE__ */ jsx("p", { children: "Lightweight video options optimized for mobile storage, older laptops, and faster download speeds while retaining crisp stereo sound." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Platform Compatibility Matrix" }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave powers media extraction via a modular engine supporting over 1,000 domains. Here is the verified capability breakdown for the most widely used platforms:" }),
      /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", margin: "20px 0" }, children: /* @__PURE__ */ jsxs("table", { className: "legal-table", style: { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13.5 }, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline-strong)", color: "var(--cursor-ink)" }, children: [
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Platform" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Content Types" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Audio Output" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Video Output" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Key Capabilities" })
        ] }) }),
        /* @__PURE__ */ jsxs("tbody", { children: [
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "YouTube" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Videos, Shorts, Premieres, Music" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3 (up to 320k), M4A, FLAC, WAV" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4 (1080p, 720p, 480p)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "16-stream parallel acceleration, automated thumbnail artwork." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "SoundCloud" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Tracks, DJ Sets, Podcasts" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3 (320k, 256k), M4A, WAV" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Audio Only" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Full waveform preview, uploader tagging, album art injection." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "Instagram" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Reels, Public Video Posts" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3, M4A" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4 HD" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Clean video demuxing without watermark compression." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "TikTok" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Public Video Clips, Sounds" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3 (Original Audio)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4 Clean Video" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Audio stem isolation and high-resolution video stream copy." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "Twitter / X" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Clips, Broadcasts, Spaces" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3, M4A" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4 HD" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Dynamic m3u8 playlist stream assembly into single file." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "Reddit" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "v.redd.it Hosted Media" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP3, M4A" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4 Multiplex" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Solves Reddit's split DASH audio-video stream separation." })
          ] }),
          /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: "Other (1,000+)" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Bandcamp, Twitch, Vimeo, Bilibili" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "All Supported Formats" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "MP4" }),
            /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px" }, children: "Native upstream yt-dlp extractor support." })
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Technical Deep-Dive: Transcoding vs. Stream Copy" }),
      /* @__PURE__ */ jsx("p", { children: "We believe in complete transparency regarding digital audio quality:" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Most contemporary video streaming platforms store their source audio natively in lossy AAC or Opus containers (typically between 128 kbps and 160 kbps). When you select ",
        /* @__PURE__ */ jsx("strong", { children: "MP3 (320 kbps)" }),
        " in SonicWave, our embedded FFmpeg engine decodes the source stream and transcodes it into a pristine 320 kbps CBR MP3 file. This guarantees maximum bitrate allocation and prevents any additional compression degradation."
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "However, transcoding cannot restore acoustic frequencies that were never present in the original broadcast. If your objective is ",
        /* @__PURE__ */ jsx("strong", { children: "100% bit-for-bit un-recompressed speed" }),
        ", choose ",
        /* @__PURE__ */ jsx("strong", { children: "M4A" }),
        " (which performs an instant direct stream copy in under 1 second) or ",
        /* @__PURE__ */ jsx("strong", { children: "FLAC" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. 1-Click Engine Updates (Ctrl+K)" }),
      /* @__PURE__ */ jsx("p", { children: "Streaming platforms regularly modify their player JavaScript, cipher algorithms, and token handshakes. When this occurs, conventional converters fail." }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave solves this with an integrated upstream updater:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Press ",
          /* @__PURE__ */ jsx("code", { children: "Ctrl+K" }),
          " (or ",
          /* @__PURE__ */ jsx("code", { children: "Cmd+K" }),
          ") anywhere in the application to summon the Command Palette."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Select ",
          /* @__PURE__ */ jsx("strong", { children: "“Update Engine (yt-dlp)”" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("li", { children: "SonicWave will pull the newest extraction definitions directly from the official upstream repository and hot-reload within seconds without requiring a reinstall." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Lawful Archiving & Acceptable Use" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "SonicWave is engineered as an open-source tool for lawful personal archiving, educational research, offline backup of user-owned original content, and creative media analysis. Users must ensure that their media downloads comply with applicable copyright laws and platform terms of service. For complete details, review our ",
        /* @__PURE__ */ jsx("a", { href: "/copyright-acceptable-use", onClick: (e) => {
          e.preventDefault();
          onNavigate("copyright", "/copyright-acceptable-use");
        }, children: "Copyright & Acceptable Use Policy" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "SonicWave Supported Media Platforms and Format Specifications",
        "description": "Detailed specifications for audio bitrates (320 kbps MP3, FLAC, WAV, AAC), 1080p MP4 demuxing, and 1,000+ supported media sources in SonicWave.",
        "author": {
          "@type": "Organization",
          "name": "SonicWave Contributors"
        },
        "publisher": {
          "@type": "Organization",
          "name": "SonicWave",
          "url": "https://sonicwave.js.org/"
        },
        "datePublished": "2026-10-28",
        "dateModified": "2026-10-28"
      })
    } })
  ] });
}
function TroubleshootingGuide({ onNavigate }) {
  useDocumentMetadata({
    title: "SonicWave Troubleshooting & Diagnostic Guide : Fix Common Issues",
    description: "Diagnose and resolve common issues in SonicWave for Windows and Android, including SmartScreen popups, Android APK sideloading permissions, extraction timeouts, and FFmpeg binary checks.",
    canonical: "https://sonicwave.js.org/troubleshooting"
  });
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "troubleshooting", onNavigate, children: [
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "DIAGNOSTIC GUIDE • ERROR RESOLUTION • FAQ" }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "SonicWave Troubleshooting Guide" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Diagnostic Procedures for SonicWave on Windows 10 & 11 (64-Bit) and Android (8.0+)" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h2", { className: "legal-callout-title", children: "Fast Diagnostic Overview" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", children: "Because SonicWave operates 100% locally on your machine, you never have to deal with cloud queue lockouts, server downtime, or hidden conversion quotas. When an error occurs, it is almost always due to an outdated extraction rule or a Windows local permission prompt." }),
      /* @__PURE__ */ jsxs("ul", { className: "legal-summary-points", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Most common fix (90% of extraction issues):" }),
          " Update the upstream extraction engine via ",
          /* @__PURE__ */ jsx("code", { children: "Ctrl+K → Update Engine (yt-dlp)" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Local execution logs:" }),
          " Inspect the live terminal console where ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          " is running for real-time error messages."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Direct support:" }),
          " If an issue persists, submit a report via our ",
          /* @__PURE__ */ jsx("a", { href: "/contact", onClick: (e) => {
            e.preventDefault();
            onNavigate("contact", "/contact");
          }, children: "Support Channel" }),
          " or GitHub Issues."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. “Windows protected your PC” (Microsoft Defender SmartScreen)" }),
      /* @__PURE__ */ jsx("div", { className: "legal-callout-card", children: /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Symptom:" }),
        " A blue dialog appears when double-clicking ",
        /* @__PURE__ */ jsx("code", { children: "start.bat" }),
        " or launching binaries on Windows 10 or Windows 11."
      ] }) }),
      /* @__PURE__ */ jsxs("p", { children: [
        /* @__PURE__ */ jsx("strong", { children: "Why this happens:" }),
        " Microsoft Defender SmartScreen flags any newly released or independent open-source executable that does not possess an expensive commercial EV (Extended Validation) code-signing certificate. It is a reputation warning, not a virus notification."
      ] }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { children: "Step-by-Step Resolution:" }) }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Click the small underlined ",
          /* @__PURE__ */ jsx("strong", { children: "“More info”" }),
          " link directly below the warning text."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Click the ",
          /* @__PURE__ */ jsx("strong", { children: "“Run anyway”" }),
          " button that appears in the bottom right corner."
        ] }),
        /* @__PURE__ */ jsx("li", { children: "Windows caches your permission, and the application will start without further prompts." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. “Extraction Failed” or “Sign in to confirm you're not a bot”" }),
      /* @__PURE__ */ jsx("div", { className: "legal-callout-card", style: { borderLeftColor: "var(--cursor-semantic-danger)" }, children: /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Symptom:" }),
        " Pasting a media link results in an immediate red error stating extraction failed, or the console shows ",
        /* @__PURE__ */ jsx("code", { children: "HTTP 403 Forbidden" }),
        " or ",
        /* @__PURE__ */ jsx("code", { children: "Sign in to confirm you're not a bot" }),
        "."
      ] }) }),
      /* @__PURE__ */ jsx("h3", { children: "Resolution A: Perform a 1-Click Engine Update (Recommended)" }),
      /* @__PURE__ */ jsx("p", { children: "Major video platforms regularly update their video delivery token handshakes. When this occurs, upstream definitions must be refreshed:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Press ",
          /* @__PURE__ */ jsx("code", { children: "Ctrl+K" }),
          " in the SonicWave web interface."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Select ",
          /* @__PURE__ */ jsx("strong", { children: "“Update Engine (yt-dlp)”" }),
          "."
        ] }),
        /* @__PURE__ */ jsx("li", { children: "Wait 5–10 seconds for the binary updater to download the newest rules from the official repository." }),
        /* @__PURE__ */ jsx("li", { children: "Retry your conversion." })
      ] }),
      /* @__PURE__ */ jsx("h3", { children: "Resolution B: Use an Authenticated cookies.txt File" }),
      /* @__PURE__ */ jsx("p", { children: "For age-restricted videos, private playlists, or platforms with strict IP bot-checks, export your browser session cookies using an open-source extension (such as “Get cookies.txt LOCALLY”) and save the file to:" }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("code", { children: "server/cookies.txt" }) }),
      /* @__PURE__ */ jsx("p", { children: "SonicWave will automatically detect and attach this file to authenticate your local requests safely. Your cookies never leave your computer." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Local FFmpeg or yt-dlp Binary Missing or Corrupt" }),
      /* @__PURE__ */ jsx("div", { className: "legal-callout-card", children: /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Symptom:" }),
        " The terminal reports ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp not found" }),
        " or ",
        /* @__PURE__ */ jsx("code", { children: "ffmpeg conversion failed: spawn ENOENT" }),
        "."
      ] }) }),
      /* @__PURE__ */ jsxs("p", { children: [
        "SonicWave includes a built-in binary manager (",
        /* @__PURE__ */ jsx("code", { children: "server/binManager.js" }),
        ") that automatically provisions required binaries upon launching ",
        /* @__PURE__ */ jsx("code", { children: "start.bat" }),
        ". If an aggressive antivirus removed the files or your internet dropped during initial bootstrap:"
      ] }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          "Check that the directory ",
          /* @__PURE__ */ jsx("code", { children: "server/bin/" }),
          " exists in your extracted folder."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Manually download the latest ",
          /* @__PURE__ */ jsx("code", { children: "yt-dlp.exe" }),
          " from the official repository (",
          /* @__PURE__ */ jsx("a", { href: "https://github.com/yt-dlp/yt-dlp/releases", target: "_blank", rel: "noopener noreferrer", children: "github.com/yt-dlp/yt-dlp" }),
          ") and place it in ",
          /* @__PURE__ */ jsx("code", { children: "server/bin/yt-dlp.exe" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Download the Windows essentials build of ",
          /* @__PURE__ */ jsx("code", { children: "ffmpeg.exe" }),
          " from ",
          /* @__PURE__ */ jsx("a", { href: "https://gyan.dev/ffmpeg/builds/", target: "_blank", rel: "noopener noreferrer", children: "gyan.dev/ffmpeg" }),
          " and place it in ",
          /* @__PURE__ */ jsx("code", { children: "server/bin/ffmpeg.exe" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Relaunch ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          ". The software will detect the verified executables immediately."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Port Conflict (“EADDRINUSE: address already in use :::3001”)" }),
      /* @__PURE__ */ jsx("div", { className: "legal-callout-card", children: /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Symptom:" }),
        " The terminal window closes immediately upon launch or prints ",
        /* @__PURE__ */ jsx("code", { children: "Error: listen EADDRINUSE: address already in use :::3001" }),
        "."
      ] }) }),
      /* @__PURE__ */ jsx("p", { children: "This indicates that a previous instance of SonicWave or another background Node.js service is still listening on port 3001." }),
      /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("strong", { children: "How to Clear Stranded Node Processes in PowerShell:" }) }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsx("li", { children: "Open Windows PowerShell." }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Run the following command to terminate any lingering Node.js tasks:",
          /* @__PURE__ */ jsx("pre", { style: { backgroundColor: "var(--cursor-canvas-deep)", color: "var(--cursor-ink)", padding: "12px 16px", borderRadius: 8, fontSize: 13, fontFamily: "var(--cursor-font-mono)", border: "1px solid var(--cursor-hairline)", margin: "8px 0", overflowX: "auto" }, children: /* @__PURE__ */ jsx("code", { style: { color: "var(--cursor-ink)", background: "transparent" }, children: "Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force" }) })
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          "Relaunch ",
          /* @__PURE__ */ jsx("code", { children: "start.bat" }),
          "."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "5. Audio Bitrate Questions: Why Does 320k Sound Identical to the Source?" }),
      /* @__PURE__ */ jsx("p", { children: "Some users question whether an MP3 converted from YouTube or TikTok is “true” 320 kbps:" }),
      /* @__PURE__ */ jsx("p", { children: "When you select 320 kbps MP3 in SonicWave, our FFmpeg engine encodes the audio stream at a constant 320,000 bits per second with zero subsequent compression loss. However, because source streaming platforms upload audio at around 128–160 kbps Opus/AAC, transcoding to 320 kbps cannot re-create acoustic frequencies that were eliminated during the uploader's original master compression." }),
      /* @__PURE__ */ jsxs("p", { children: [
        "For zero transcode overhead and pure original stream extraction, select ",
        /* @__PURE__ */ jsx("strong", { children: "M4A" }),
        " (direct stream copy) or ",
        /* @__PURE__ */ jsx("strong", { children: "FLAC" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "6. Android Sideloading: “Install Unknown Apps” & Package Validation" }),
      /* @__PURE__ */ jsx("div", { className: "legal-callout-card", children: /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13.5, color: "var(--cursor-ink-muted)" }, children: [
        /* @__PURE__ */ jsx("strong", { children: "Symptom:" }),
        " Android displays “For your security, your phone is not allowed to install unknown apps from this source”, a Google Play Protect warning, or “App not installed as package appears to be invalid”."
      ] }) }),
      /* @__PURE__ */ jsx("p", { children: "Because SonicWave for Android is an independent open-source release distributed directly as a standalone APK, modern Android devices require one-time user authorization to install files outside Google Play." }),
      /* @__PURE__ */ jsx("h3", { children: "Step-by-Step Resolution:" }),
      /* @__PURE__ */ jsxs("ol", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Allow from this source:" }),
          " When downloading via Chrome, Samsung Internet, or opening from Files, tap ",
          /* @__PURE__ */ jsx("strong", { children: "Settings" }),
          " on the prompt and toggle on ",
          /* @__PURE__ */ jsx("strong", { children: "“Allow from this source”" }),
          ". Tap Back and continue installation."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Play Protect Prompt:" }),
          " If Play Protect shows “Unrecognized App”, tap ",
          /* @__PURE__ */ jsx("strong", { children: "“More details”" }),
          " then ",
          /* @__PURE__ */ jsx("strong", { children: "“Install anyway”" }),
          ". SonicWave is open-source and signed with the official SonicWave release certificate."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Device Architecture (ARM64-v8a):" }),
          " SonicWave targets modern 64-bit ARM Android devices running Android 8.0 through Android 14+. Ensure your device runs a 64-bit CPU (standard on 99%+ of smartphones made since 2018)."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Storage Access:" }),
          " When first running a conversion, grant storage/media permissions so converted audio files can be saved to your device's ",
          /* @__PURE__ */ jsx("code", { children: "Download/SonicWave/" }),
          " folder."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do I fix the 'Windows protected your PC' SmartScreen popup?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Click 'More info' on the blue Windows Defender dialog, then click 'Run anyway'. SonicWave is open-source software and does not contain commercial certificates."
            }
          },
          {
            "@type": "Question",
            "name": "What should I do if media extraction fails with a bot error?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Press Ctrl+K in SonicWave and select 'Update Engine (yt-dlp)' to pull the newest platform definitions from the upstream repository."
            }
          },
          {
            "@type": "Question",
            "name": "How do I resolve port 3001 already in use error on Windows?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Run 'Get-Process node | Stop-Process -Force' in PowerShell to clear any stranded background Node processes, then relaunch start.bat."
            }
          },
          {
            "@type": "Question",
            "name": "How do I install the SonicWave APK on Android?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Download SonicWave.apk, tap the file, and when prompted enable 'Allow from this source' in your browser or file manager settings. Then tap Install anyway to complete setup."
            }
          }
        ]
      })
    } })
  ] });
}
const CONVERTER_GUIDES = {
  "youtube-to-mp3": {
    slug: "youtube-to-mp3",
    navLabel: "YouTube to MP3",
    title: "YouTube to MP3 320kbps Converter",
    eyebrow: "STUDIO FIDELITY • 320 KBPS CBR • 16-STREAM TURBO",
    metaTitle: "YouTube to MP3 320kbps Converter : Free Windows Downloader | SonicWave",
    metaDescription: "Extract true 320 kbps MP3 audio from YouTube videos with local FFmpeg. 16-thread turbo speed, embedded ID3 cover artwork, popup-free desktop app, and 100% local privacy on Windows.",
    canonical: "https://sonicwave.js.org/convert/youtube-to-mp3",
    badge: "16-Stream Turbo • 320k CBR • ID3 Album Art",
    summary: "SonicWave extracts authentic 320 kbps MP3 audio from YouTube videos locally on your Windows PC using yt-dlp and FFmpeg libmp3lame. Unlike online web converters that throttle downloads and recompress 128 kbps streams, SonicWave downloads 16 fragments in parallel with zero popups in the desktop client, zero telemetry, and automatic ID3v2.4 cover art embedding.",
    leadParagraph: 'Most online "320 kbps" converters merely pad low-bitrate 128k audio streams with empty data while bombarding your browser with pop-ups and malware redirects. SonicWave processes everything directly on your machine with 16 parallel download streams and genuine constant-bitrate MP3 encoding.',
    techSpecs: [
      { label: "Audio Codec", value: "MPEG Layer-3 (.mp3)" },
      { label: "Bitrate Modes", value: "320k CBR (Default), 256k, 192k, 128k VBR" },
      { label: "Audio Encoder", value: "FFmpeg 6.1.1 libmp3lame" },
      { label: "Sample Frequency", value: "44,100 Hz (CD Quality) / 48,000 Hz" },
      { label: "ID3 Tagging", value: "ID3v2.4 (Title, Artist, High-Res Artwork)" },
      { label: "Download Engine", value: "16-Stream Parallel TCP (--threads 16)" },
      { label: "Duration Limits", value: "Unlimited (Multi-hour sets & podcasts)" }
    ],
    comparison: [
      { feature: "Audio Bitrate", sonicWave: "True 320 kbps CBR (FFmpeg)", cloud: "Faux 320k (Padded 128k stream)" },
      { feature: "Download Speed", sonicWave: "Up to 45 MB/s (16 parallel threads)", cloud: "Throttled single-thread (1–2 MB/s)" },
      { feature: "Popups & Redirects", sonicWave: "Zero popups or redirects (ad-free desktop app)", cloud: "Pop-unders, push notifications, redirects" },
      { feature: "Album Artwork", sonicWave: "Embedded high-res ID3 thumbnail", cloud: "Missing or generic placeholder" },
      { feature: "Privacy & Security", sonicWave: "100% local PC execution", cloud: "URLs & IP logged on remote proxies" },
      { feature: "Video Duration", sonicWave: "Unlimited (10+ hr mixes supported)", cloud: "Capped at 15–30 minutes" }
    ],
    steps: [
      {
        step: 1,
        title: "Download and Install SonicWave",
        text: "Download the official Custom Installer (SonicWave-Custom-Installer.exe) for the native desktop experience, or the portable Windows ZIP (SonicWave-v1.0.0-Windows.zip)."
      },
      {
        step: 2,
        title: "Launch the Local Studio",
        text: "Double-click start.bat. SonicWave automatically provisions the verified yt-dlp and FFmpeg engines and opens the studio in your browser."
      },
      {
        step: 3,
        title: "Paste YouTube URL & Select 320k MP3",
        text: 'Paste any YouTube video or music link into the search bar, verify the metadata preview, select "MP3" with "320k" bitrate, and click Convert.'
      },
      {
        step: 4,
        title: "Audition & Save to PC",
        text: "Listen to the extracted track immediately with the in-browser waveform player or click Download to save the tagged MP3 directly to your downloads folder."
      }
    ],
    faqs: [
      {
        q: "Does YouTube actually deliver 320 kbps audio?",
        a: "YouTube streams audio using Opus (typically 128–160 kbps) or AAC (128 kbps). SonicWave pulls the highest-bitrate raw audio container available and encodes it with FFmpeg libmp3lame at 320 kbps CBR. This guarantees zero acoustic degradation during the MP3 conversion pass while preserving maximum dynamic range."
      },
      {
        q: "Why is SonicWave faster than web-based YouTube converters?",
        a: "Web converters download the video to an overloaded shared cloud server, convert it in a slow queue, and then make you download it again over throttled HTTP. SonicWave downloads directly from YouTube CDN to your PC using 16 concurrent TCP threads and processes the audio instantly using your CPU."
      },
      {
        q: "Will the converted MP3 have album artwork in Apple Music and Windows Media Player?",
        a: "Yes. SonicWave automatically embeds ID3v2.4 metadata tags, including the track title, channel/artist name, and the highest-resolution cover art available from the video."
      },
      {
        q: "Can I convert 3-hour long DJ sets and study mixes?",
        a: "Yes. There are no duration caps or file size restrictions. You can convert multi-hour live streams, concerts, and audiobooks without timeouts or quality downsampling."
      }
    ]
  },
  "youtube-to-wav": {
    slug: "youtube-to-wav",
    navLabel: "YouTube to WAV / FLAC",
    title: "YouTube to WAV & Lossless FLAC Converter",
    eyebrow: "PRODUCER GRADE • UNCOMPRESSED PCM • 24-BIT LOSSLESS",
    metaTitle: "YouTube to WAV & FLAC Converter : Studio Lossless Audio | SonicWave",
    metaDescription: "Extract uncompressed WAV and lossless FLAC audio from YouTube videos for music production in FL Studio, Ableton, and Logic Pro. Local FFmpeg processing with zero recompression.",
    canonical: "https://sonicwave.js.org/convert/youtube-to-wav",
    badge: "Lossless PCM • 24-Bit FLAC • Zero Generation Loss",
    summary: "SonicWave extracts uncompressed PCM WAV and lossless FLAC audio from YouTube videos directly into your music production workflow. Designed for music producers and video editors using FL Studio, Ableton Live, Logic Pro, and Premiere, SonicWave bypasses lossy MP3 compression passes for pristine sample extraction.",
    leadParagraph: "When sampling dialogue, drum breaks, or acoustic stems from YouTube for music production, converting to lossy MP3 introduces phase smear, pre-echo, and frequency cutoffs above 16 kHz. SonicWave demuxes the raw audio stream and packages it directly into uncompressed 16-bit or 24-bit WAV and FLAC with bit-perfect local FFmpeg rendering.",
    techSpecs: [
      { label: "Audio Formats", value: "WAV (.wav) & FLAC (.flac)" },
      { label: "PCM Encoding", value: "Linear PCM 16-bit / 24-bit Stereo" },
      { label: "Frequency Response", value: "Full spectrum up to 22.05 kHz / 24 kHz" },
      { label: "Compression Ratio", value: "0% Loss (Bit-perfect container conversion)" },
      { label: "DAW Compatibility", value: "FL Studio, Ableton Live, Pro Tools, Logic Pro" },
      { label: "Engine Acceleration", value: "16-Stream Parallel TCP (--threads 16)" },
      { label: "Processing Latency", value: "< 2.5 seconds for typical tracks" }
    ],
    comparison: [
      { feature: "Audio Encoding", sonicWave: "Uncompressed Linear PCM (WAV) / FLAC", cloud: "Lossy MP3 re-encoded as fake .wav" },
      { feature: "Frequency Cutoff", sonicWave: "Preserves full audio spectrum", cloud: "High-frequency roll-off at 15–16 kHz" },
      { feature: "Generation Loss", sonicWave: "0% generation loss during conversion", cloud: "Double lossy compression artifacts" },
      { feature: "DAW Import", sonicWave: "Drag-and-drop instant import into DAW", cloud: "Corrupted headers causing DAW errors" },
      { feature: "Security", sonicWave: "Local Windows process (Zero telemetry)", cloud: "Risk of malicious scripts / adware" }
    ],
    steps: [
      {
        step: 1,
        title: "Launch SonicWave Desktop Studio",
        text: "Run start.bat on your Windows PC to launch your private offline conversion workspace."
      },
      {
        step: 2,
        title: "Paste Video or Sample URL",
        text: "Paste the YouTube link containing the audio sample, acapella, or drum break you want to extract."
      },
      {
        step: 3,
        title: "Select Lossless WAV or FLAC",
        text: 'Select "WAV" or "FLAC" from the format dropdown to ensure zero recompression loss.'
      },
      {
        step: 4,
        title: "Drop Directly into Your Timeline",
        text: "Audition the audio in SonicWave or drag the saved uncompressed WAV file directly into your FL Studio or Ableton timeline."
      }
    ],
    faqs: [
      {
        q: "Why should producers convert to WAV instead of MP3?",
        a: "MP3 is a lossy perceptual codec that discards psychoacoustic frequencies and introduces harmonic distortion and transient softening. Extracting as uncompressed WAV preserves the transient attack of drums and clarity of vocals, preventing double-compression degradation when exporting your final mix."
      },
      {
        q: "Does converting YouTube to WAV improve the original quality?",
        a: "No converter can create higher acoustic resolution than what exists on the server. However, converting to WAV ensures that 100% of the stream data is preserved without adding an extra layer of lossy compression artifacts that MP3 converters introduce."
      },
      {
        q: "Are the extracted WAV files compatible with all DAWs and video editors?",
        a: "Yes. SonicWave outputs standard RIFF WAVE PCM files formatted with universal headers that open directly in Ableton Live, FL Studio, Logic Pro, Adobe Premiere Pro, and DaVinci Resolve."
      }
    ]
  },
  "soundcloud-to-mp3": {
    slug: "soundcloud-to-mp3",
    navLabel: "SoundCloud to MP3",
    title: "SoundCloud to MP3 320kbps Downloader",
    eyebrow: "DJ SETS • INDIE TRACKS • AUTOMATIC ARTIST TAGGING",
    metaTitle: "SoundCloud to MP3 320kbps Downloader : Fast & Private | SonicWave",
    metaDescription: "Download SoundCloud tracks, remixes, and 2-hour DJ sets to 320 kbps MP3 with local FFmpeg. Fast 16-stream parallel downloading with embedded artwork and popup-free desktop execution.",
    canonical: "https://sonicwave.js.org/convert/soundcloud-to-mp3",
    badge: "Full DJ Sets • Embedded Art • 16-Stream Turbo",
    summary: "SonicWave downloads tracks, remixes, and multi-hour DJ sets from SoundCloud directly to 320 kbps MP3 on Windows. Featuring 16-stream parallel extraction and local FFmpeg processing, SonicWave handles private links, long sets, and indie uploads with embedded high-resolution artwork and accurate artist tags.",
    leadParagraph: "SoundCloud is the world premier hub for unreleased remixes, bootlegs, and live DJ sets. While streaming requires constant connectivity and online downloaders fail on long mixes, SonicWave downloads entire sets directly to your PC with zero duration timeouts and studio-grade 320k MP3 packaging.",
    techSpecs: [
      { label: "Supported Inputs", value: "SoundCloud Tracks, Sets, Playlists, Remixes" },
      { label: "Audio Bitrates", value: "320k CBR, 256k, 192k, 128k VBR" },
      { label: "Artwork Embedding", value: "High-Resolution 500x500+ Original Cover" },
      { label: "Tag Architecture", value: "ID3v2.4 (Artist, Title, Release Year)" },
      { label: "Duration Tolerance", value: "Unlimited (Tested on 4+ hour festival sets)" },
      { label: "Download Speed", value: "Up to 16x faster via parallel chunking" }
    ],
    comparison: [
      { feature: "DJ Set Support", sonicWave: "Reliable 2+ hour sets with 0 timeouts", cloud: "Fails on tracks longer than 20 minutes" },
      { feature: "Artwork Quality", sonicWave: "High-res original artwork embedded in ID3", cloud: "Low-res pixelated cover or no artwork" },
      { feature: "Download Reliability", sonicWave: "Direct TCP chunking with auto-retry", cloud: "Connection drops mid-download" },
      { feature: "Privacy", sonicWave: "Zero tracking, local PC conversion", cloud: "Monetized via tracking cookies & spam" }
    ],
    steps: [
      {
        step: 1,
        title: "Copy SoundCloud Track or Set URL",
        text: "Copy the URL of any SoundCloud track, remix, or DJ set from your browser address bar."
      },
      {
        step: 2,
        title: "Paste into SonicWave Studio",
        text: "Open SonicWave and paste the SoundCloud link. SonicWave instantly parses the artist, track title, and duration."
      },
      {
        step: 3,
        title: "Choose 320 kbps MP3 Quality",
        text: "Select MP3 at 320k and click Convert. SonicWave uses 16 parallel threads to stream and transcode the audio."
      },
      {
        step: 4,
        title: "Transfer to DJ Software or Phone",
        text: "Play the track immediately in the built-in audition player or transfer the tagged MP3 to Rekordbox, Serato, or your mobile library."
      }
    ],
    faqs: [
      {
        q: "Can SonicWave download 2-hour and 3-hour SoundCloud sets?",
        a: "Yes. SonicWave has no time or file size limits. It uses a 16MB internal chunk cache to download continuous audio streams without memory overflow or connection dropouts."
      },
      {
        q: "Does it download the official cover art?",
        a: "Yes. SonicWave grabs the highest-resolution square artwork uploaded by the artist and embeds it directly into the MP3 ID3 header so it displays in car dashboards and phone media players."
      },
      {
        q: "Can I download private SoundCloud links?",
        a: "Yes. If you provide a private sharing link with the secret token (`soundcloud.com/artist/track/s-token`), SonicWave parses and converts the audio directly."
      }
    ]
  },
  "instagram-reels-to-mp4": {
    slug: "instagram-reels-to-mp4",
    navLabel: "Instagram Reels to MP4",
    title: "Instagram Reels & Audio Downloader",
    eyebrow: "CLEAN 1080P MP4 • AUDIO STEM EXTRACTION • ZERO WATERMARK",
    metaTitle: "Instagram Reels to MP4 Downloader : Clean 1080p Video | SonicWave",
    metaDescription: "Download Instagram Reels, stories, and public videos to clean 1080p MP4 or isolated 320 kbps MP3 audio. Fast, watermark-free local extraction on Windows with popup-free desktop UX.",
    canonical: "https://sonicwave.js.org/convert/instagram-reels-to-mp4",
    badge: "1080p Clean MP4 • Audio Stems • No Watermark",
    summary: "SonicWave extracts clean 1080p MP4 videos and isolated 320 kbps MP3 audio stems from Instagram Reels and public video posts. With zero watermarks, zero re-compression artifacts, and 100% local processing on Windows, you get pristine video and audio for offline viewing and editing.",
    leadParagraph: "Downloading trending audio or editing reels shouldn't require clicking through suspicious web downloaders that compress video resolution down to 480p. SonicWave extracts the native H.264 / AAC streams directly from Instagram CDN, multiplexing them with local FFmpeg for crisp 1080p playback.",
    techSpecs: [
      { label: "Video Output", value: "1080p Full HD MP4 (H.264 / AVC)" },
      { label: "Audio Extraction", value: "Original AAC Stream Copy / 320k MP3" },
      { label: "Multiplexing Engine", value: "FFmpeg native MP4 stream copy" },
      { label: "Watermark", value: "None (100% original video pixels)" },
      { label: "Aspect Ratio", value: "Native 9:16 vertical & 1:1 square" },
      { label: "Speed", value: "Under 3 seconds per reel" }
    ],
    comparison: [
      { feature: "Video Resolution", sonicWave: "Original 1080p Full HD source quality", cloud: "Compressed down to 720p or 480p" },
      { feature: "Audio Extraction", sonicWave: "Isolate original audio stem to 320k MP3", cloud: "Video only or low-quality mono audio" },
      { feature: "Watermarks", sonicWave: "Zero added watermarks or logos", cloud: "Often stamps site logo onto video" },
      { feature: "Intrusive Redirects", sonicWave: "Zero popups, zero browser notifications", cloud: "Excessive popups and captcha verifications" }
    ],
    steps: [
      {
        step: 1,
        title: "Copy Instagram Reel Link",
        text: 'On Instagram, tap the three dots or share icon on any public Reel or video and select "Copy Link".'
      },
      {
        step: 2,
        title: "Paste into SonicWave Studio",
        text: "Paste the link into SonicWave. The app detects the Instagram video container and audio track."
      },
      {
        step: 3,
        title: "Choose Video (MP4) or Audio (MP3)",
        text: 'Select "MP4 (1080p)" to download the clean video, or "MP3 (320k)" to extract the background sound/music stem alone.'
      },
      {
        step: 4,
        title: "Instant Download & Playback",
        text: "Click Convert. Within seconds, your clean video or audio file is saved directly to your computer."
      }
    ],
    faqs: [
      {
        q: "Can I extract just the background audio or song from an Instagram Reel?",
        a: 'Yes. Simply select "MP3" as your output format. SonicWave extracts the audio stem and encodes it to high-bitrate MP3, ideal for saving viral sounds, speech samples, or music.'
      },
      {
        q: "Does SonicWave add any watermarks to downloaded Instagram videos?",
        a: "No. SonicWave downloads the exact raw video stream delivered by the content delivery network. It does not re-encode or stamp any watermarks onto the video."
      },
      {
        q: "Can I download private Instagram posts?",
        a: "SonicWave works out of the box with all public Instagram Reels, stories, and posts. For private accounts you follow, you can provide an optional cookies.txt file in the server directory to authenticate securely."
      }
    ]
  }
};
function ConverterGuide({ slug = "youtube-to-mp3", onNavigate }) {
  const guide = CONVERTER_GUIDES[slug] || CONVERTER_GUIDES["youtube-to-mp3"];
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  useDocumentMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    canonical: guide.canonical
  });
  const handleDownload = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerZipDownload();
    setIsDownloadModalOpen(true);
  };
  const handleGuideSwitch = (e, targetSlug) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(`convert-${targetSlug}`, `/convert/${targetSlug}`);
    } else {
      window.location.href = `/convert/${targetSlug}`;
    }
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${guide.canonical}#article`,
        "headline": guide.title,
        "description": guide.metaDescription,
        "url": guide.canonical,
        "inLanguage": "en-US",
        "publisher": {
          "@type": "Organization",
          "name": "SonicWave",
          "url": "https://sonicwave.js.org/"
        }
      },
      {
        "@type": "HowTo",
        "@id": `${guide.canonical}#howto`,
        "name": `How to convert with SonicWave: ${guide.title}`,
        "description": guide.summary,
        "step": guide.steps.map((s) => ({
          "@type": "HowToStep",
          "position": s.step,
          "name": s.title,
          "text": s.text
        }))
      },
      {
        "@type": "FAQPage",
        "@id": `${guide.canonical}#faq`,
        "mainEntity": guide.faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ]
  };
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "converters", onNavigate, children: [
    /* @__PURE__ */ jsx(
      "script",
      {
        type: "application/ld+json",
        dangerouslySetInnerHTML: { __html: JSON.stringify(structuredData) }
      }
    ),
    /* @__PURE__ */ jsx("nav", { className: "converter-subnav", "aria-label": "Conversion Guide Switcher", style: { marginBottom: 28, display: "flex", flexWrap: "wrap", gap: 8 }, children: Object.values(CONVERTER_GUIDES).map((item) => {
      const isActive = item.slug === guide.slug;
      return /* @__PURE__ */ jsx(
        "a",
        {
          href: `/convert/${item.slug}`,
          onClick: (e) => handleGuideSwitch(e, item.slug),
          className: `cursor-button-secondary ${isActive ? "active-guide-btn" : ""}`,
          style: {
            padding: "8px 16px",
            fontSize: 13,
            fontWeight: 500,
            borderRadius: 8,
            backgroundColor: isActive ? "var(--cursor-ink)" : "var(--cursor-surface-1)",
            color: isActive ? "var(--cursor-canvas-deep)" : "var(--cursor-ink-muted)",
            border: isActive ? "1px solid transparent" : "1px solid var(--cursor-hairline)"
          },
          "aria-current": isActive ? "page" : void 0,
          children: item.navLabel
        },
        item.slug
      );
    }) }),
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: guide.eyebrow }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: guide.title }),
      /* @__PURE__ */ jsxs("p", { className: "legal-effective-date", children: [
        "Official SonicWave Extraction Guide • ",
        guide.badge
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h2", { className: "legal-callout-title", style: { margin: "0 0 8px 0", fontSize: 15 }, children: "Direct Summary • Citable Answer" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", style: { fontSize: 14, lineHeight: 1.6, color: "var(--cursor-ink)", margin: 0 }, children: guide.summary })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "legal-section", style: { marginTop: 24 }, children: /* @__PURE__ */ jsx("p", { style: { fontSize: 15, lineHeight: 1.65, color: "var(--cursor-ink-muted)" }, children: guide.leadParagraph }) }),
    /* @__PURE__ */ jsx(
      "div",
      {
        style: {
          margin: "28px 0",
          padding: "24px",
          borderRadius: 12,
          border: "1px solid var(--cursor-hairline)",
          backgroundColor: "var(--cursor-surface-2)",
          color: "var(--cursor-ink)",
          display: "flex",
          flexDirection: "column",
          gap: 16
        },
        children: /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { style: { margin: "0 0 4px 0", fontSize: 18, fontWeight: 500, color: "var(--cursor-ink)" }, children: "Convert locally on Windows" }),
            /* @__PURE__ */ jsxs("p", { style: { margin: 0, fontSize: 13, color: "var(--cursor-ink-muted)" }, children: [
              "Portable ",
              PACKAGE_SPECS.windowsZip.sizeLabel,
              " ZIP • Self-bootstrapping FFmpeg • Ad-free desktop app"
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "cursor-button-primary",
              onClick: handleDownload,
              children: [
                /* @__PURE__ */ jsx(WindowsIcon, { size: 16 }),
                /* @__PURE__ */ jsx("span", { children: "Download SonicWave (.zip)" })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "1. Engine & Codec Specifications" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "SonicWave coordinates low-level ",
        /* @__PURE__ */ jsx("code", { children: "yt-dlp" }),
        " stream retrieval and ",
        /* @__PURE__ */ jsx("code", { children: "FFmpeg 6.1.1" }),
        " transcode pipelines to ensure acoustic purity:"
      ] }),
      /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", margin: "20px 0" }, children: /* @__PURE__ */ jsxs("table", { className: "legal-table", style: { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13.5 }, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline-strong)", color: "var(--cursor-ink)" }, children: [
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px", width: "35%" }, children: "Technical Property" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "SonicWave Implementation" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: guide.techSpecs.map((spec, idx) => /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
          /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 600, color: "var(--cursor-ink)" }, children: spec.label }),
          /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-ink-muted, #cbd5e1)" }, children: /* @__PURE__ */ jsx("code", { children: spec.value }) })
        ] }, idx)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "2. Benchmark Comparison: SonicWave vs. Cloud Web Converters" }),
      /* @__PURE__ */ jsx("p", { children: "Why discerning audio engineers, music producers, and video creators avoid cloud-based converter websites:" }),
      /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", margin: "20px 0" }, children: /* @__PURE__ */ jsxs("table", { className: "legal-table", style: { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13.5 }, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline-strong)", color: "var(--cursor-ink)" }, children: [
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px" }, children: "Feature / Capability" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px", color: "var(--cursor-semantic-success)" }, children: "SonicWave (Local)" }),
          /* @__PURE__ */ jsx("th", { style: { padding: "12px 14px", color: "var(--cursor-ink-subtle)" }, children: "Typical Web Converters" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: guide.comparison.map((row, idx) => /* @__PURE__ */ jsxs("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: [
          /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", fontWeight: 500, color: "var(--cursor-ink)" }, children: row.feature }),
          /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-ink)", fontWeight: 500 }, children: /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
            /* @__PURE__ */ jsx(CheckCircle2, { size: 16, strokeWidth: 1.5, color: "var(--cursor-semantic-success)", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { children: row.sonicWave })
          ] }) }),
          /* @__PURE__ */ jsx("td", { style: { padding: "12px 14px", color: "var(--cursor-ink-subtle)" }, children: row.cloud })
        ] }, idx)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "3. Step-by-Step Conversion Tutorial" }),
      /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16, marginTop: 16 }, children: guide.steps.map((st) => /* @__PURE__ */ jsxs(
        "div",
        {
          style: {
            display: "flex",
            gap: 16,
            padding: "16px 20px",
            borderRadius: 10,
            border: "1px solid var(--cursor-hairline)",
            backgroundColor: "var(--cursor-surface-2)"
          },
          children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                style: {
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  backgroundColor: "var(--cursor-surface-2)",
                  border: "1px solid var(--cursor-hairline-strong)",
                  color: "var(--cursor-primary-text)",
                  fontFamily: "var(--cursor-font-mono)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 500,
                  fontSize: 14,
                  flexShrink: 0
                },
                children: st.step
              }
            ),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { style: { margin: "0 0 6px 0", fontSize: 15, fontWeight: 500, color: "var(--cursor-ink)" }, children: st.title }),
              /* @__PURE__ */ jsx("p", { style: { margin: 0, fontSize: 14, color: "var(--cursor-ink-muted)", lineHeight: 1.55 }, children: st.text })
            ] })
          ]
        },
        st.step
      )) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "4. Frequently Asked Questions" }),
      /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }, children: guide.faqs.map((faq, idx) => /* @__PURE__ */ jsxs(
        "details",
        {
          className: "legal-faq-item",
          style: {
            border: "1px solid var(--cursor-hairline)",
            borderRadius: 8,
            padding: "16px",
            backgroundColor: "var(--cursor-surface-2)"
          },
          children: [
            /* @__PURE__ */ jsxs(
              "summary",
              {
                style: {
                  fontWeight: 500,
                  cursor: "pointer",
                  fontSize: 15,
                  color: "var(--cursor-ink)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                },
                children: [
                  /* @__PURE__ */ jsx(HelpCircle, { size: 16, strokeWidth: 1.5, color: "var(--cursor-primary-text)", "aria-hidden": "true" }),
                  /* @__PURE__ */ jsx("span", { children: faq.q })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "p",
              {
                style: {
                  margin: "12px 0 0 24px",
                  fontSize: 14,
                  color: "var(--cursor-ink-muted)",
                  lineHeight: 1.6
                },
                children: faq.a
              }
            )
          ]
        },
        idx
      )) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", style: { borderTop: "1px solid var(--cursor-hairline)", paddingTop: 28, marginTop: 36 }, children: [
      /* @__PURE__ */ jsx("h2", { children: "Explore More Conversion Guides" }),
      /* @__PURE__ */ jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginTop: 16 }, children: Object.values(CONVERTER_GUIDES).filter((g) => g.slug !== guide.slug).map((other) => /* @__PURE__ */ jsxs(
        "a",
        {
          href: `/convert/${other.slug}`,
          onClick: (e) => handleGuideSwitch(e, other.slug),
          style: {
            padding: "16px",
            borderRadius: 8,
            border: "1px solid var(--cursor-hairline)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            textDecoration: "none",
            backgroundColor: "var(--cursor-surface-2)",
            color: "var(--cursor-ink)"
          },
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { style: { fontSize: 14, fontWeight: 500 }, children: other.navLabel }),
              /* @__PURE__ */ jsx("div", { style: { fontSize: 12, color: "var(--cursor-ink-subtle)" }, children: other.badge })
            ] }),
            /* @__PURE__ */ jsx(ArrowRight, { size: 14, strokeWidth: 1.5, color: "var(--cursor-ink-subtle)", "aria-hidden": "true" })
          ]
        },
        other.slug
      )) })
    ] }),
    /* @__PURE__ */ jsx(
      DownloadSuccessModal,
      {
        isOpen: isDownloadModalOpen,
        onClose: () => setIsDownloadModalOpen(false),
        onNavigate
      }
    )
  ] });
}
const ENGINEERING_GUIDES = [
  {
    slug: "mp3-320kbps-vs-128kbps-spectral-analysis",
    category: "Forensics",
    readTime: "6 min read",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-09",
    author: "Ansh Khare",
    title: "How to Spot Fake 320 kbps MP3s: Psychoacoustic Cutoffs & Spectral Analysis",
    metaTitle: "How to Spot Fake 320 kbps MP3s: Spectral Forensics Guide | SonicWave",
    metaDescription: "Learn how MP3 psychoacoustic low-pass filters work at 128k, 192k, and 320k CBR, why upscaling creates a 16 kHz frequency shelf, and how to inspect files locally.",
    canonical: "https://sonicwave.js.org/guides/mp3-320kbps-vs-128kbps-spectral-analysis",
    summary: "Container headers only state how an audio file was last saved—not its acoustic source. Spectral cutoff inspection reveals whether a 320 kbps MP3 was encoded from a lossless master or padded from a 128 kbps stream.",
    sections: [
      {
        heading: "Why Container Bitrate Headers Mislead Listeners",
        paragraphs: [
          "Every MPEG-1 Layer III frame carries a 4-bit bitrate index in its 32-bit sync header. When an encoder writes a file at 320 kbps Constant Bitrate (CBR), that header honestly reports 320 kbps regardless of what audio data was fed into the encoder.",
          "If someone takes a 128 kbps stream and passes it back through LAME or FFmpeg with -b:a 320k, the resulting file expands by 2.5x on disk and displays 320 kbps in every media player. Yet no acoustic detail above the original 128 kbps cutoff can ever be reconstructed."
        ]
      },
      {
        heading: "Understanding Encoder Low-Pass Filters",
        paragraphs: [
          "Perceptual audio encoders allocate scarce bits to the human ear's most sensitive range (roughly 100 Hz to 14 kHz) by applying an aggressive low-pass filter near the upper boundary of the target bitrate. Fewer high-frequency MDCT coefficients mean smaller quantization error in the audible midrange.",
          "When inspecting an averaged FFT spectrum or spectrogram from 0 Hz to the 22.05 kHz Nyquist limit of a 44.1 kHz signal, each standard bitrate leaves a distinct visual shelf:"
        ],
        table: {
          headers: ["Nominal Format / Profile", "Typical Cutoff Shelf", "Visual Spectral Signature"],
          rows: [
            ["128 kbps MP3 / AAC", "15.8 – 16.2 kHz", "Flat brick-wall horizontal cutoff right around 16 kHz"],
            ["192 kbps MP3 (CBR)", "18.3 – 18.8 kHz", "Sharp energy drop near 18.5 kHz with subtle aliasing gaps"],
            ["V0 VBR (~245 kbps avg)", "19.3 – 19.8 kHz", "Variable upper contour peaking just below 20 kHz"],
            ["320 kbps MP3 (LAME CBR)", "19.8 – 20.5 kHz", "Clean sustain across 16–20 kHz, gentle roll-off above 20 kHz"],
            ["Lossless FLAC / WAV (44.1 kHz)", "22.05 kHz (Nyquist)", "Continuous harmonic decay up to 22 kHz where instrument energy exists"]
          ]
        }
      },
      {
        heading: "Running a Local Spectral Audit Without Cloud Uploads",
        paragraphs: [
          "You can inspect any local MP3, FLAC, or WAV directly inside your browser using the SonicWave Audio Inspector tool. By computing a Hann-windowed 2048-point Fast Fourier Transform across multiple mid-track windows, the analyzer measures where energy drops below -62 dB relative to the track's spectral peak.",
          "Always verify across acoustic or percussive passages containing cymbals, hi-hats, or bowed strings. A quiet ambient piano piece naturally lacks energy above 12 kHz even in an uncompressed 24-bit studio WAV master, whereas cymbal transients expose brick-wall encoding shelves immediately."
        ]
      },
      {
        heading: "Inspecting Frames via FFmpeg & FFprobe",
        paragraphs: [
          "Engineers who prefer terminal workflows can verify codec framing, sample format, and generate a PNG spectrogram directly using local FFmpeg tools:"
        ],
        code: "ffprobe -v error -show_entries stream=codec_name,sample_rate,bit_rate,channels -of default=noprint_wrappers=1 track.mp3\nffmpeg -i track.mp3 -lavfi showspectrumpic=s=1280x640:legend=1 spectrogram.png"
      }
    ]
  },
  {
    slug: "opus-aac-flac-wav-codec-comparison",
    category: "Audio Codecs",
    readTime: "7 min read",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-09",
    author: "Ansh Khare",
    title: "Opus vs. AAC vs. MP3 vs. FLAC vs. WAV: Technical Codec & Archival Guide",
    metaTitle: "Opus vs AAC vs MP3 vs FLAC vs WAV Comparison | SonicWave",
    metaDescription: "Deep technical comparison of Opus, AAC-LC, MP3, FLAC, and PCM WAV codecs: psychoacoustic efficiency, generation loss, DAW workflow support, and direct stream copy.",
    canonical: "https://sonicwave.js.org/guides/opus-aac-flac-wav-codec-comparison",
    summary: "Choosing the right audio format depends on whether your target is hardware compatibility, archival bit-accuracy, or avoiding double lossy transcoding.",
    sections: [
      {
        heading: "Lossy Perceptual Codecs Compared",
        paragraphs: [
          "Modern web video platforms rarely store audio in MP3. Instead, streaming media delivery relies on Opus (RFC 6716) inside WebM/Matroska containers and AAC-LC (ISO/IEC 14496-3) inside MP4/M4A containers. Both algorithms achieve perceptual transparency at roughly half the bitrate required by legacy MPEG-1 Layer III.",
          "Opus combines SILK linear prediction for speech with CELT MDCT transform coding for music, operating natively at a 48 kHz internal clock. At 128–160 kbps VBR, Opus routinely outperforms 192 kbps MP3 in blind ABX listening tests—especially on transient percussion and stereo imaging."
        ]
      },
      {
        heading: "Why Re-Encoding Lossy to Lossy Degrades Audio",
        paragraphs: [
          "Converting an already-compressed 128 kbps AAC or 160 kbps Opus stream into a new MP3 introduces generation loss. Each perceptual encoder models masking thresholds independently, compounding quantization noise, pre-echo smearing around snare hits, and phase shifts across sub-bands.",
          "When your playback hardware supports M4A/AAC natively (iOS, macOS, Android, modern Windows players, and car head units), extracting the source audio with direct stream copy (-c:a copy) preserves 100% of the upstream audio frames in under one second with zero CPU transcode degradation."
        ],
        table: {
          headers: ["Codec / Container", "Compression Model", "Metadata Standard", "Recommended Use Case"],
          rows: [
            ["M4A (AAC-LC Stream Copy)", "Lossy MDCT + TNS", "MP4 iTunes Atoms (covr)", "Fastest extraction with zero re-encoding loss"],
            ["MP3 (libmp3lame 320k)", "Legacy Lossy Sub-band/MDCT", "ID3v2.3 / ID3v2.4 (APIC)", "Legacy stereos, DJ USBs, universal hardware"],
            ["FLAC (.flac)", "Lossless Linear Prediction", "Vorbis Comments + PICTURE", "Bit-exact archival library (~50% smaller than WAV)"],
            ["WAV (.wav)", "Uncompressed Linear PCM", "RIFF INFO (Limited artwork)", "DAW multitrack timeline editing (Ableton, FL Studio)"]
          ]
        }
      },
      {
        heading: "FLAC vs. WAV for Production and Archiving",
        paragraphs: [
          "Both FLAC and uncompressed PCM WAV reconstruct sample-identical PCM waveforms during playback. FLAC achieves 40% to 55% file size reduction through lossless linear predictive coding (LPC) and Rice residual encoding, plus embeds an MD5 checksum of the decoded audio stream in its STREAMINFO header.",
          "Reserve uncompressed WAV for active digital audio workstation (DAW) scratch timelines where instant random-access disk reads matter, and store completed archival stems or sample libraries in FLAC to save storage while keeping embedded Vorbis cover art and checksum verification."
        ]
      }
    ]
  },
  {
    slug: "id3v2-metadata-album-art-architecture",
    category: "Metadata",
    readTime: "6 min read",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-09",
    author: "Ansh Khare",
    title: "Inside ID3v2.4, Vorbis Comments & MP4 Atoms: How Audio Tags Work",
    metaTitle: "ID3v2.4, Vorbis Comments & MP4 Cover Art Architecture | SonicWave",
    metaDescription: "Understand how ID3v2 headers, syncsafe integers, APIC cover frames, Vorbis metadata blocks, and MP4 covr atoms store song tags and artwork across platforms.",
    canonical: "https://sonicwave.js.org/guides/id3v2-metadata-album-art-architecture",
    summary: "Cross-platform audio libraries fail to display titles or album covers when encoders mismatch ID3v2 text encodings, syncsafe frame lengths, or JPEG MIME headers.",
    sections: [
      {
        heading: "How ID3v2 Headers Precede MPEG Audio Frames",
        paragraphs: [
          'Unlike original ID3v1 tags appended as a fixed 128-byte block at the end of an MP3 file, ID3v2 sits at byte 0 before the first MPEG audio sync word. A 10-byte header begins with the ASCII signature "ID3", two version bytes (for example 0x03 0x00 for ID3v2.3 or 0x04 0x00 for ID3v2.4), a flags byte, and a 28-bit syncsafe integer.',
          "Syncsafe integers intentionally leave the most significant bit of every byte set to zero (0xxxxxxx) so tag bytes never accidentally trigger an MP3 player's 11-bit 0xFFE frame sync detector while scanning for audio."
        ]
      },
      {
        heading: "Essential Frames and Why Compatibility Breaks",
        paragraphs: [
          "Inside the tag body, each metadata field occupies a 4-character frame ID followed by its payload size and encoding flag. Standard frames include TIT2 (Track Title), TPE1 (Lead Artist), TALB (Album), TDRC (Recording Time), and APIC (Attached Picture).",
          "Many embedded automotive stereos and older Windows Explorer builds correctly decode UTF-16 ID3v2.3 frames yet ignore UTF-8 ID3v2.4 tags. Meanwhile, FFmpeg defaults to ID3v2.4 unless explicitly instructed via -id3v2_version 3."
        ],
        code: '# Write universal UTF-16 ID3v2.3 tags plus cover art with FFmpeg\nffmpeg -i audio.mp3 -i cover.jpg -map 0:a -map 1:v -c copy -id3v2_version 3 -metadata:s:v title="Album cover" -metadata:s:v comment="Cover (front)" tagged.mp3'
      },
      {
        heading: "Vorbis Comments in FLAC and iTunes Atoms in M4A",
        paragraphs: [
          "FLAC and Ogg/Opus reject ID3 entirely in favor of UTF-8 key=value Vorbis Comment blocks paired with a dedicated METADATA_BLOCK_PICTURE (Block Type 6) structure holding raw PNG or JPEG bytes alongside pixel dimensions and color depth.",
          "MP4 and M4A containers store metadata inside hierarchical ISO Base Media File Format boxes along the path moov -> udta -> meta -> ilst, using 4-byte atoms such as ©nam (Title), ©ART (Artist), and covr (Cover Image). Understanding these container rules prevents corrupted tags when automating large audio archives."
        ]
      }
    ]
  },
  {
    slug: "ffmpeg-muxing-faststart-dash-streams",
    category: "Containers",
    readTime: "6 min read",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-09",
    author: "Ansh Khare",
    title: "Understanding DASH Split Streams, Container Muxing & MP4 Faststart",
    metaTitle: "DASH Split Streams, FFmpeg Muxing & MP4 Faststart | SonicWave",
    metaDescription: "How adaptive video platforms split 1080p video and audio into separate DASH streams, how FFmpeg multiplexes tracks losslessly, and why moov atom faststart enables instant seeking.",
    canonical: "https://sonicwave.js.org/guides/ffmpeg-muxing-faststart-dash-streams",
    summary: "High-definition web video above 720p is almost never stored as one pre-merged file; adaptive DASH players fetch separate video and audio tracks that must be multiplexed cleanly.",
    sections: [
      {
        heading: "Why 1080p+ Video and Audio Are Delivered Separately",
        paragraphs: [
          "Modern adaptive streaming relies on MPEG-DASH and HLS manifests so a player can switch video resolution mid-playback from 480p to 1080p without interrupting or re-downloading the audio track. Video streams (H.264/AVC, VP9, AV1) sit at separate CDN endpoints from audio streams (AAC, Opus).",
          "Simple single-URL fetchers can only access legacy progressive streams capped at 720p or 360p. Achieving crisp 1080p or 4K video requires pulling the elementary video and audio tracks independently and multiplexing them into a single synchronized container."
        ]
      },
      {
        heading: "Lossless Container Multiplexing (-c copy)",
        paragraphs: [
          "Multiplexing (muxing) is fundamentally different from transcoding. Rather than decoding H.264 pixels into raw RGB frames and re-compressing them—which takes minutes of CPU time and degrades detail—a muxer interleaves existing compressed packets with aligned presentation timestamps (PTS/DTS)."
        ],
        code: "ffmpeg -i video_1080p.mp4 -i audio_best.m4a -c copy -movflags +faststart output_1080p.mp4"
      },
      {
        heading: "Why -movflags +faststart Matters for Seeking and Streaming",
        paragraphs: [
          "During single-pass MP4 writing, FFmpeg does not know the final byte offsets of every video frame until encoding finishes, so it appends the moov index atom at the very end of the file after the huge mdat media payload.",
          "Without faststart, web browsers and HTTP 206 byte-range players must download the entire file—or issue extra tail-range requests—just to read the track duration and seek index. Passing -movflags +faststart executes a fast second pass that relocates the moov atom to the front of the file, enabling instant playback startup and scrubbing."
        ]
      }
    ]
  },
  {
    slug: "personal-media-archiving-and-open-formats",
    category: "Archiving",
    readTime: "5 min read",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-09",
    author: "Ansh Khare",
    title: "Digital Preservation, Creative Commons Audio & Clean Local Archiving",
    metaTitle: "Digital Preservation & Open-Format Media Archiving Guide | SonicWave",
    metaDescription: "Best practices for lawful offline archiving of Creative Commons audio, public-domain lectures, podcasts, and personal project backups using open containers and checksums.",
    canonical: "https://sonicwave.js.org/guides/personal-media-archiving-and-open-formats",
    summary: "Links rot, platforms reorganize catalogs, and creator channels disappear. Building a lawful personal archive requires open containers, normalized filenames, and deterministic metadata.",
    sections: [
      {
        heading: "Lawful Offline Preservation & Fair Use Boundaries",
        paragraphs: [
          "Academic researchers, podcasters, musicians working with Creative Commons CC-BY stems, and educators regularly preserve publicly licensed lectures, oral histories, and their own backup recordings for offline study. Respecting copyright boundaries starts with verifying licensing terms before saving any third-party media.",
          "Always prefer open, non-DRM distribution sources—such as Bandcamp artist downloads, Internet Archive collections, Wikimedia Commons audio, and Creative Commons channels—where rights holders explicitly grant offline storage and remix permissions."
        ]
      },
      {
        heading: "Choosing Archival Containers That Outlive Proprietary Apps",
        paragraphs: [
          "Proprietary offline caches locked inside streaming mobile apps vanish whenever an account closes, a subscription lapses, or a device resets. Storing lawful personal archives in open, standard formats such as FLAC, PCM WAV, and standard H.264/AAC MP4 guarantees any media player built 20 years from now can still decode your library.",
          "Adopt consistent directory naming (Artist/Year - Album/01 - Track Title.flac) and keep sidecar SHA-256 checksum manifests alongside archival folders so silent disk bit-rot can be detected early."
        ],
        code: "# Generate reproducible SHA-256 verification checksums for an archive folder (PowerShell)\nGet-ChildItem -File | Get-FileHash -Algorithm SHA256 | Format-Table Hash, Path -AutoSize"
      }
    ]
  }
];
const CATEGORIES = ["All", "Forensics", "Audio Codecs", "Metadata", "Containers", "Archiving"];
function GuidesHub({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  useDocumentMetadata({
    title: "Audio & Media Engineering Guides | SonicWave Knowledge Base",
    description: "Original technical articles on MP3 spectral forensics, Opus vs AAC vs FLAC codecs, ID3v2/Vorbis metadata architecture, FFmpeg DASH muxing, and digital archiving.",
    canonical: "https://sonicwave.js.org/guides"
  });
  const filteredGuides = selectedCategory === "All" ? ENGINEERING_GUIDES : ENGINEERING_GUIDES.filter((g) => g.category === selectedCategory);
  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "guides", onNavigate, children: [
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "TECHNICAL KNOWLEDGE BASE • AUDIO & MEDIA ENGINEERING" }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Engineering Guides & Reference Articles" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Authored by Ansh Khare & SonicWave Contributors • Updated December 2026" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }, children: [
      /* @__PURE__ */ jsxs("div", { style: { flex: "1 1 360px" }, children: [
        /* @__PURE__ */ jsxs("h2", { className: "legal-callout-title", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
          /* @__PURE__ */ jsx(Activity, { size: 17, style: { color: "var(--cursor-primary-text)" }, "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { children: "Offline Studio: Audio Analyser & Audio Editor" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "legal-callout-text", style: { marginBottom: 0 }, children: "Inspect MP3/FLAC spectral ceilings, trim clips, add fade-in/out curves, and normalize peaks to -1.0 dBFS directly inside the SonicWave Desktop & Android app." })
      ] }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/download",
          className: "cursor-button-primary cursor-btn-sm",
          onClick: (e) => go(e, "download", "/download"),
          children: [
            /* @__PURE__ */ jsx("span", { children: "Download App" }),
            /* @__PURE__ */ jsx(ArrowRight, { size: 14, "aria-hidden": "true" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }, role: "group", "aria-label": "Filter guides by category", children: CATEGORIES.map((cat) => {
      const active = selectedCategory === cat;
      return /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => setSelectedCategory(cat),
          className: "cursor-button-secondary cursor-btn-sm",
          style: {
            backgroundColor: active ? "var(--cursor-ink)" : "var(--cursor-surface-2)",
            color: active ? "var(--cursor-canvas-deep)" : "var(--cursor-ink-muted)",
            borderColor: active ? "transparent" : "var(--cursor-hairline)"
          },
          children: cat
        },
        cat
      );
    }) }),
    /* @__PURE__ */ jsx("section", { className: "legal-section", children: /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: filteredGuides.map((guide) => /* @__PURE__ */ jsxs(
      "article",
      {
        className: "legal-card-box",
        style: { display: "flex", flexDirection: "column", gap: 10 },
        children: [
          /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
            /* @__PURE__ */ jsxs("span", { style: { fontSize: 12, fontFamily: "var(--cursor-font-mono)", color: "var(--cursor-primary-text)", fontWeight: 500 }, children: [
              guide.category,
              " • Published ",
              guide.publishedAt
            ] }),
            /* @__PURE__ */ jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--cursor-ink-subtle)", fontFamily: "var(--cursor-font-mono)" }, children: [
              /* @__PURE__ */ jsx(Clock, { size: 12, "aria-hidden": "true" }),
              guide.readTime
            ] })
          ] }),
          /* @__PURE__ */ jsx("h2", { style: { margin: 0, fontSize: 19 }, children: /* @__PURE__ */ jsx(
            "a",
            {
              href: `/guides/${guide.slug}`,
              onClick: (e) => go(e, `guide-${guide.slug}`, `/guides/${guide.slug}`),
              style: { color: "var(--cursor-ink)", textDecoration: "none" },
              children: guide.title
            }
          ) }),
          /* @__PURE__ */ jsx("p", { style: { margin: 0, color: "var(--cursor-ink-muted)" }, children: guide.summary }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(
            "a",
            {
              href: `/guides/${guide.slug}`,
              onClick: (e) => go(e, `guide-${guide.slug}`, `/guides/${guide.slug}`),
              style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, fontWeight: 500 },
              children: [
                /* @__PURE__ */ jsx(BookOpen, { size: 14, "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { children: "Read full guide" }),
                /* @__PURE__ */ jsx(ArrowRight, { size: 13, "aria-hidden": "true" })
              ]
            }
          ) })
        ]
      },
      guide.slug
    )) }) }),
    /* @__PURE__ */ jsx("section", { className: "legal-section", children: /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { style: { margin: "0 0 6px" }, children: "Ongoing Curation & Release History" }),
        /* @__PURE__ */ jsx("p", { style: { margin: 0 }, children: "Review recent platform updates, security audits, web utilities, and documentation revisions." })
      ] }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/changelog",
          className: "cursor-button-secondary cursor-btn-sm",
          onClick: (e) => go(e, "changelog", "/changelog"),
          children: [
            /* @__PURE__ */ jsx(History, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { children: "View Engineering Changelog" })
          ]
        }
      )
    ] }) })
  ] });
}
function GuideArticle({ slug, onNavigate }) {
  const guide = ENGINEERING_GUIDES.find((g) => g.slug === slug) || ENGINEERING_GUIDES[0];
  const related = ENGINEERING_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);
  useDocumentMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    canonical: guide.canonical
  });
  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: guide.title,
    description: guide.metaDescription,
    url: guide.canonical,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Person",
      name: guide.author
    },
    publisher: {
      "@type": "Organization",
      name: "SonicWave",
      url: "https://sonicwave.js.org/"
    }
  };
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "guides", onNavigate, children: [
    /* @__PURE__ */ jsx("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) } }),
    /* @__PURE__ */ jsx("div", { style: { marginBottom: 20 }, children: /* @__PURE__ */ jsxs(
      "a",
      {
        href: "/guides",
        onClick: (e) => go(e, "guides", "/guides"),
        className: "cursor-button-secondary cursor-btn-sm",
        children: [
          /* @__PURE__ */ jsx(ArrowLeft, { size: 13, "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { children: "All Engineering Guides" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxs("header", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsxs("div", { className: "legal-eyebrow-tag", children: [
        guide.category.toUpperCase(),
        " • TECHNICAL ARTICLE"
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: guide.title }),
      /* @__PURE__ */ jsxs("p", { className: "legal-effective-date", style: { display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }, children: [
        /* @__PURE__ */ jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ jsx(User, { size: 12, "aria-hidden": "true" }),
          " ",
          guide.author
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Published ",
          guide.publishedAt
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Updated ",
          guide.updatedAt
        ] }),
        /* @__PURE__ */ jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5 }, children: [
          /* @__PURE__ */ jsx(Clock, { size: 12, "aria-hidden": "true" }),
          " ",
          guide.readTime
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsx("h2", { className: "legal-callout-title", children: "Key Engineering Takeaway" }),
      /* @__PURE__ */ jsx("p", { className: "legal-callout-text", style: { marginBottom: 0 }, children: guide.summary })
    ] }),
    guide.sections.map((section, idx) => /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsxs("h2", { children: [
        idx + 1,
        ". ",
        section.heading
      ] }),
      section.paragraphs.map((p, pIdx) => /* @__PURE__ */ jsx("p", { children: p }, pIdx)),
      section.table && /* @__PURE__ */ jsx("div", { style: { overflowX: "auto", margin: "16px 0" }, children: /* @__PURE__ */ jsxs("table", { className: "legal-table", style: { width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13.5 }, children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { style: { borderBottom: "1px solid var(--cursor-hairline-strong)", color: "var(--cursor-ink)" }, children: section.table.headers.map((h) => /* @__PURE__ */ jsx("th", { style: { padding: "10px 12px" }, children: h }, h)) }) }),
        /* @__PURE__ */ jsx("tbody", { children: section.table.rows.map((row, rIdx) => /* @__PURE__ */ jsx("tr", { style: { borderBottom: "1px solid var(--cursor-hairline)" }, children: row.map((cell, cIdx) => /* @__PURE__ */ jsx(
          "td",
          {
            style: {
              padding: "10px 12px",
              color: cIdx === 0 ? "var(--cursor-ink)" : "var(--cursor-ink-muted)",
              fontWeight: cIdx === 0 ? 500 : 400
            },
            children: cell
          },
          cIdx
        )) }, rIdx)) })
      ] }) }),
      section.code && /* @__PURE__ */ jsx(
        "pre",
        {
          style: {
            backgroundColor: "var(--cursor-canvas-deep)",
            color: "var(--cursor-ink)",
            padding: "14px 16px",
            borderRadius: 8,
            fontSize: 12.5,
            fontFamily: "var(--cursor-font-mono)",
            border: "1px solid var(--cursor-hairline)",
            overflowX: "auto",
            margin: "12px 0 0"
          },
          children: /* @__PURE__ */ jsx("code", { children: section.code })
        }
      )
    ] }, idx)),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "Run Offline in the SonicWave App" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Inspect audio headers, trim clips, and normalize peak headroom offline inside the",
        " ",
        /* @__PURE__ */ jsx("a", { href: "/download", onClick: (e) => go(e, "download", "/download"), children: "SonicWave Desktop & Android App" }),
        "."
      ] }),
      /* @__PURE__ */ jsx("h3", { style: { marginTop: 24 }, children: "Related Engineering Guides" }),
      /* @__PURE__ */ jsx("div", { className: "legal-grid-two", style: { marginTop: 12 }, children: related.map((item) => /* @__PURE__ */ jsxs(
        "a",
        {
          href: `/guides/${item.slug}`,
          onClick: (e) => go(e, `guide-${item.slug}`, `/guides/${item.slug}`),
          className: "legal-card-box",
          style: { textDecoration: "none", display: "flex", flexDirection: "column", gap: 6 },
          children: [
            /* @__PURE__ */ jsxs("span", { style: { fontSize: 11.5, fontFamily: "var(--cursor-font-mono)", color: "var(--cursor-primary-text)" }, children: [
              item.category,
              " • ",
              item.readTime
            ] }),
            /* @__PURE__ */ jsx("strong", { style: { color: "var(--cursor-ink)", fontSize: 14.5 }, children: item.title }),
            /* @__PURE__ */ jsxs("span", { style: { fontSize: 12.5, color: "var(--cursor-ink-muted)", display: "inline-flex", alignItems: "center", gap: 4 }, children: [
              "Read article ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 12, "aria-hidden": "true" })
            ] })
          ]
        },
        item.slug
      )) })
    ] })
  ] });
}
const RELEASES = [
  {
    date: "2026-12-09",
    tag: "Web Utility & Knowledge Base",
    icon: BookOpen,
    title: "Browser Audio Utilities, Engineering Guides & Route Pre-Rendering",
    items: [
      "Launched the 100% client-side Audio Inspector & Bitrate Forensics Analyzer (/tools/audio-analyzer) and Browser Audio Trimmer, Fade & Peak Normalizer (/tools/audio-editor) with zero uploads.",
      "Published five technical engineering articles under /guides covering fake 320k MP3 detection, Opus/AAC/FLAC/WAV architecture, ID3v2/Vorbis metadata framing, DASH faststart muxing, and digital preservation.",
      "Implemented build-time static HTML pre-rendering so every public route serves unique <title>, <meta description>, canonical links, JSON-LD, and full readable DOM content on first byte."
    ]
  },
  {
    date: "2026-11-25",
    tag: "UI & Mobile Packaging",
    icon: Cpu,
    title: "Download Hub Matrix, Carousel Filmstrip & Android Foreground Service",
    items: [
      "Aligned the 4-card Download Center (/download) across Windows Native Installer (.exe), Android APK (.apk), Windows Portable ZIP, and macOS Package (.zip) with OS auto-detection.",
      "Added multi-item social photo/carousel extraction (server/photoResolver.js) with in-memory PKZip batching and interactive lightbox gallery.",
      "Upgraded the standalone Android application with ConversionForegroundService, Scoped Storage MediaStore downloads, and R8 resource shrinking."
    ]
  },
  {
    date: "2026-11-10",
    tag: "Security & Platform Hardening",
    icon: ShieldCheck,
    title: "SSRF Confinement, Path Validation & Desktop Electron Isolation",
    items: [
      "Added private IPv4/loopback/cloud metadata SSRF blocking and strict downloads directory containment for streaming and download endpoints.",
      "Replaced shell-string binary invocations in server/binManager.js with explicit argument arrays (execFileSync / spawn) and added concurrent conversion limits.",
      "Hardened Electron desktop isolation (contextIsolation, sandbox, hardware acceleration guard) and published formal Legal, Privacy, Copyright, and About documentation."
    ]
  },
  {
    date: "2026-10-27",
    tag: "v1.0.0 Initial Release",
    icon: Wrench,
    title: "SonicWave Core Studio, Local 16-Stream Engine & Technical Docs",
    items: [
      "Released SonicWave v1.0.0 with local yt-dlp and FFmpeg 6.1.1 integration supporting 320 kbps MP3, M4A stream copy, FLAC, WAV, and 1080p MP4.",
      "Built SSE real-time progress reporting, HTTP 206 byte-range audio seeking, and automatic ID3 metadata & cover art embedding.",
      "Published Installation Guide (/install), Supported Platforms matrix (/supported-platforms), and Troubleshooting knowledge base (/troubleshooting)."
    ]
  }
];
function ChangelogPage({ onNavigate }) {
  useDocumentMetadata({
    title: "Engineering Changelog & Release Notes | SonicWave",
    description: "Track ongoing SonicWave updates, web audio utilities, technical articles, security hardening, and Windows, macOS, and Android engine releases.",
    canonical: "https://sonicwave.js.org/changelog"
  });
  const go = (e, view, path) => {
    if (e) e.preventDefault();
    if (onNavigate) onNavigate(view, path);
    else window.location.href = path;
  };
  return /* @__PURE__ */ jsxs(DocsLayout, { activeTab: "changelog", onNavigate, children: [
    /* @__PURE__ */ jsxs("div", { className: "legal-header-block", children: [
      /* @__PURE__ */ jsx("div", { className: "legal-eyebrow-tag", children: "ONGOING CURATION • RELEASE HISTORY • MAINTENANCE LOG" }),
      /* @__PURE__ */ jsx("h1", { className: "legal-page-h1", children: "Engineering Changelog & Release Notes" }),
      /* @__PURE__ */ jsx("p", { className: "legal-effective-date", children: "Continuous Maintenance Record • Latest Revision: December 9, 2026" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "legal-callout-card", children: [
      /* @__PURE__ */ jsxs("h2", { className: "legal-callout-title", style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        /* @__PURE__ */ jsx(History, { size: 16, style: { color: "var(--cursor-primary-text)" }, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("span", { children: "Active Project Maintenance" })
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "legal-callout-text", style: { marginBottom: 0 }, children: [
        "This changelog tracks verified updates across SonicWave’s web tools, technical guides, security hardening, and cross-platform builds. Source history is publicly inspectable in our",
        " ",
        /* @__PURE__ */ jsx("a", { href: "https://github.com/ANShKhare-ux/YTMP3", target: "_blank", rel: "noopener noreferrer", children: "GitHub repository" }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "legal-section", children: /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: RELEASES.map((rel) => {
      const Icon = rel.icon;
      return /* @__PURE__ */ jsxs("div", { className: "legal-card-box", children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontFamily: "var(--cursor-font-mono)", color: "var(--cursor-primary-text)", fontWeight: 500 }, children: [
            /* @__PURE__ */ jsx(Icon, { size: 13, "aria-hidden": "true" }),
            rel.tag
          ] }),
          /* @__PURE__ */ jsx("span", { style: { fontSize: 12, fontFamily: "var(--cursor-font-mono)", color: "var(--cursor-ink-subtle)" }, children: rel.date })
        ] }),
        /* @__PURE__ */ jsx("h2", { style: { margin: "0 0 10px", fontSize: 18 }, children: rel.title }),
        /* @__PURE__ */ jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: rel.items.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item }, idx)) })
      ] }, rel.date);
    }) }) }),
    /* @__PURE__ */ jsxs("section", { className: "legal-section", children: [
      /* @__PURE__ */ jsx("h2", { children: "Explore Technical Articles & Desktop App" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Browse our",
        " ",
        /* @__PURE__ */ jsx("a", { href: "/guides", onClick: (e) => go(e, "guides", "/guides"), children: "Audio & Media Engineering Guides" }),
        " ",
        "or",
        " ",
        /* @__PURE__ */ jsx("a", { href: "/download", onClick: (e) => go(e, "download", "/download"), children: "download the SonicWave app" }),
        "."
      ] })
    ] })
  ] });
}
function resolveRoute(pathname, hash) {
  var _a;
  if (pathname === "/guides" || hash === "#guides" || hash === "#/guides") return "guides";
  if (pathname === "/changelog" || hash === "#changelog" || hash === "#/changelog") return "changelog";
  if (pathname.startsWith("/guides/")) {
    const slug = pathname.slice("/guides/".length);
    if (ENGINEERING_GUIDES.some((g) => g.slug === slug)) return `guide-${slug}`;
  }
  if (pathname === "/about" || pathname === "/about-us" || hash === "#about" || hash === "#/about" || hash === "#about-us" || hash === "#/about-us") return "about";
  if (pathname === "/download" || pathname === "/downloads" || hash === "#download" || hash === "#/download" || hash === "#downloads" || hash === "#/downloads") return "download";
  if (pathname === "/install" || hash === "#install" || hash === "#/install") return "install";
  if (pathname === "/supported-platforms" || hash === "#supported-platforms" || hash === "#/supported-platforms") return "platforms-guide";
  if (pathname === "/troubleshooting" || hash === "#troubleshooting" || hash === "#/troubleshooting") return "troubleshooting";
  if (pathname.startsWith("/convert")) return "guides";
  if (pathname === "/privacy" || hash === "#privacy" || hash === "#/privacy") return "privacy";
  if (pathname === "/terms" || hash === "#terms" || hash === "#/terms") return "terms";
  if (pathname === "/copyright-acceptable-use" || hash === "#copyright-acceptable-use" || hash === "#/copyright-acceptable-use") return "copyright";
  if (pathname === "/contact" || hash === "#contact" || hash === "#/contact") return "contact";
  if (pathname === "/landing" || hash === "#landing" || hash === "#/landing") return "landing";
  if (pathname === "/app" || hash === "#app" || hash === "#/app" || typeof window !== "undefined" && ((_a = window.sonicWaveDesktop) == null ? void 0 : _a.isDesktop)) return "app";
  if (pathname === "/404" || hash === "#404" || hash === "#/404") return "not-found";
  if (pathname === "/" || pathname === "") return "landing";
  return "not-found";
}
function getInitialRoute(initialPath) {
  if (initialPath) {
    const clean = initialPath.replace(/\/$/, "") || "/";
    return resolveRoute(clean, "");
  }
  if (typeof window === "undefined") return "landing";
  const pathname = window.location.pathname.replace(/\/$/, "") || "/";
  const hash = window.location.hash;
  return resolveRoute(pathname, hash);
}
function App({ initialPath }) {
  var _a;
  const [currentView, setCurrentView] = useState(() => getInitialRoute(initialPath));
  const [transitionDir, setTransitionDir] = useState("none");
  const historyIdxRef = useRef(
    typeof window !== "undefined" && typeof ((_a = window.history.state) == null ? void 0 : _a.__swIdx) === "number" ? window.history.state.__swIdx : 0
  );
  const navigateTo = (view, path) => {
    const dir = view === "landing" && currentView !== "landing" ? "backward" : "forward";
    setTransitionDir(dir);
    setCurrentView(view);
    if (path) {
      const nextIdx = historyIdxRef.current + 1;
      historyIdxRef.current = nextIdx;
      window.history.pushState({ __swIdx: nextIdx }, "", path);
      window.scrollTo(0, 0);
    }
  };
  useEffect(() => {
    var _a2;
    if (typeof ((_a2 = window.history.state) == null ? void 0 : _a2.__swIdx) !== "number") {
      window.history.replaceState({ ...window.history.state || {}, __swIdx: 0 }, "");
      historyIdxRef.current = 0;
    }
    const handlePopState = (e) => {
      var _a3;
      const nextIdx = typeof ((_a3 = e.state) == null ? void 0 : _a3.__swIdx) === "number" ? e.state.__swIdx : 0;
      setTransitionDir(nextIdx < historyIdxRef.current ? "backward" : "forward");
      historyIdxRef.current = nextIdx;
      const pathname = window.location.pathname.replace(/\/$/, "") || "/";
      setCurrentView(resolveRoute(pathname, window.location.hash));
    };
    const handleHashChange = () => {
      const pathname = window.location.pathname.replace(/\/$/, "") || "/";
      const nextView = resolveRoute(pathname, window.location.hash);
      setTransitionDir(nextView === "landing" ? "backward" : "forward");
      setCurrentView(nextView);
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);
  const renderCurrentView = () => {
    if (currentView === "guides") {
      return /* @__PURE__ */ jsx(GuidesHub, { onNavigate: navigateTo });
    }
    if (currentView.startsWith("guide-")) {
      return /* @__PURE__ */ jsx(GuideArticle, { slug: currentView.slice("guide-".length), onNavigate: navigateTo });
    }
    if (currentView === "changelog") {
      return /* @__PURE__ */ jsx(ChangelogPage, { onNavigate: navigateTo });
    }
    if (currentView === "download") {
      return /* @__PURE__ */ jsx(DownloadPage, { onNavigate: navigateTo });
    }
    if (currentView === "install") {
      return /* @__PURE__ */ jsx(InstallGuide, { onNavigate: navigateTo });
    }
    if (currentView === "platforms-guide") {
      return /* @__PURE__ */ jsx(SupportedPlatforms, { onNavigate: navigateTo });
    }
    if (currentView === "troubleshooting") {
      return /* @__PURE__ */ jsx(TroubleshootingGuide, { onNavigate: navigateTo });
    }
    if (currentView === "convert-youtube-to-mp3") {
      return /* @__PURE__ */ jsx(ConverterGuide, { slug: "youtube-to-mp3", onNavigate: navigateTo });
    }
    if (currentView === "convert-youtube-to-wav") {
      return /* @__PURE__ */ jsx(ConverterGuide, { slug: "youtube-to-wav", onNavigate: navigateTo });
    }
    if (currentView === "convert-soundcloud-to-mp3") {
      return /* @__PURE__ */ jsx(ConverterGuide, { slug: "soundcloud-to-mp3", onNavigate: navigateTo });
    }
    if (currentView === "convert-instagram-reels-to-mp4") {
      return /* @__PURE__ */ jsx(ConverterGuide, { slug: "instagram-reels-to-mp4", onNavigate: navigateTo });
    }
    if (currentView === "about") {
      return /* @__PURE__ */ jsx(AboutUs, { onNavigate: navigateTo });
    }
    if (currentView === "privacy") {
      return /* @__PURE__ */ jsx(PrivacyPolicy, { onNavigate: navigateTo });
    }
    if (currentView === "terms") {
      return /* @__PURE__ */ jsx(TermsOfUse, { onNavigate: navigateTo });
    }
    if (currentView === "copyright") {
      return /* @__PURE__ */ jsx(CopyrightPolicy, { onNavigate: navigateTo });
    }
    if (currentView === "contact") {
      return /* @__PURE__ */ jsx(ContactSupport, { onNavigate: navigateTo });
    }
    if (currentView === "not-found") {
      return /* @__PURE__ */ jsx(NotFound, { onNavigate: navigateTo });
    }
    return /* @__PURE__ */ jsx("div", { className: "cursor-landing-wrapper", children: /* @__PURE__ */ jsx(LandingPage, { onNavigate: navigateTo }) });
  };
  const transitionClass = transitionDir === "forward" ? "sw-page-transition sw-slide-forward" : transitionDir === "backward" ? "sw-page-transition sw-slide-backward" : "";
  return /* @__PURE__ */ jsx("div", { className: transitionClass, children: renderCurrentView() }, currentView);
}
const BASE_URL = "https://sonicwave.js.org";
const STATIC_ROUTES = [
  {
    path: "/",
    view: "landing",
    title: "SonicWave — Offline Media Studio & Codec Engineering Guides",
    description: "Explore FFmpeg codec engineering guides or run our open-source offline desktop and Android media utility with built-in Audio Analyser and Audio Editor.",
    canonical: `${BASE_URL}/`
  },
  {
    path: "/guides",
    view: "guides",
    title: "Audio & Media Engineering Guides | SonicWave Knowledge Base",
    description: "Original technical articles on MP3 spectral forensics, Opus vs AAC vs FLAC codecs, ID3v2/Vorbis metadata architecture, FFmpeg DASH muxing, and digital archiving.",
    canonical: `${BASE_URL}/guides`
  },
  ...ENGINEERING_GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    view: `guide-${g.slug}`,
    title: g.metaTitle,
    description: g.metaDescription,
    canonical: g.canonical,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: g.title,
      description: g.metaDescription,
      url: g.canonical,
      datePublished: g.publishedAt,
      dateModified: g.updatedAt,
      author: { "@type": "Person", name: g.author },
      publisher: { "@type": "Organization", name: "SonicWave", url: `${BASE_URL}/` }
    }
  })),
  {
    path: "/changelog",
    view: "changelog",
    title: "Engineering Changelog & Release Notes | SonicWave",
    description: "Track ongoing SonicWave updates, web audio utilities, technical articles, security hardening, and Windows, macOS, and Android engine releases.",
    canonical: `${BASE_URL}/changelog`
  },
  {
    path: "/download",
    view: "download",
    title: "Download SonicWave : Official Windows, Android & macOS Installers",
    description: "Download SonicWave v1.0.0 for Windows (Custom Native Installer & Portable ZIP), Android (Embedded Engine APK), and macOS. Free, open-source offline audio utility.",
    canonical: `${BASE_URL}/download`
  },
  {
    path: "/install",
    view: "install",
    title: "SonicWave Installation Guide : Windows, macOS & Android Setup",
    description: "Step-by-step installation instructions for SonicWave on Windows 11/10, macOS (Apple Silicon & Intel), and Android phones.",
    canonical: `${BASE_URL}/install`
  },
  {
    path: "/supported-platforms",
    view: "platforms-guide",
    title: "Supported Platforms & Media Formats : SonicWave Audio & Video Specs",
    description: "Technical guide to supported audio/video containers, 320 kbps MP3, FLAC, WAV, AAC, and 1080p MP4 FFmpeg specifications in SonicWave.",
    canonical: `${BASE_URL}/supported-platforms`
  },
  {
    path: "/troubleshooting",
    view: "troubleshooting",
    title: "SonicWave Troubleshooting & Diagnostic Guide : Fix Common Issues",
    description: "Diagnose and resolve common issues in SonicWave for Windows and Android, including SmartScreen popups, Android APK sideloading permissions, and FFmpeg binary checks.",
    canonical: `${BASE_URL}/troubleshooting`
  },
  {
    path: "/about",
    view: "about",
    title: "About Us : SonicWave Open-Source Media Project",
    description: "Learn about SonicWave, our mission to provide clean local media tools, our open-source philosophy, engineering standards, and the team behind the software.",
    canonical: `${BASE_URL}/about`
  },
  {
    path: "/privacy",
    view: "privacy",
    title: "Privacy Policy : SonicWave Media Utility",
    description: "Learn how data, local audio processing, browser tools, storage, and device privacy are handled across the SonicWave website and desktop utility.",
    canonical: `${BASE_URL}/privacy`
  },
  {
    path: "/terms",
    view: "terms",
    title: "Terms of Use : SonicWave Media Utility",
    description: "Review the terms of use for SonicWave. Understand permitted personal use, software licensing under MIT, disclaimers, and user responsibilities.",
    canonical: `${BASE_URL}/terms`
  },
  {
    path: "/copyright-acceptable-use",
    view: "copyright",
    title: "Copyright & Acceptable Use Policy : SonicWave",
    description: "Guidelines on authorized personal archiving, Creative Commons media, copyright compliance, and acceptable use of the SonicWave software.",
    canonical: `${BASE_URL}/copyright-acceptable-use`
  },
  {
    path: "/contact",
    view: "contact",
    title: "Contact & Support : SonicWave Media Utility",
    description: "Get in touch with the SonicWave maintainers. Access direct email support, community troubleshooting guides, binary updates, and open-source GitHub issue tracking.",
    canonical: `${BASE_URL}/contact`
  }
];
function getRouteMeta(pathname) {
  const normalized = (pathname || "/").replace(/\/$/, "") || "/";
  return STATIC_ROUTES.find((r) => r.path === normalized) || {
    path: normalized,
    view: "not-found",
    title: "404: Page Not Found : SonicWave",
    description: "The requested page could not be found. Return to the SonicWave homepage or engineering guides.",
    canonical: `${BASE_URL}/404`,
    noindex: true
  };
}
function renderRoute(pathname) {
  const html = renderToString(/* @__PURE__ */ jsx(App, { initialPath: pathname }));
  const meta = getRouteMeta(pathname);
  return { html, meta };
}
export {
  STATIC_ROUTES,
  getRouteMeta,
  renderRoute
};
