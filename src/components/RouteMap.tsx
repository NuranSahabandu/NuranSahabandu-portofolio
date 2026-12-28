"use client";

import { useState } from "react";
import { stations, type StationId } from "@/content";

type Place = { x: number; y: number; trace: string; label?: "above" | "below" };

/** Landscape map, drawn in a 1440 x 560 frame. Lines run past both edges. */
const WIDE = {
  lines: [
    { id: "checks", d: "M170 370C270 370 250 220 350 220H720C820 220 800 370 900 370" },
    { id: "machines", d: "M300 370C400 370 380 490 480 490H720C820 490 800 370 900 370" },
    { id: "traffic", d: "M960 370C1060 370 1030 80 1130 80H3440" },
    { id: "main", d: "M-2000 370H3440" },
  ],
  places: {
    git: { x: 170, y: 370, label: "below", trace: "M-2000 370H170" },
    "github-actions": { x: 540, y: 220, label: "above", trace: "M-2000 370H170C270 370 250 220 350 220H540" },
    docker: { x: 960, y: 370, label: "below", trace: "M-2000 370H960" },
    nginx: { x: 1160, y: 80, label: "above", trace: "M-2000 370H960C1060 370 1030 80 1130 80H1160" },
    "docker-swarm": { x: 1290, y: 80, label: "above", trace: "M-2000 370H960C1060 370 1030 80 1130 80H1290" },
    kubernetes: { x: 1230, y: 370, label: "below", trace: "M-2000 370H1230" },
    linux: { x: 520, y: 490, label: "below", trace: "M-2000 370H300C400 370 380 490 480 490H520" },
    virtualbox: { x: 660, y: 490, label: "below", trace: "M-2000 370H300C400 370 380 490 480 490H660" },
  } as Record<StationId, Place>,
};

/** Portrait map for narrow screens: main runs down, branches step right. 48 units per row. */
const TALL = {
  lines: [
    { id: "checks", d: "M20 24C20 52 56 44 56 72C56 100 20 92 20 120" },
    { id: "traffic", d: "M20 120C20 148 56 140 56 168V216" },
    { id: "machines", d: "M20 264C20 292 56 284 56 312V360" },
    { id: "main", d: "M20 24V376" },
  ],
  places: {
    git: { x: 20, y: 24, trace: "M20 24V24.01" },
    "github-actions": { x: 56, y: 72, trace: "M20 24C20 52 56 44 56 72" },
    docker: { x: 20, y: 120, trace: "M20 24V120" },
    nginx: { x: 56, y: 168, trace: "M20 24V120C20 148 56 140 56 168" },
    "docker-swarm": { x: 56, y: 216, trace: "M20 24V120C20 148 56 140 56 168V216" },
    kubernetes: { x: 20, y: 264, trace: "M20 24V264" },
    linux: { x: 56, y: 312, trace: "M20 24V264C20 292 56 284 56 312" },
    virtualbox: { x: 56, y: 360, trace: "M20 24V264C20 292 56 284 56 312V360" },
  } as Record<StationId, Place>,
};

/** The four tools the page is about are set larger than the four around them. */
const LEAD: StationId[] = ["git", "github-actions", "docker", "kubernetes"];

export default function RouteMap() {
  const [active, setActive] = useState<StationId | null>(null);

  const handlers = (id: StationId) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setActive(id),
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
  });

  return (
    <nav aria-label="How a change reaches production" className="route-map" data-tracing={active ? "" : undefined}>
      <div className="route-wide">
        <svg viewBox="0 0 1440 560" aria-hidden="true" focusable="false">
          <g className="route-lines">
            {WIDE.lines.map((l) => (
              <path key={l.id} d={l.d} pathLength={1} data-line={l.id} />
            ))}
          </g>
          {active && <path key={active} className="route-trace" d={WIDE.places[active].trace} />}
          {stations.map((s) => (
            <circle
              key={s.id}
              cx={WIDE.places[s.id].x}
              cy={WIDE.places[s.id].y}
              r={17}
              className="route-ring"
              data-active={active === s.id ? "" : undefined}
            />
          ))}
        </svg>
        <ol>
          {stations.map((s) => {
            const p = WIDE.places[s.id];
            return (
              <li key={s.id} style={{ left: `${(p.x / 1440) * 100}%`, top: `${(p.y / 560) * 100}%` }} data-label={p.label}>
                <a href={`#${s.id}`} data-lead={LEAD.includes(s.id) ? "" : undefined} {...handlers(s.id)}>
                  {s.name}
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="route-tall">
        <svg viewBox="0 0 80 384" width="80" height="384" aria-hidden="true" focusable="false">
          <g className="route-lines">
            {TALL.lines.map((l) => (
              <path key={l.id} d={l.d} pathLength={1} data-line={l.id} />
            ))}
          </g>
          {active && <path key={active} className="route-trace" d={TALL.places[active].trace} />}
          {stations.map((s) => (
            <circle
              key={s.id}
              cx={TALL.places[s.id].x}
              cy={TALL.places[s.id].y}
              r={9}
              className="route-ring"
              data-active={active === s.id ? "" : undefined}
            />
          ))}
        </svg>
        <ol>
          {stations.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} data-lead={LEAD.includes(s.id) ? "" : undefined} {...handlers(s.id)}>
                {s.name}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
