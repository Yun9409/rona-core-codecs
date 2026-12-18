import { getCodecsAdapters, type ComfyApiGraphLike } from './adapters';
export type { ComfyApiGraphLike };
export function detectComfyWorkflowControls(graph: ComfyApiGraphLike): any {
  return getCodecsAdapters().detectComfyWorkflowControls(graph);
}
