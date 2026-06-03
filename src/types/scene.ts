export type GenerateSceneRequest = {
  characters: string[];
  appliances: string[];
  sceneType: string;
  userScenario: string;
  interiorStyle?: string;
  interiorReference?: string;
};

export type VoiceDialogueLine = {
  speaker: string;
  audience: "thinq_on" | "household" | "self" | "other";
  line: string;
  intent: string;
};

export type GeneratedSceneResult = {
  sceneTitle: string;
  sceneSummary: string;
  voiceDialogue: VoiceDialogueLine[];
  userUtterance: string;
  assistantResponse: string;
  imagePrompt: string;
  marketingCaption: string;
};
