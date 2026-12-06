"use client";

import type { ColorOption } from "@/data/products";

type ColorSwatchesProps = {
  colors: ColorOption[];
  selected: number;
  onSelect: (index: number) => void;
};

export default function ColorSwatches({ colors, selected, onSelect }: ColorSwatchesProps) {
  if (!colors.length) return null;

  return (
    <div className="mt-3 flex items-center gap-2">
      {colors.map((color, i) => (
        <button
          key={color.name}
          type="button"
          title={color.name}
          aria-label={color.name}
          onClick={(e) => {
            e.preventDefault();
            onSelect(i);
          }}
          className={`h-6 w-6 rounded-full border-2 transition-transform ${
            selected === i ? "scale-110 border-orange-500" : "border-white"
          } ring-1 ring-slate-200`}
          style={{ backgroundColor: color.hex }}
        />
      ))}
      <span className="ml-1 text-xs text-slate-500">{colors[selected].name}</span>
    </div>
  );
}
