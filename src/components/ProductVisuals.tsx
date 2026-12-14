import React from "react";
import TiltCard3D from "./TiltCard3D";

/**
 * Hero centerpiece: Layered 2026/27 3D Android device hardware stage + technical
 * engineering spec stack. Strictly uses brand palette (#08090A, #141719, #1B1F21, #F4C542, #F7F7F5).
 */
export function HeroStudioVisual() {
  return (
    <div className="stage-3d relative mx-auto w-full max-w-[32rem] select-none" aria-hidden="true">
      {/* Subtle architectural corner registration marks */}
      <span className="pointer-events-none absolute -left-2 -top-2 font-mono text-xs" style={{ color: "var(--accent)", opacity: 0.65 }}>
        +
      </span>
      <span className="pointer-events-none absolute -right-2 -top-2 font-mono text-xs" style={{ color: "var(--fg-soft)", opacity: 0.45 }}>
        +
      </span>
      <span className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs" style={{ color: "var(--fg-soft)", opacity: 0.45 }}>
        +
      </span>
      <span className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs" style={{ color: "var(--accent)", opacity: 0.65 }}>
        +
      </span>

      <TiltCard3D
        maxTilt={5}
        className="surface-elevated slab-3d premium-bevel relative rounded-2xl p-4 sm:p-6"
        style={{
          backgroundColor: "var(--bg-deep)",
          borderColor: "var(--line-strong)",
        }}
      >
        {/* Top Engineering Frame Bar */}
        <div className="depth-layer-1 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--line)" }}>
          <div className="flex items-center gap-2">
            <span className="dial-pulse h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--fg-soft)" }}>
              RN Studio · 3D Build Matrix
            </span>
          </div>
          <span className="chip-3d rounded px-2 py-0.5 font-mono text-[10px]" style={{ color: "var(--accent)" }}>
            Android + Web
          </span>
        </div>

        <div className="mt-5 grid items-center gap-5 sm:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Physical 3D Elevated Android Device Silhouette */}
          <div className="ambient-float depth-layer-3 min-w-0">
            <div
              className="relative mx-auto w-full max-w-[13.5rem] rounded-[1.55rem] border p-3"
              style={{
                backgroundColor: "var(--bg-soft)",
                borderColor: "var(--line-strong)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.45), 0 28px 55px -16px rgba(0, 0, 0, 0.85)",
              }}
            >

            {/* Screen Inner */}
            <div
              className="rounded-[1.05rem] border p-3.5"
              style={{
                backgroundColor: "var(--bg-deep)",
                borderColor: "var(--line)",
              }}
            >
              {/* Status Bar + Camera Punch-hole */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px]" style={{ color: "var(--fg-soft)" }}>
                  09:41
                </span>
                <span
                  className="h-2 w-2 rounded-full border"
                  style={{ backgroundColor: "var(--surface)", borderColor: "var(--line-strong)" }}
                />
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-2.5 rounded-[1px]" style={{ backgroundColor: "var(--accent)" }} />
                </div>
              </div>

              {/* Mobile Screen UI: Precision Dial Graphic with soft OLED keylight */}
              <div className="relative mt-4 flex flex-col items-center">
                <span
                  className="pointer-events-none absolute top-1 h-20 w-20 rounded-full blur-xl"
                  style={{ backgroundColor: "rgba(var(--accent-rgb), 0.16)" }}
                />
                <svg className="relative" width="96" height="96" viewBox="0 0 96 96" fill="none">
                  <circle cx="48" cy="48" r="40" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="3 4" />
                  <circle cx="48" cy="48" r="30" stroke="var(--line)" strokeWidth="5" />
                  <path
                    className="stroke-draw"
                    d="M48 18 A30 30 0 1 1 22 63"
                    stroke="var(--accent)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="48" cy="48" r="4" fill="var(--accent)" />
                  <line x1="48" y1="48" x2="65" y2="33" stroke="var(--fg)" strokeWidth="2" strokeLinecap="round" />
                </svg>

                <p className="mt-2 font-serif text-lg font-medium tracking-tight" style={{ color: "var(--fg)" }}>
                  SmartAlarm
                </p>
                <p className="font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  Kotlin · Exact Trigger
                </p>
              </div>

              {/* Bottom Tactile Control Strip */}
              <div
                className="mt-4 flex items-center justify-between rounded-lg border px-2.5 py-2"
                style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}
              >
                <span className="font-mono text-[9px]" style={{ color: "var(--fg-soft)" }}>
                  Notifee Channel
                </span>
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase"
                  style={{ backgroundColor: "var(--accent)", color: "#08090A" }}
                >
                  Armed
                </span>
              </div>

              {/* Gesture Navigation Pill */}
              <div className="mt-3 flex justify-center">
                <span className="h-1 w-12 rounded-full" style={{ backgroundColor: "var(--line-strong)" }} />
              </div>
            </div>
          </div>
          </div>

          {/* Right: Layered 3D Engineering Artifact Stack */}
          <div className="depth-layer-2 min-w-0 space-y-3">
            {/* Web Platform Frame */}
            <div
              className="rounded-xl border p-3.5"
              style={{
                backgroundColor: "var(--bg-soft)",
                borderColor: "var(--line-strong)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 12px 24px -14px rgba(0,0,0,0.7)",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--line-strong)" }} />
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--line-strong)" }} />
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: "var(--fg-soft)" }}>
                  Next.js + TypeScript
                </span>
              </div>

              {/* Clean schematic wireframe */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-10 rounded-sm" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="h-2 flex-1 rounded-sm" style={{ backgroundColor: "var(--surface)" }} />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <span className="h-6 rounded-sm border" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-deep)" }} />
                  <span className="h-6 rounded-sm border" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-deep)" }} />
                  <span className="h-6 rounded-sm border" style={{ borderColor: "rgba(var(--accent-rgb), 0.35)", backgroundColor: "var(--bg-deep)" }} />
                </div>
              </div>
            </div>

            {/* 2D Game Frame Pacing Vector */}
            <div
              className="rounded-xl border p-3.5"
              style={{
                backgroundColor: "var(--bg-soft)",
                borderColor: "var(--line-strong)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 12px 24px -14px rgba(0,0,0,0.7)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--fg)" }}>
                  2D Android Games
                </span>
                <span className="font-mono text-[9px]" style={{ color: "var(--accent)" }}>
                  Touch Physics
                </span>
              </div>
              <svg className="mt-2.5 w-full" height="32" viewBox="0 0 200 32" fill="none">
                <path
                  className="stroke-draw"
                  d="M2 24 C 30 24, 40 8, 68 8 C 96 8, 106 24, 134 24 C 158 24, 170 10, 198 10"
                  stroke="var(--accent)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <circle cx="68" cy="8" r="3" fill="var(--accent)" />
                <circle cx="134" cy="24" r="3" fill="var(--fg)" />
                <circle cx="196" cy="10" r="3" fill="var(--accent)" />
              </svg>
            </div>

            {/* Release Packaging Seal */}
            <div
              className="chip-3d flex items-center justify-between rounded-xl px-3.5 py-2.5"
              style={{ backgroundColor: "var(--surface)" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--fg-soft)" }}>
                Google Play Console
              </span>
              <span className="font-mono text-[10px] font-medium" style={{ color: "var(--accent)" }}>
                Signed AAB ✓
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Rail */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 font-mono text-[9px] uppercase tracking-[0.14em]"
          style={{ borderColor: "var(--line)", color: "var(--fg-soft)" }}
        >
          <span>Kotlin · React Native</span>
          <span style={{ color: "var(--accent)" }}>Next.js 16 · Production Ready</span>
        </div>
      </TiltCard3D>
    </div>
  );
}

