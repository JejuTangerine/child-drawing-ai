export type SessionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'DELETED';

export type SessionStage = 'DRAWING' | 'CONVERSATION' | 'EMOTION_SELECTION';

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

export type QuestionType = 'IDENTITY' | 'ACTION' | 'EMOTION' | 'RELATION' | 'STORY';

export type AnswerType = 'VOICE_TEXT' | 'OPTION' | 'EMOTION';

export type PointerInputType = 'mouse' | 'pen' | 'touch' | 'unknown';

export type StrokePoint = {
  x: number;
  y: number;
  timestamp: number;
  pressure: number | null;
};

export type Stroke = {
  strokeId: string;
  tool: 'pen' | 'eraser';
  color: string;
  brushSize: number;
  startTime: number;
  endTime: number;
  points: StrokePoint[];
};
