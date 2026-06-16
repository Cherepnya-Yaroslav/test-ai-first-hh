export type GenerateRequest = {
  bossName: string;
  situation: string;
  tone: string;
  plausibilityLevel: string;
  context?: string;
};

export type GenerateResponse = {
  message: string;
  plausibilityScore: number;
  verdict: string;
};

export type ApplicationFormState = GenerateRequest & {
  customSituation: string;
};