/**
 * Product UI composition for EarnPro (React Native + Firebase + Haptics).
 */
export function EarnProVisual() {
  return (
    <div className="stage-3d">
      <div
        className="slab-3d relative overflow-hidden rounded-xl border p-5"
        style={{
          backgroundColor: "var(--bg-deep)",
          borderColor: "var(--line-strong)",
        }}
        aria-hidden="true"
      >
        <div className="depth-layer-1 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--line)" }}>
          <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
            React Native · Cross-Platform
          </span>
          <span className="chip-3d rounded px-2 py-0.5 font-mono text-[10px]" style={{ color: "var(--accent)" }}>
            Firebase Sync
          </span>
        </div>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[0.85fr_1.15fr]">
          {/* Circular Progress / Ring Component */}
          <div
            className="depth-layer-2 flex flex-col items-center justify-center rounded-xl border p-4"
            style={{
              borderColor: "var(--line-strong)",
              backgroundColor: "var(--bg-soft)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 14px 28px -16px rgba(0,0,0,0.75)",
            }}
          >
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
            <circle cx="44" cy="44" r="34" stroke="var(--line-strong)" strokeWidth="6" />
            <path
              className="stroke-draw-on-view"
              d="M44 10 A34 34 0 1 1 15 62"
              stroke="var(--accent)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="44" cy="44" r="22" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 3" />
            <path
              className="stroke-draw-on-view"
              d="M36 44.5 L42 50.5 L53 38"
              stroke="var(--fg)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mt-2.5 font-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Reusable UI State
          </span>
        </div>

        {/* Navigation + Haptic Layer Stack */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border px-3.5 py-2.5" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span className="text-xs font-medium" style={{ color: "var(--fg)" }}>
                React Navigation
              </span>
            </div>
            <span className="font-mono text-[10px]" style={{ color: "var(--fg-soft)" }}>
              Stack + Tabs
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border px-3.5 py-2.5" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--fg-soft)" }} />
              <span className="text-xs font-medium" style={{ color: "var(--fg)" }}>
                Haptic Feedback
              </span>
            </div>
            <span className="font-mono text-[10px]" style={{ color: "var(--accent)" }}>
              Tactile
            </span>
          </div>

          <div className="depth-layer-2 flex items-center justify-between rounded-xl border px-3.5 py-2.5" style={{ borderColor: "var(--line-strong)", backgroundColor: "var(--bg-soft)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 10px 20px -14px rgba(0,0,0,0.65)" }}>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span className="text-xs font-medium" style={{ color: "var(--fg)" }}>
                Cloud Auth &amp; Store
              </span>
            </div>
            <span className="font-mono text-[10px]" style={{ color: "var(--fg-soft)" }}>
              Realtime
            </span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

