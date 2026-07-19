import type {
  VoiceRecording,
  VoiceRecordingService,
} from '../contracts/voice-recording.service';
import { getNowIso, wait } from './mockUtils';

let mediaRecorder: MediaRecorder | null = null;
let activeStream: MediaStream | null = null;
let startedAt = 0;
let chunks: BlobPart[] = [];

const recordings = new Map<string, VoiceRecording>();

function getMimeType() {
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type));
}

function stopTracks() {
  activeStream?.getTracks().forEach((track) => track.stop());
  activeStream = null;
}

export const mockVoiceRecordingService: VoiceRecordingService = {
  isSupported() {
    return (
      typeof navigator.mediaDevices?.getUserMedia === 'function' &&
      typeof MediaRecorder !== 'undefined'
    );
  },

  async start() {
    if (!this.isSupported()) {
      throw new Error('VOICE_RECORDING_UNSUPPORTED');
    }

    this.cancelActive();
    chunks = [];
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const mimeType = getMimeType();
    mediaRecorder = new MediaRecorder(
      activeStream,
      mimeType ? { mimeType } : undefined,
    );
    mediaRecorder.addEventListener('dataavailable', (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data);
      }
    });
    startedAt = Date.now();
    mediaRecorder.start();
  },

  stop() {
    return new Promise<VoiceRecording>((resolve, reject) => {
      if (!mediaRecorder || mediaRecorder.state === 'inactive') {
        reject(new Error('VOICE_RECORDING_NOT_STARTED'));
        return;
      }

      const recorder = mediaRecorder;
      recorder.addEventListener(
        'stop',
        () => {
          const mimeType = recorder.mimeType || 'audio/webm';
          const blob = new Blob(chunks, { type: mimeType });
          const recording: VoiceRecording = {
            id: `voice-${Date.now()}`,
            blob,
            objectUrl: URL.createObjectURL(blob),
            durationMs: Date.now() - startedAt,
            mimeType,
            createdAt: getNowIso(),
          };

          recordings.set(recording.id, recording);
          mediaRecorder = null;
          chunks = [];
          stopTracks();
          resolve(recording);
        },
        { once: true },
      );
      recorder.stop();
    });
  },

  save(recordingId) {
    if (!recordings.has(recordingId)) {
      return Promise.reject(new Error('VOICE_RECORDING_NOT_FOUND'));
    }

    return wait({
      recordingId,
      answerStatus: 'CONFIRMED',
    });
  },

  discard(recordingId) {
    const recording = recordings.get(recordingId);
    if (recording) {
      URL.revokeObjectURL(recording.objectUrl);
      recordings.delete(recordingId);
    }
  },

  cancelActive() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    mediaRecorder = null;
    chunks = [];
    stopTracks();
  },
};
