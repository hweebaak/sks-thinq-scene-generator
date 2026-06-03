import { NextResponse } from "next/server";
import OpenAI from "openai";
import {
  brandImageRules,
  sksProductVisualSpec,
  thinQOnVisualSpec,
} from "@/data/options";
import { GenerateImageRequest, GeneratedImageResult } from "@/types/image";

export const runtime = "nodejs";

const defaultMimeType = "image/png";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<GenerateImageRequest>;

    if (typeof body.imagePrompt !== "string" || !body.imagePrompt.trim()) {
      return NextResponse.json(
        { error: "imagePrompt is required." },
        { status: 400 },
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured." },
        { status: 500 },
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    const prompt = [
      body.imagePrompt.trim(),
      brandImageRules.trim(),
      thinQOnVisualSpec.trim(),
      sksProductVisualSpec.trim(),
      typeof body.revisionPrompt === "string" && body.revisionPrompt.trim()
        ? `Revision request: ${body.revisionPrompt.trim()}`
        : null,
      "Composition requirement: create a wide horizontal hero image, approximately 2:1 panoramic framing. Use a broad architectural interior composition with the kitchen island, built-in SKS appliances, people, and ThinQ ON arranged across the horizontal frame. Avoid square, vertical, close-cropped, or portrait-like composition.",
      "ThinQ ON placement requirement, very important: ThinQ ON is a USB-C powered device, so place it only where power access is realistic. Prefer a counter edge near a backsplash outlet, a kitchen display cabinet corner, a butler pantry shelf, a sideboard, a console table, a living room coffee table near a floor outlet, or a side table. Do not place it in the exact center of a kitchen island, the middle of an open marble slab, an isolated counter area, on a cooktop, directly beside a sink, or anywhere that would make the power cable unrealistic. The device must remain visible, but the cable should be hidden by camera angle, tucked behind the device or decor, routed discreetly toward a wall/backsplash, or only barely visible.",
      "Highest priority: ThinQ ON must match the compact white round puck device specification, and SKS appliances must look like premium built-in SKS-style kitchen products.",
    ]
      .filter(Boolean)
      .join("\n\n");

    const response = await openai.images.generate({
      model: process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-1.5",
      prompt,
      n: 1,
      size: process.env.OPENAI_IMAGE_SIZE ?? "1536x1024",
      quality: "high",
      output_format: "png",
    });

    const image = response.data?.[0];
    const imageBase64 = image?.b64_json ?? null;
    const imageUrl = image?.url ?? null;

    if (!imageBase64 && !imageUrl) {
      return NextResponse.json(
        { error: "OpenAI did not return an image." },
        { status: 502 },
      );
    }

    const result: GeneratedImageResult = {
      imageBase64,
      imageUrl,
      dataUrl: imageBase64 ? `data:${defaultMimeType};base64,${imageBase64}` : null,
      mimeType: defaultMimeType,
      revisedPrompt: image?.revised_prompt,
    };

    return NextResponse.json(result);
  } catch (error) {
    const apiError = getApiError(error);
    console.error("Image generation failed:", apiError);

    return NextResponse.json(
      { error: apiError.message },
      { status: apiError.status },
    );
  }
}

function getApiError(error: unknown) {
  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    "code" in error
  ) {
    const status = typeof error.status === "number" ? error.status : 500;
    const code = typeof error.code === "string" ? error.code : "api_error";

    if (code === "insufficient_quota") {
      return {
        status,
        message:
          "OpenAI quota is unavailable. Please check billing, credits, or project limits.",
      };
    }
  }

  return {
    status: 500,
    message: "Unable to generate image.",
  };
}
