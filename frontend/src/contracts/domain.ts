export type DrawingSessionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'DELETED';

export type DrawingSessionStage = 'DRAWING' | 'CONVERSATION' | 'EMOTION_SELECTION';

export type AnalysisStatus = 'PENDING' | 'PROCESSING' | 'SUCCEEDED' | 'FAILED';

export type ReportStatus = 'PENDING' | 'GENERATING' | 'READY' | 'FAILED';

export type SpeechStatus =
  | 'UPLOADED'
  | 'TRANSCRIBING'
  | 'TRANSCRIBED'
  | 'CONFIRMED'
  | 'DISCARDED'
  | 'FAILED';

export type AnswerStatus = 'TEMP' | 'CONFIRMED' | 'DISCARDED';

export type SaveStatus = 'IDLE' | 'SAVING' | 'SAVED' | 'FAILED';

export type CompleteRequestStatus = 'IDLE' | 'SUBMITTING' | 'FAILED';

export type PageInfo = {
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
};

export type ChildSummary = {
  id: string;
  nickname: string;
  profileImageUrl: string | null;
  preferredCharacter: string | null;
};

export type DrawingTypeSummary = {
  id: string;
  code: string;
  name: string;
  guideText: string | null;
};

export type CanvasSize = {
  width: number;
  height: number;
};

export type StrokePointPayload = {
  pointerType: 'mouse' | 'pen' | 'touch';
  x: number;
  y: number;
  timestamp: number;
  pressure: number | null;
};

export type StrokePayload = {
  strokeId: string;
  tool: 'pen' | 'eraser';
  color: string;
  brushSize: number;
  points: StrokePointPayload[];
};

export type DrawingStrokePoint = StrokePointPayload;

export type DrawingStroke = StrokePayload;

export type DrawingDraft = {
  sessionId: string;
  strokes: DrawingStroke[];
  snapshotDataUrl?: string;
  snapshotUrl?: string;
  savedAt: string;
};

export type DrawingSessionDetail = {
  sessionId: string;
  status: DrawingSessionStatus;
  finalImageUrl?: string;
  thumbnailUrl?: string | null;
  strokes?: DrawingStroke[];
  startedAt?: string;
  completedAt?: string | null;
  selectedEmotions?: string[];
  reportId?: string | null;
};

export type DrawingSessionSummary = {
  id: string;
  childId: string;
  title: string | null;
  drawingTypeName: string;
  thumbnailUrl: string | null;
  status: DrawingSessionStatus;
  currentStage: DrawingSessionStage;
  reportStatus: ReportStatus | null;
  startedAt: string;
  completedAt: string | null;
};

export type AnswerOption = {
  id: string;
  label: string;
  value: string;
};

export type ConversationMessageContract = {
  id: string;
  senderType: 'AI' | 'CHILD';
  messageType: 'QUESTION' | 'VOICE_ANSWER' | 'OPTION_ANSWER' | 'SYSTEM';
  contentText: string | null;
  sttText: string | null;
  speechStatus: SpeechStatus | null;
  answerStatus: AnswerStatus | null;
  options: AnswerOption[];
  createdAt: string;
};

export type DetectedObject = {
  label: string;
  confidence: number | null;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

export type ReportSummary = {
  id: string;
  sessionId: string;
  status: ReportStatus;
  title: string | null;
  thumbnailUrl: string | null;
  completedAt: string | null;
};

export type CommunityPostSummary = {
  id: string;
  title: string;
  excerpt: string;
  postType: string;
  authorNickname: string;
  commentCount: number;
  likeCount: number;
  createdAt: string;
};

export type CurrentUser = {
  id: string;
  nickname: string;
  role: 'GUARDIAN';
};
