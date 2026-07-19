import { mockAuthService } from './mock/mockAuthService';
import { mockChildService } from './mock/mockChildService';
import { mockCommunityService } from './mock/mockCommunityService';
import { mockConversationService } from './mock/mockConversationService';
import { mockDrawingSessionService } from './mock/mockDrawingSessionService';
import { mockDrawingInteractionService } from './mock/mockDrawingInteractionService';
import { mockReportService } from './mock/mockReportService';
import { mockObjectDetectionService } from './mock/mockObjectDetectionService';
import { mockVoiceRecordingService } from './mock/mockVoiceRecordingService';

export const services = {
  auth: mockAuthService,
  child: mockChildService,
  drawingSession: mockDrawingSessionService,
  drawingInteraction: mockDrawingInteractionService,
  objectDetection: mockObjectDetectionService,
  voiceRecording: mockVoiceRecordingService,
  conversation: mockConversationService,
  report: mockReportService,
  community: mockCommunityService,
};
