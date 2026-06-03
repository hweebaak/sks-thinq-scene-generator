import { NextResponse } from "next/server";
import { generateScene } from "@/lib/sceneGenerator";
import { GenerateSceneRequest } from "@/types/scene";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<GenerateSceneRequest>;

    if (
      !isStringArray(body.characters) ||
      !isStringArray(body.appliances) ||
      typeof body.sceneType !== "string" ||
      typeof body.userScenario !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid scene generation request." },
        { status: 400 },
      );
    }

    const scene = await generateScene({
      characters: body.characters,
      appliances: body.appliances,
      sceneType: body.sceneType,
      userScenario: body.userScenario,
      interiorStyle:
        typeof body.interiorStyle === "string"
          ? body.interiorStyle
          : undefined,
      interiorReference:
        typeof body.interiorReference === "string"
          ? body.interiorReference
          : undefined,
    });

    return NextResponse.json(scene);
  } catch (error) {
    const apiError = getApiError(error);
    console.error("Scene generation failed:", apiError);

    return NextResponse.json(
      { error: apiError.message },
      { status: apiError.status },
    );
  }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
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
    message: "Unable to generate scene.",
  };
}
