export type SessionStatus =
  'DRAFT' | 'DRAWING' | 'CONVERSING' | 'ANALYZING' | 'COMPLETED' | 'FAILED';

export type QuestionType = 'IDENTITY' | 'ACTION' | 'EMOTION' | 'RELATION' | 'STORY';

export type AnswerType = 'VOICE_TEXT' | 'OPTION' | 'EMOTION';

export type PointerInputType = 'mouse' | 'pen' | 'touch' | 'unknown';