/**
 * Product UI composition for SmartAlarm (Native Kotlin + AlarmManager + Notifee).
 */
export function SmartAlarmVisual() {
  return (
    <div className="stage-3d">
      <div
        className="slab-3d relative overflow-hidden rounded-xl border p-5"
        style={{
          backgroundColor: "var(--bg-deep)",
          borderColor: "var(--line-strong)",
        }}
        aria-hidden="true"
      >
        <div className="depth-layer-1 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--line)" }}>
          <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
            Native Android · Kotlin
          </span>
          <span className="chip-3d rounded px-2 py-0.5 font-mono text-[10px]" style={{ color: "var(--accent)" }}>
            AlarmManager + Notifee
          </span>
        </div>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[0.85fr_1.15fr]">
          {/* Precision Time Module */}
          <div
            className="depth-layer-2 flex flex-col justify-between rounded-xl border p-4"
            style={{
              borderColor: "var(--line-strong)",
              backgroundColor: "var(--bg-soft)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 14px 28px -16px rgba(0,0,0,0.75)",
            }}
          >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Next Trigger
            </span>
            <span className="dial-pulse h-2 w-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
          </div>
          <p className="mt-3 font-serif text-3xl font-medium tracking-tight" style={{ color: "var(--fg)" }}>
            06:30
          </p>
          <p className="mt-1 font-mono text-[10px]" style={{ color: "var(--fg-soft)" }}>
            Wake Schedule · Exact
          </p>
        </div>

        {/* Android Lifecycle Timeline */}
        <div className="space-y-2.5 font-mono text-[11px]">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}>
            <span style={{ color: "var(--fg-soft)" }}>API</span>
            <span style={{ color: "var(--fg)" }}>Exact AlarmManager</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}>
            <span style={{ color: "var(--fg-soft)" }}>Service</span>
            <span style={{ color: "var(--fg)" }}>Foreground Notify</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5" style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-soft)" }}>
            <span style={{ color: "var(--fg-soft)" }}>State</span>
            <span style={{ color: "var(--accent)" }}>Reboot Persistent</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
