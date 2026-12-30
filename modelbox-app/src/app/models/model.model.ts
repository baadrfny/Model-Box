// src/app/models/model.model.ts
export type ModelCategory = 'texte' | 'multimodal' | 'vision' | 'open';

export interface AiModel {
  id: string;
  name: string;// ex: "gpt-4"
  provider: string;
  categoryLabel: string;
  tags: ModelCategory[];
  contextTokens: string; // ex: "200K tokens"
  inputPriceUsd: number; // par 1M tokens
  outputPriceUsd: number; // par 1M tokens
  releaseDate: string;
  description: string;
  logo: string;
  status: 'Actif' | 'Limité';
}

export interface Provider {
  id: string;
  name: string;
}