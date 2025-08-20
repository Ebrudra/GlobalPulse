import { UnitConverter } from "@/components/tools/unit-converter";
import { ImageCompressor } from "@/components/tools/image-compressor";
import { AIPromptGenerator } from "@/components/tools/ai-prompt-generator";

export const toolComponents = {
  UnitConverter,
  ImageCompressor,
  AIPromptGenerator,
};

export type ToolComponentName = keyof typeof toolComponents;

export function getToolComponent(componentName: string) {
  return toolComponents[componentName as ToolComponentName];
}
