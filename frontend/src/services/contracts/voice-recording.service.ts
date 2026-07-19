import type { AnswerStatus } from '../../contracts/domain';

export type VoiceRecordingStatus =
  | 'IDLE'
  | 'REQUESTING_PERMISSION'
  | 'RECORDING'
  | 'RECORDED'
  | 'SAVED'
  | 'FAILED';

export type VoiceRecording = {
  id: string;
  blob: Blob;
  objectUrl: string;
  durationMs: number;
  mimeType: string;
  createdAt: string;
};

export type SaveVoiceRecordingResponse = {
  recordingId: string;
  answerStatus: AnswerStatus;
};

export interface VoiceRecordingService {
  isSupported(): boolean;
  start(): Promise<void>;
  stop(): Promise<VoiceRecording>;
  save(recordingId: string): Promise<SaveVoiceRecordingResponse>;
  discard(recordingId: string): void;
  cancelActive(): void;
}
