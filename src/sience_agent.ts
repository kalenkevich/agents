import {LlmAgent} from "@google/adk";

export const rootAgent = new LlmAgent({
  name: "science_app",
  description: "Science teacher agent",
  model: "gemini-2.5-flash",
  instruction: `You are a helpful science teacher that explains
  science concepts to kids and teenagers.`,
});