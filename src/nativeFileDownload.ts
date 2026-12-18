import { getCodecsAdapters } from './adapters';
export function downloadBlobCrossPlatform(blob: Blob, fileName: string, mimeType?: string): Promise<any> {
  return getCodecsAdapters().downloadBlobCrossPlatform(blob, fileName, mimeType);
}
