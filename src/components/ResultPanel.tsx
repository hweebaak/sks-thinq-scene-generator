"use client";

import { useState } from "react";
import {
  AlertCircle,
  ImageIcon,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { GeneratedImageResult } from "@/types/image";
import { GeneratedSceneResult } from "@/types/scene";

type ResultPanelProps = {
  error: string | null;
  isLoading: boolean;
  scene: GeneratedSceneResult | null;
};

export function ResultPanel({ error, isLoading, scene }: ResultPanelProps) {
  return (
    <aside className="rounded-lg border border-[#1d2d28]/12 bg-[#101715] p-5 text-white shadow-2xl shadow-[#101715]/18 lg:sticky lg:top-6 lg:self-start">
      <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b46a]">
            Generated output
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold">
            Scene result
          </h2>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#d8b46a]">
          {isLoading ? (
            <Loader2 aria-hidden className="animate-spin" size={18} />
          ) : (
            <Sparkles aria-hidden size={18} />
          )}
        </span>
      </div>

      {error ? (
        <div className="flex gap-3 rounded-lg border border-[#d8b46a]/30 bg-[#d8b46a]/10 p-4 text-sm leading-6 text-[#f6e6c0]">
          <AlertCircle aria-hidden className="mt-0.5 shrink-0" size={18} />
          <p>{error}</p>
        </div>
      ) : null}

      {scene ? (
        <>
          <ResultBlock label="Scene title" value={scene.sceneTitle} />
          <ResultBlock label="Scene summary" value={scene.sceneSummary} />
          <ResultBlock
            label="Marketing caption"
            value={scene.marketingCaption}
          />
          <ResultBlock label="Image prompt" value={scene.imagePrompt} />
          <ImageGenerationBlock
            key={scene.imagePrompt}
            imagePrompt={scene.imagePrompt}
          />
        </>
      ) : (
        <div className="py-8 text-sm leading-7 text-white/62">
          {isLoading
            ? "Generating the scene..."
            : "Choose the scene inputs and generate a premium ThinQ ON concept."}
        </div>
      )}
    </aside>
  );
}

type ImageGenerationBlockProps = {
  imagePrompt: string;
};

function ImageGenerationBlock({ imagePrompt }: ImageGenerationBlockProps) {
  const [image, setImage] = useState<GeneratedImageResult | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [revisionPrompt, setRevisionPrompt] = useState("");
  const imageSrc = image?.dataUrl ?? image?.imageUrl;

  async function handleGenerateImage(revision?: string) {
    setImageError(null);
    setIsImageLoading(true);

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imagePrompt,
          revisionPrompt: revision,
        }),
      });

      if (!response.ok) {
        throw new Error(await getResponseError(response));
      }

      const result = (await response.json()) as GeneratedImageResult;
      setImage(result);
    } catch (error) {
      setImageError(
        error instanceof Error
          ? error.message
          : "Image generation failed. Please try again.",
      );
    } finally {
      setIsImageLoading(false);
    }
  }

  return (
    <section className="border-b border-white/10 py-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/48">
        Generated image
      </p>

      {imageSrc ? (
        <div className="mb-4 overflow-hidden rounded-lg border border-white/10 bg-white/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Generated SKS and ThinQ ON kitchen scene"
            className="aspect-[2/1] w-full object-cover"
            src={imageSrc}
          />
        </div>
      ) : (
        <div className="mb-4 flex aspect-[2/1] items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-center text-sm leading-6 text-white/52">
          {isImageLoading
            ? "Generating image..."
            : "Generate a visual from the image prompt."}
        </div>
      )}

      {imageError ? (
        <div className="mb-4 flex gap-3 rounded-lg border border-[#d8b46a]/30 bg-[#d8b46a]/10 p-3 text-sm leading-6 text-[#f6e6c0]">
          <AlertCircle aria-hidden className="mt-0.5 shrink-0" size={16} />
          <p>{imageError}</p>
        </div>
      ) : null}

      <div className="space-y-3">
        <button
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#d8b46a] px-4 py-3 text-sm font-semibold text-[#101715] transition hover:bg-[#ecc879] disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/45"
          disabled={isImageLoading}
          type="button"
          onClick={() => handleGenerateImage()}
        >
          {isImageLoading ? (
            <Loader2 aria-hidden className="animate-spin" size={17} />
          ) : (
            <ImageIcon aria-hidden size={17} />
          )}
          {image ? "Generate new image" : "Generate image"}
        </button>

        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/48">
            Revision prompt
          </span>
          <textarea
            className="min-h-24 w-full resize-y rounded-lg border border-white/10 bg-white/[0.06] px-3 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-white/32 focus:border-[#d8b46a]/70 focus:ring-4 focus:ring-[#d8b46a]/10"
            placeholder="예: make the kitchen brighter, reduce people, show ThinQ ON closer on the island"
            value={revisionPrompt}
            onChange={(event) => setRevisionPrompt(event.target.value)}
          />
        </label>

        <button
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/14 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#d8b46a]/70 hover:text-[#f6e6c0] disabled:cursor-not-allowed disabled:border-white/8 disabled:text-white/32"
          disabled={isImageLoading || !revisionPrompt.trim()}
          type="button"
          onClick={() => handleGenerateImage(revisionPrompt)}
        >
          <RotateCcw aria-hidden size={16} />
          Regenerate with revision
        </button>
      </div>
    </section>
  );
}

async function getResponseError(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? "The image generation request failed.";
  } catch {
    return "The image generation request failed.";
  }
}

function ResultBlock({ label, value }: { label: string; value: string }) {
  return (
    <section className="border-b border-white/10 py-5 last:border-0 last:pb-1">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/48">
        {label}
      </p>
      <p className="text-sm leading-7 text-[#edf2ef]">{value}</p>
    </section>
  );
}
