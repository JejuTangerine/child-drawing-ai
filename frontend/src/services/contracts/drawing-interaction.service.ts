import type { ConversationMessageContract, DetectedObject } from '../../contracts/domain';
import type { CanvasSnapshotPayload } from './object-detection.service';

export type DrawingQuestionTrigger = 'DRAWING_CHANGE' | 'IDLE' | 'MANUAL';

export type AnalyzeDrawingSnapshotRequest = {
  sessionId: string;
  trigger: DrawingQuestionTrigger;
  strokeCountSinceQuestion: number;
  askedObjectLabels: string[];
  snapshot?: CanvasSnapshotPayload;
};

export type AnalyzeDrawingSnapshotResponse = {
  detectedObject: DetectedObject | null;
  shouldAskQuestion: boolean;
};

export type GenerateDrawingQuestionRequest = {
  sessionId: string;
  trigger: DrawingQuestionTrigger;
  detectedObject: DetectedObject | null;
  askedObjectLabels: string[];
};

export type GenerateDrawingQuestionResponse = {
  questionMessage: ConversationMessageContract;
  detectedObject: DetectedObject | null;
};

export interface DrawingInteractionService {
  analyzeDrawingSnapshot(
    request: AnalyzeDrawingSnapshotRequest,
  ): Promise<AnalyzeDrawingSnapshotResponse>;
  generateQuestion(request: GenerateDrawingQuestionRequest): Promise<GenerateDrawingQuestionResponse>;
}
