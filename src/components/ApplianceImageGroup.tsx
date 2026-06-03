"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ApplianceChoice } from "@/data/options";

type ApplianceImageGroupProps = {
  choices: ApplianceChoice[];
  selectedIds: string[];
  title: string;
  onToggle: (id: string) => void;
};

const categories: ApplianceChoice["category"][] = [
  "Cooking",
  "Refrigeration",
  "Cleaning",
];

export function ApplianceImageGroup({
  choices,
  selectedIds,
  title,
  onToggle,
}: ApplianceImageGroupProps) {
  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-semibold uppercase tracking-[0.16em] text-[#31423d]">
        {title}
      </legend>

      <div className="space-y-5">
        {categories.map((category) => {
          const categoryChoices = choices.filter(
            (choice) => choice.category === category,
          );

          if (categoryChoices.length === 0) {
            return null;
          }

          return (
            <section key={category} className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8d6b32]">
                {category}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {categoryChoices.map((choice) => {
                  const isSelected = selectedIds.includes(choice.id);

                  return (
                    <button
                      key={choice.id}
                      className={`group cursor-pointer overflow-hidden rounded-lg border transition ${
                        isSelected
                          ? "border-[#173f38] bg-[#173f38] text-white shadow-lg shadow-[#173f38]/16"
                          : "border-[#1d2d28]/14 bg-white/74 text-[#1a211f] hover:border-[#8d6b32]/70 hover:bg-white"
                      }`}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onToggle(choice.id)}
                    >
                      <div
                        className={`relative flex aspect-[4/3] items-end justify-center overflow-hidden ${
                          isSelected
                            ? "bg-[#0d2e29]"
                            : "bg-[linear-gradient(135deg,#f8f7f2_0%,#e8ece8_55%,#d8d0bf_100%)]"
                        }`}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42),transparent_58%)]" />
                        <ProductImage choice={choice} />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(16,23,21,0.16))]" />
                        <span
                          className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-white bg-white text-[#173f38]"
                              : "border-[#9da8a3] bg-white/82 text-transparent"
                          }`}
                        >
                          {isSelected ? (
                            <Check aria-hidden size={15} strokeWidth={3} />
                          ) : null}
                        </span>
                      </div>

                      <div className="p-4">
                        <span className="block text-sm font-semibold">
                          {choice.label}
                        </span>
                        <span
                          className={`mt-1 block text-xs leading-5 ${
                            isSelected ? "text-white/78" : "text-[#65706c]"
                          }`}
                        >
                          {choice.detail}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </fieldset>
  );
}

function ProductImage({ choice }: { choice: ApplianceChoice }) {
  const [src, setSrc] = useState(choice.imageUrl);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={`${choice.label} representative SKS product`}
      className="relative z-10 h-full w-full object-contain p-5 transition duration-300 group-hover:scale-[1.03]"
      src={src}
      onError={() => {
        if (choice.fallbackImageUrl && src !== choice.fallbackImageUrl) {
          setSrc(choice.fallbackImageUrl);
        }
      }}
    />
  );
}
