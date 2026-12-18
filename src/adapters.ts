export interface ComfyApiGraphLike {
  [nodeId: string]: {
    class_type?: string;
    inputs?: Record<string, unknown>;
    _meta?: { title?: string };
  };
}

export interface CodecsAdapters {
  detectComfyWorkflowControls: (graph: ComfyApiGraphLike) => any;
  downloadBlobCrossPlatform: (blob: Blob, fileName: string, mimeType?: string) => Promise<any>;
}

let currentAdapters: CodecsAdapters = {
  detectComfyWorkflowControls: () => null,
  async downloadBlobCrossPlatform(blob, fileName) {
    if (typeof document !== 'undefined' && typeof URL !== 'undefined') {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    }
    return { saved: true, fileName };
  },
};

export function configureCodecsAdapters(partial: Partial<CodecsAdapters>): void {
  currentAdapters = { ...currentAdapters, ...partial };
}

export function getCodecsAdapters(): CodecsAdapters {
  return currentAdapters;
}
