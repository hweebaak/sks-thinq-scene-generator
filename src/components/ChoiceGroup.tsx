"use client";

import { Check } from "lucide-react";
import { Choice } from "@/data/options";

type ChoiceGroupProps = {
  title: string;
  choices: Choice[];
  selectedIds: string[];
  onToggle: (id: string) => void;
};

export function ChoiceGroup({
  title,
  choices,
  selectedIds,
  onToggle,
}: ChoiceGroupProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold uppercase tracking-[0.16em] text-[#31423d]">
        {title}
      </legend>
      <div className="grid gap-2 sm:grid-cols-4">
        {choices.map((choice) => {
          const isSelected = selectedIds.includes(choice.id);

          return (
            <button
              key={choice.id}
              className={`group flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition ${
                isSelected
                  ? "border-[#173f38] bg-[#173f38] text-white shadow-md shadow-[#173f38]/12"
                  : "border-[#1d2d28]/14 bg-white/68 text-[#1a211f] hover:border-[#8d6b32]/70 hover:bg-white"
              }`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onToggle(choice.id)}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  isSelected
                    ? "border-white bg-white text-[#173f38]"
                    : "border-[#9da8a3] bg-white"
                }`}
              >
                {isSelected ? <Check aria-hidden size={14} strokeWidth={3} /> : null}
              </span>
              <span className="block text-sm font-semibold leading-5">
                {choice.label}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
