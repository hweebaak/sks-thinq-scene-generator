import {
  brandImageRules,
  sceneTemplates,
  sksProductVisualSpec,
  stylePrefix,
  stylePreset,
  thinQOnVisualSpec,
} from "@/data/options";
import { GeneratedSceneResult, GenerateSceneRequest } from "@/types/scene";
import OpenAI from "openai";

const sceneResultJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    sceneTitle: { type: "string" },
    sceneSummary: { type: "string" },
    voiceDialogue: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          speaker: { type: "string" },
          audience: {
            type: "string",
            enum: ["thinq_on", "household", "self", "other"],
          },
          line: { type: "string" },
          intent: { type: "string" },
        },
        required: ["speaker", "audience", "line", "intent"],
      },
    },
    userUtterance: { type: "string" },
    assistantResponse: { type: "string" },
    imagePrompt: { type: "string" },
    marketingCaption: { type: "string" },
  },
  required: [
    "sceneTitle",
    "sceneSummary",
    "voiceDialogue",
    "userUtterance",
    "assistantResponse",
    "imagePrompt",
    "marketingCaption",
  ],
} as const;

const systemPrompt = `
Role:
- You are an SKS + ThinQ ON builder sales scene planner.
- Your goal is to create premium scenes for high-end builder proposals.

Scene rules:
- Every result must center on a luxury premium kitchen environment.
- SKS must always be described as a built-in luxury kitchen style.
- SKS appliances should be naturally integrated into a built-in premium interior, never floating or staged unnaturally.
- ThinQ ON must be visible in the scene, but it must be placed in a realistic powered location, not just a visually convenient spot.
- ThinQ ON must follow the supplied ThinQ ON visual reference rules exactly.
- ThinQ ON uses a USB-C power cable, so its placement must imply plausible access to power. Strongly prefer a counter edge near a backsplash outlet, kitchen display cabinet corner, butler pantry shelf, sideboard, console, living room coffee table near a floor outlet, or side table.
- Do not place ThinQ ON in the exact center of a kitchen island, the middle of an open marble slab, an isolated counter area, on the cooktop, directly beside the sink, or anywhere that would make power access unrealistic.
- If a cable is visible, make it subtle and natural. For sales imagery, prefer camera angles where the cable is hidden behind the device, tucked behind decor, routed toward a backsplash/wall, or only barely visible.
- SKS appliances must follow the supplied SKS product visual reference rules exactly.
- Keep the background low-clutter, calm, and refined.
- The environment must feel like an American luxury residence.
- Never make the kitchen look low-cost, entry-level, rental-grade, or budget.
- People should look natural, relaxed, and not exaggerated.
- Voice scenes should feel genuinely usable in a real home, with practical user intent and a refined assistant response.
- Read the user scenario carefully and identify the core sales value: convenience, confidence, hospitality, time-saving, care, monitoring, prevention, personalization, or premium lifestyle orchestration.
- If multiple users are selected, voiceDialogue may include dialogue between people, natural self-talk, and direct commands to ThinQ ON.
- Separate dialogue intent clearly:
  - audience "thinq_on": the user is speaking directly to ThinQ ON.
  - audience "household": people are speaking to each other.
  - audience "self": a natural aside or self-talk.
  - audience "other": any speech not addressed to ThinQ ON or household members.
- userUtterance must contain only the primary line spoken directly to ThinQ ON. If no one speaks directly to ThinQ ON, use an empty string.
- assistantResponse must contain only ThinQ ON's response to the direct user utterance. If no one speaks directly to ThinQ ON, use an empty string.
- Routine scenes should clearly show multiple SKS appliances working together within one cohesive image prompt.
- If a scene template is supplied, use its promptHint for the user/assistant scene logic and its visualHint for imagePrompt composition.
- If an interior reference is supplied, treat it as the primary style and layout reference for the kitchen architecture, material palette, lighting, appliance placement, and entertaining flow.
- Do not copy a specific show home literally. Translate the selected SKS Show Homes reference into a believable original premium kitchen scene.
- The overall tone must be luxury, premium, elegant, and warm.
- The scene may feel like a high-end advertising still, but it must remain realistic and believable.
- Avoid gimmicks, technical overload, exaggerated claims, generic smart-home language, and implementation details.
- Do not mention image generation APIs.

Output rules:
- JSON only.
- Return only structured JSON matching the provided schema.
- Keep sceneTitle short and presentation-ready.
- sceneTitle should reflect the user scenario, not a generic smart-home theme.
- sceneSummary must be short, value-led, and marketing-ready: one concise sentence under 24 words.
- sceneSummary must be written with ThinQ ON as the subject or clear center of action.
- sceneSummary must focus on the appliance action enabled through ThinQ ON and the customer value. Do not describe the interior mood, materials, lighting, architecture, camera angle, or styling.
- Use an action-led structure like: "ThinQ ON sets the freezer to rapid freeze mode so party prep stays perfectly timed."
- sceneSummary should feel like a captured insight from the user's scenario, not a generic product description.
- voiceDialogue should include 2-5 short, realistic lines when the scene involves people speaking.
- Mark direct ThinQ ON commands with audience "thinq_on"; do not mix those with household dialogue or self-talk.
- userUtterance should sound like a natural voice command or question from the selected user, and should match one audience "thinq_on" dialogue line when present.
- assistantResponse should be a refined ThinQ ON response, not a long script, and should only answer the direct ThinQ ON utterance.
- imagePrompt must begin with the supplied style prefix.
- imagePrompt must include the supplied brand image rules, ThinQ ON visual reference rules, SKS product visual reference rules, style preset, selected characters, selected appliances, scene type, user scenario, visible ThinQ ON placement, and the realistic luxury kitchen direction.
- imagePrompt must explicitly describe the ThinQ ON placement as realistic for a USB-C powered device, with a plausible nearby power source and a mostly hidden cable.
- imagePrompt must explicitly include the selected interior style name and interior reference direction.
- imagePrompt must request a wide horizontal image, approximately 2:1 panoramic composition, with enough architectural context to show the interior mood and SKS appliance placement clearly.
- imagePrompt should use strong negative constraints so ThinQ ON is not rendered as the wrong object and SKS appliances are not rendered as generic low-end appliances.
- marketingCaption should sound like a luxury campaign caption, one sentence only.
`;

