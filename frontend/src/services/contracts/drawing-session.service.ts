import type {
  ActivityListQuery,
  CompleteSessionRequest,
  CompleteSessionResponse,
  CreateDrawingSessionRequest,
  CreateDrawingSessionResponse,
  DrawingSessionDetailResponse,
  LoadDraftResponse,
  SaveDraftRequest,
  SaveDraftResponse,
  SaveEmotionRequest,
  SaveEmotionResponse,
  SaveStrokeBatchRequest,
  SaveStrokeBatchResponse,
} from '../../contracts/api';
import type { S041ActivityListData, S15DrawingConversationData } from '../../contracts/screens';

export interface DrawingSessionService {
  createSession(request: CreateDrawingSessionRequest): Promise<CreateDrawingSessionResponse>;
  getDrawingConversation(sessionId: string): Promise<S15DrawingConversationData>;
  saveStrokeBatch(
    sessionId: string,
    request: SaveStrokeBatchRequest,
  ): Promise<SaveStrokeBatchResponse>;
  saveDraft(sessionId: string, request: SaveDraftRequest): Promise<SaveDraftResponse>;
  loadDraft(sessionId: string): Promise<LoadDraftResponse>;
  saveEmotion(sessionId: string, request: SaveEmotionRequest): Promise<SaveEmotionResponse>;
  completeSession(
    sessionId: string,
    request: CompleteSessionRequest,
  ): Promise<CompleteSessionResponse>;
  getActivityList(childId: string, query: ActivityListQuery): Promise<S041ActivityListData>;
  getSessionDetail(sessionId: string): Promise<DrawingSessionDetailResponse>;
}
