"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { InteriorStyleOption } from "@/data/options";

type InteriorStyleGroupProps = {
  options: InteriorStyleOption[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function InteriorStyleGroup({
  options,
  selectedId,
  onSelect,
}: InteriorStyleGroupProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold uppercase tracking-[0.16em] text-[#31423d]">
        Interior mood reference
      </legend>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {options.map((option) => {
          const isSelected = selectedId === option.id;

          return (
            <button
              key={option.id}
              className={`group cursor-pointer rounded-lg border p-3 transition ${
                isSelected
                  ? "border-[#173f38] bg-white shadow-lg shadow-[#173f38]/10"
                  : "border-[#1d2d28]/14 bg-white/64 hover:border-[#8d6b32]/60 hover:bg-white"
              }`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
            >
              <StyleReferenceImage option={option} />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold leading-5 text-[#17211d]">
                    {option.label}
                  </p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.12em] text-[#8d6b32]">
                    {option.location}
                  </p>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#173f38] bg-[#173f38] text-white"
                      : "border-[#b5bdb8] bg-white text-transparent"
                  }`}
                >
                  <Check aria-hidden size={14} strokeWidth={3} />
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#65706c]">
                {option.summary}
              </p>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function StyleReferenceImage({ option }: { option: InteriorStyleOption }) {
  const [src, setSrc] = useState(option.imageUrl);
  const [hasImageError, setHasImageError] = useState(false);

  if (hasImageError) {
    return (
      <div
        className="mb-3 h-24 rounded-md border border-black/5"
        style={{
          background: `linear-gradient(135deg, ${option.palette[0]} 0%, ${option.palette[0]} 34%, ${option.palette[1]} 34%, ${option.palette[1]} 68%, ${option.palette[2]} 68%, ${option.palette[2]} 100%)`,
        }}
      />
    );
  }

  return (
    <div className="mb-3 h-24 overflow-hidden rounded-md border border-black/5 bg-[#e8e4d8]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={`${option.label} interior reference`}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        src={src}
        onError={() => {
          if (option.fallbackImageUrl && src !== option.fallbackImageUrl) {
            setSrc(option.fallbackImageUrl);
            return;
          }

          setHasImageError(true);
        }}
      />
    </div>
  );
}
