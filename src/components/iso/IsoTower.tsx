"use client";

import { useMemo } from "react";
import { StaticSolid } from "./BenchFigure";
import { boxCorners, fitProjection, slabOf } from "./kit/iso-kit";

const TOWER_PROJ = fitProjection(
  boxCorners({ x: 0, y: 0, w: 40, d: 40, r: 0 }, 0, 36),
  110,
  94,
  { pad: 6 },
);

function buildTowerLayers(visualCount: number) {
  const safeCount = Math.max(2, Math.min(10, visualCount));
  const stepZ = 34 / safeCount;
  const slabH = Math.max(1.8, stepZ - 1.1);
  return Array.from({ length: safeCount }, (_, k) =>
    slabOf({ x: 0, y: 0, w: 40, d: 40, r: 4 }, k * stepZ, slabH, TOWER_PROJ, 6, 0.75),
  );
}

export interface IsoTowerProps {
  done: number;
  total: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Torre isométrica modular: empilha blocos físicos proporcionais ao módulo/trilha
 * e acende as camadas concluídas (`brand` em progresso, `ok` ao fechar 100%).
 */
export function IsoTower({ done, total, size = "md", className = "" }: IsoTowerProps) {
  const visualCount = Math.max(3, Math.min(10, total || 4));
  const layers = useMemo(() => buildTowerLayers(visualCount), [visualCount]);

  const pct = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  const litCount = done >= total && total > 0 ? visualCount : Math.round(pct * visualCount);
  const widthPx = size === "sm" ? 64 : size === "lg" ? 104 : 84;

  return (
    <div
      className={`isx shrink-0 select-none ${className}`}
      style={{ width: widthPx, minWidth: widthPx, aspectRatio: "110 / 94" }}
      aria-hidden="true"
    >
      <svg className="isx-svg" viewBox="0 0 110 94" focusable="false">
        {layers.map((paths, k) => {
          const isLit = k < litCount;
          const tone = isLit ? (done >= total && total > 0 ? "ok" : "brand") : "mid";
          return <StaticSolid key={k} paths={paths} tone={tone} />;
        })}
      </svg>
    </div>
  );
}
