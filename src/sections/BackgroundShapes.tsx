// components/BackgroundShapes.tsx
"use client";

import React from "react";

type Shape = {
  type: "rect" | "circle"; // тип фигуры
  color?: string;          // цвет
  border?: string;         // цвет обводки (если нужен)
  x: number;               // позиция по X
  y: number;               // позиция по Y
  w?: number;              // ширина (для rect)
  h?: number;              // высота (для rect)
  r?: number;              // радиус (для circle)
  lineWidth?: number; // толщина обводки
};

type Props = {
  shapes: Shape[];
};

export default function BackgroundShapes({ shapes }: Props) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {shapes.map((shape, i) => {
        if (shape.type === "rect") {
          return (
            <rect
              key={i}
              x={shape.x}
              y={shape.y}
              width={shape.w}
              height={shape.h}
              fill={shape.color || "none"}
              stroke={shape.border || "none"}
               strokeWidth={shape.lineWidth} // ✅ добавляем толщину обводки
            />
          );
        }
        if (shape.type === "circle") {
          return (
            <circle
              key={i}
              cx={shape.x}
              cy={shape.y}
              r={shape.r}
              fill={shape.color || "none"}
              stroke={shape.border || "none"}
               strokeWidth={shape.lineWidth} // ✅ добавляем толщину обводки
            />
          );
        }
        return null;
      })}
    </svg>
  );
}