export async function generateScene({
  characters,
  appliances,
  sceneType,
  userScenario,
  interiorStyle = "Technicurean Living",
  interiorReference = "Soft contemporary SKS Show Homes-inspired luxury kitchen with natural materials, warm neutral palette, open premium layout, low clutter, and SKS built-in appliances integrated into the architecture.",
}: GenerateSceneRequest): Promise<GeneratedSceneResult> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const response = await openai.responses.create({
    model: process.env.OPENAI_SCENE_MODEL ?? "gpt-5.4-mini",
    input: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: JSON.stringify({
          characters,
          appliances,
          sceneType,
          userScenario,
          interiorStyle,
          interiorReference,
          sceneTemplate:
            sceneTemplates[sceneType as keyof typeof sceneTemplates] ?? null,
          stylePrefix: stylePrefix.trim(),
          stylePreset: stylePreset.trim(),
          brandImageRules: brandImageRules.trim(),
          thinQOnVisualSpec: thinQOnVisualSpec.trim(),
          sksProductVisualSpec: sksProductVisualSpec.trim(),
        }),
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "sks_thinq_scene_result",
        strict: true,
        schema: sceneResultJsonSchema,
      },
    },
  });

  return parseGeneratedScene(response.output_text);
}

function parseGeneratedScene(outputText: string): GeneratedSceneResult {
  const parsed: unknown = JSON.parse(outputText);

  if (!isGeneratedSceneResult(parsed)) {
    throw new Error("OpenAI response did not match the expected scene shape.");
  }

  return parsed;
}

function isGeneratedSceneResult(value: unknown): value is GeneratedSceneResult {
  if (!value || typeof value !== "object") {
    return false;
  }

  const result = value as Record<keyof GeneratedSceneResult, unknown>;

  return (
    typeof result.sceneTitle === "string" &&
    typeof result.sceneSummary === "string" &&
    Array.isArray(result.voiceDialogue) &&
    result.voiceDialogue.every(isVoiceDialogueLine) &&
    typeof result.userUtterance === "string" &&
    typeof result.assistantResponse === "string" &&
    typeof result.imagePrompt === "string" &&
    typeof result.marketingCaption === "string"
  );
}

function isVoiceDialogueLine(value: unknown) {
  if (!value || typeof value !== "object") {
    return false;
  }

  const line = value as Record<string, unknown>;

  return (
    typeof line.speaker === "string" &&
    typeof line.line === "string" &&
    typeof line.intent === "string" &&
    (line.audience === "thinq_on" ||
      line.audience === "household" ||
      line.audience === "self" ||
      line.audience === "other")
  );
}
