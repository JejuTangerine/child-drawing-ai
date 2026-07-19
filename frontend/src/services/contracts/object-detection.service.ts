import type { DetectedObject } from '../../contracts/domain';

export type CanvasSnapshotPayload = {
  dataUrl?: string;
  blob?: Blob;
  width?: number;
  height?: number;
  capturedAt?: string;
};

export type ObjectDetectionRequest = {
  sessionId: string;
  snapshot?: CanvasSnapshotPayload;
  askedObjectLabels: string[];
};

export type ObjectDetectionResult = {
  objects: DetectedObject[];
  failed: boolean;
  errorCode?: string;
};

export interface ObjectDetectionService {
  detect(request: ObjectDetectionRequest): Promise<ObjectDetectionResult>;
}
