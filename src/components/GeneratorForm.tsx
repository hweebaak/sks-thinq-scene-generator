"use client";

import { useState } from "react";
import { Wand2 } from "lucide-react";
import { ApplianceImageGroup } from "@/components/ApplianceImageGroup";
import { ChoiceGroup } from "@/components/ChoiceGroup";
import { InteriorStyleGroup } from "@/components/InteriorStyleGroup";
import { ResultPanel } from "@/components/ResultPanel";
import {
  applianceOptions,
  characterOptions,
  interiorStyleOptions,
  sceneTypeOptions,
} from "@/data/options";
import { GeneratedSceneResult, GenerateSceneRequest } from "@/types/scene";

export function GeneratorForm() {
  const [selectedCharacterIds, setSelectedCharacterIds] = useState<string[]>([
    "adult-female",
    "family",
  ]);
  const [selectedApplianceIds, setSelectedApplianceIds] = useState<string[]>([
    "french-door-and-side-by-side",
    "wine-refrigerators",
    "wall-ovens",
  ]);
  const [interiorStyleId, setInteriorStyleId] = useState(
    interiorStyleOptions[1].id,
  );
  const [sceneTypeId, setSceneTypeId] = useState(sceneTypeOptions[7].id);
  const [scenario, setScenario] = useState(
    "guests arrive early while dinner, wine pairing, and fabric care need to stay perfectly coordinated",
  );
  const [scene, setScene] = useState<GeneratedSceneResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCharacters = characterOptions.filter((item) =>
    selectedCharacterIds.includes(item.id),
  );
  const selectedAppliances = applianceOptions.filter((item) =>
    selectedApplianceIds.includes(item.id),
  );
  const sceneType =
    sceneTypeOptions.find((item) => item.id === sceneTypeId) ??
    sceneTypeOptions[0];
  const interiorStyle =
    interiorStyleOptions.find((item) => item.id === interiorStyleId) ??
    interiorStyleOptions[0];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const payload: GenerateSceneRequest = {
      characters: selectedCharacters.map((item) => item.label),
      appliances: selectedAppliances.map((item) => item.label),
      sceneType: sceneType.label,
      userScenario: scenario,
      interiorStyle: interiorStyle.label,
      interiorReference: interiorStyle.promptReference,
    };

    try {
      const response = await fetch("/api/generate-scene", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response));
      }

      const result = (await response.json()) as GeneratedSceneResult;
      setScene(result);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Scene generation failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid flex-1 gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_420px]">
      <form
        className="rounded-lg border border-[#1d2d28]/12 bg-white/72 p-5 shadow-xl shadow-[#26332f]/8 backdrop-blur md:p-6"
        onSubmit={handleSubmit}
      >
        <div className="mb-8 flex flex-col gap-3 border-b border-[#1d2d28]/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#17211d]">
              Compose a premium scene
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5d6964]">
              Select the people, appliances, and moment. The generator creates
              a polished voice scene and image prompt for internal concept work.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <ChoiceGroup
            choices={characterOptions}
            selectedIds={selectedCharacterIds}
            title="Character selection"
            onToggle={(id) =>
              setSelectedCharacterIds(toggleId(selectedCharacterIds, id))
            }
          />

          <ApplianceImageGroup
            choices={applianceOptions}
            selectedIds={selectedApplianceIds}
            title="Appliance selection"
            onToggle={(id) =>
              setSelectedApplianceIds(toggleId(selectedApplianceIds, id))
            }
          />

          <InteriorStyleGroup
            options={interiorStyleOptions}
            selectedId={interiorStyleId}
            onSelect={setInteriorStyleId}
          />

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold uppercase tracking-[0.16em] text-[#31423d]">
              Scene type selection
            </legend>
            <div className="grid rounded-lg border border-[#1d2d28]/14 bg-[#f5f6f3] p-1 sm:grid-cols-4">
              {sceneTypeOptions.map((type) => {
                const isSelected = sceneTypeId === type.id;

                return (
                  <button
                    key={type.id}
                    className={`cursor-pointer rounded-md px-3 py-3 text-center text-sm font-semibold transition ${
                      isSelected
                        ? "bg-white text-[#173f38] shadow-sm"
                        : "text-[#65706c] hover:text-[#173f38]"
                    }`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSceneTypeId(type.id)}
                  >
                    {type.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="block space-y-3">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#31423d]">
              User scenario
            </span>
            <textarea
              className="min-h-32 w-full resize-y rounded-lg border border-[#1d2d28]/14 bg-white px-4 py-3 text-sm leading-7 text-[#1a211f] outline-none transition placeholder:text-[#9da8a3] focus:border-[#8d6b32] focus:ring-4 focus:ring-[#8d6b32]/15"
              placeholder="Describe the user moment, constraint, or desired outcome."
              value={scenario}
              onChange={(event) => setScenario(event.target.value)}
            />
          </label>

          <button
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#173f38] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#173f38]/20 transition hover:bg-[#214e46] focus:outline-none focus:ring-4 focus:ring-[#173f38]/20 disabled:cursor-not-allowed disabled:bg-[#7d8b86] disabled:shadow-none sm:w-auto"
            disabled={isLoading}
            type="submit"
          >
            <Wand2
              aria-hidden
              className={isLoading ? "animate-pulse" : ""}
              size={18}
            />
            {isLoading ? "Generating..." : "Generate scene"}
          </button>
        </div>
      </form>

      <ResultPanel error={error} isLoading={isLoading} scene={scene} />
    </div>
  );
}

async function getResponseError(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? "The scene generation request failed.";
  } catch {
    return "The scene generation request failed.";
  }
}

function toggleId(ids: string[], id: string) {
  return ids.includes(id)
    ? ids.filter((currentId) => currentId !== id)
    : [...ids, id];
}
