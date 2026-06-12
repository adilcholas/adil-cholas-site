"use client";

import { motion, useReducedMotion } from "framer-motion";

const NODES = ["Business", "Technology", "Design", "Execution"];

/**
 * The brand signature: four nodes on one continuous line.
 * - variant "hero": draws itself on load, full labels
 * - variant "interactive": highlights the node matching `active`
 * - variant "divider": a quiet 30%-scale echo used between page regions
 */
export function Spine({
  variant = "hero",
  active = -1,
}: {
  variant?: "hero" | "interactive" | "divider";
  active?: number;
}) {
  const reduce = useReducedMotion();

  if (variant === "divider") {
    return (
      <svg
        viewBox="0 0 1060 24"
        className="w-full"
        aria-hidden="true"
        role="presentation"
      >
        <defs>
          <linearGradient id="spine-div" x1="0" x2="1">
            <stop offset="0" stopColor="#6C7BF4" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#9DA8FF" />
            <stop offset="1" stopColor="#6C7BF4" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <line x1="20" y1="12" x2="1040" y2="12" stroke="url(#spine-div)" strokeWidth="1" />
        {[160, 440, 720, 1000].map((x) => (
          <circle key={x} cx={x} cy="12" r="3" fill="#0B0C0F" stroke="#6C7BF4" strokeWidth="1" />
        ))}
      </svg>
    );
  }

  const positions = [160, 440, 720, 1000];

  return (
    <svg
      viewBox="0 0 1060 120"
      className="w-full"
      role="img"
      aria-label="Brand signature: Business, Technology, Design and Execution connected on one line."
    >
      <defs>
        <linearGradient id="spine-main" x1="0" x2="1">
          <stop offset="0" stopColor="#6C7BF4" stopOpacity="0.25" />
          <stop offset="0.5" stopColor="#9DA8FF" />
          <stop offset="1" stopColor="#6C7BF4" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <path
        d="M 20 60 H 1040"
        fill="none"
        stroke="url(#spine-main)"
        strokeWidth="1.5"
        className={variant === "hero" && !reduce ? "spine-path" : undefined}
      />

      {positions.map((x, i) => {
        const isActive = active === i;
        return (
          <g key={x}>
            {isActive && (
              <circle cx={x} cy="60" r="14" fill="#6C7BF4" opacity="0.18">
                <animate attributeName="r" values="10;16;10" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
            <circle
              cx={x}
              cy="60"
              r={isActive ? 6.5 : 5}
              fill={isActive ? "#9DA8FF" : "#0B0C0F"}
              stroke={isActive ? "#9DA8FF" : "#6C7BF4"}
              strokeWidth="1.5"
              style={{ transition: "all 0.3s cubic-bezier(0.2,0,0,1)" }}
            />
            <text
              x={x}
              y="92"
              textAnchor="middle"
              className="font-mono"
              fontSize="11"
              letterSpacing="0.14em"
              fill={isActive ? "#9DA8FF" : "#6E7480"}
              style={{ transition: "fill 0.3s" }}
            >
              {NODES[i].toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
