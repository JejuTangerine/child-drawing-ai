import type {
  AnswerStatus,
  CanvasSize,
  ConversationMessageContract,
  DetectedObject,
  DrawingDraft,
  DrawingSessionDetail,
  DrawingSessionStage,
  DrawingSessionStatus,
  DrawingStroke,
  DrawingTypeSummary,
  ReportStatus,
  SpeechStatus,
  StrokePayload,
} from './domain';

export type ApiSuccess<TData> = {
  success: true;
  data: TData;
  message: string | null;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown | null;
  };
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiError;

export type AuthSession = {
  accessToken: string;
  userId: string;
};

export type CreateDrawingSessionRequest = {
  childId: string;
  drawingTypeId: string;
  inputMethod: 'CANVAS';
};

export type CreateDrawingSessionResponse = {
  sessionId: string;
  status: DrawingSessionStatus;
  currentStage: DrawingSessionStage;
  drawingType: DrawingTypeSummary;
  startedAt: string;
};

export type SaveStrokeBatchRequest = {
  batchSeq: number;
  canvasSize: CanvasSize;
  strokes: StrokePayload[];
};

export type SaveStrokeBatchResponse = {
  savedBatchSeq: number;
  lastSavedAt: string;
};

export type SaveDraftRequest = {
  strokes?: DrawingStroke[];
  snapshotDataUrl?: string;
  snapshotUrl?: string;
  lastBatchSeq: number;
};

export type SaveDraftResponse = {
  hasDraft: boolean;
  draftSavedAt: string;
  lastSavedAt: string;
  draftRestorable: boolean;
};

export type LoadDraftResponse = DrawingDraft | null;

export type StartConversationResponse = {
  conversationSessionId: string;
  drawingSessionId: string;
  status: 'ACTIVE' | 'COMPLETED';
  reused: boolean;
};

export type GenerateQuestionRequest = {
  conversationSessionId: string;
  snapshotAssetId?: string;
};

export type GenerateQuestionResponse = {
  questionMessage: ConversationMessageContract;
  detectedObjects: DetectedObject[];
};

export type VoiceAnswerResponse = {
  answerMessageId: string;
  sttText: string | null;
  speechStatus: SpeechStatus;
  answerStatus: AnswerStatus;
};

export type ConfirmAnswerRequest = {
  confirmedText: string;
};

export type ConfirmAnswerResponse = {
  answerMessageId: string;
  answerStatus: 'CONFIRMED';
};

export type DiscardAnswerResponse = {
  deleted: true;
};

export type OptionAnswerRequest = {
  selectedOptionId: string;
  selectedText: string;
};

export type SaveEmotionRequest = {
  selectedEmotions: string[];
  expressedEmotionText: string | null;
};

export type SaveEmotionResponse = {
  sessionId: string;
  currentStage: 'EMOTION_SELECTION';
  selectedEmotions: string[];
};

export type CompleteSessionRequest = {
  finalAssetId?: string;
  finalSnapshotDataUrl?: string;
  finalStrokes?: DrawingStroke[];
  finalStrokeVersion?: number;
  lastBatchSeq: number;
};

export type CompleteSessionResponse = {
  sessionId: string;
  status: 'COMPLETED';
  analysisId: string;
  reportId: string | null;
  reportStatus: ReportStatus;
};

export type DrawingSessionDetailResponse = DrawingSessionDetail;

export type ReportStatusResponse = {
  sessionId: string;
  reportId: string | null;
  reportStatus: ReportStatus;
};

export type ActivityListQuery = {
  page?: number;
  size?: number;
};

export type CommunityPostListQuery = {
  page?: number;
  size?: number;
};
