export type GenerateImageRequest = {
  imagePrompt: string;
  revisionPrompt?: string;
};

export type GeneratedImageResult = {
  imageBase64: string | null;
  imageUrl: string | null;
  dataUrl: string | null;
  mimeType: string;
  revisedPrompt?: string;
};
