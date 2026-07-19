import type { DrawingSessionService } from '../contracts/drawing-session.service';
import { mockActivityList, mockChildHome, mockDrawingConversation } from './mockData';
import { getNowIso, wait } from './mockUtils';
import type {
  DrawingDraft,
  DrawingSessionDetail,
  DrawingSessionSummary,
  DrawingTypeSummary,
} from '../../contracts/domain';

const draftStore = new Map<string, DrawingDraft>();
const sessionDetailStore = new Map<string, DrawingSessionDetail>();
const sessionStore = new Map<
  string,
  {
    childId: string;
    drawingType: DrawingTypeSummary;
    startedAt: string;
  }
>();

function createSessionId() {
  return typeof crypto.randomUUID === 'function' ? `session-${crypto.randomUUID()}` : `session-${Date.now()}`;
}

export const mockDrawingSessionService: DrawingSessionService = {
  createSession(request) {
    const drawingType =
      mockChildHome.availableDrawingTypes.find((item) => item.id === request.drawingTypeId) ??
      mockChildHome.availableDrawingTypes[0];

    const sessionId = createSessionId();
    const startedAt = getNowIso();

    sessionStore.set(sessionId, {
      childId: request.childId,
      drawingType,
      startedAt,
    });

    return wait({
      sessionId,
      status: 'IN_PROGRESS',
      currentStage: 'DRAWING',
      drawingType,
      startedAt,
    });
  },
  getDrawingConversation(sessionId = 'session-1') {
    const draft = draftStore.get(sessionId);
    const session = sessionStore.get(sessionId);
    const isKnownNewSession = Boolean(session);

    return wait({
      ...mockDrawingConversation,
      session: {
        ...mockDrawingConversation.session,
        id: sessionId,
        childId: session?.childId ?? mockDrawingConversation.session.childId,
        drawingType: session?.drawingType ?? mockDrawingConversation.session.drawingType,
        hasDraft: Boolean(draft) || (!isKnownNewSession && mockDrawingConversation.session.hasDraft),
        draftSavedAt: draft?.savedAt ?? (isKnownNewSession ? null : mockDrawingConversation.session.draftSavedAt),
        lastSavedAt: draft?.savedAt ?? (isKnownNewSession ? null : mockDrawingConversation.session.lastSavedAt),
      },
    });
  },
  saveStrokeBatch(_sessionId, request) {
    return wait({
      savedBatchSeq: request.batchSeq,
      lastSavedAt: getNowIso(),
    });
  },
  saveDraft(sessionId, request) {
    const savedAt = getNowIso();
    draftStore.set(sessionId, {
      sessionId,
      strokes: request.strokes ?? [],
      snapshotDataUrl: request.snapshotDataUrl,
      snapshotUrl: request.snapshotUrl,
      savedAt,
    });

    return wait({
      hasDraft: true,
      draftSavedAt: savedAt,
      lastSavedAt: savedAt,
      draftRestorable: Boolean(request.strokes?.length || request.snapshotDataUrl || request.snapshotUrl),
    });
  },
  loadDraft(sessionId) {
    return wait(draftStore.get(sessionId) ?? null);
  },
  saveEmotion(sessionId, request) {
    return wait({
      sessionId,
      currentStage: 'EMOTION_SELECTION',
      selectedEmotions: request.selectedEmotions,
    });
  },
  completeSession(sessionId, request) {
    const draft = draftStore.get(sessionId);
    sessionDetailStore.set(sessionId, {
      sessionId,
      status: 'COMPLETED',
      finalImageUrl: request.finalSnapshotDataUrl ?? draft?.snapshotDataUrl,
      thumbnailUrl: request.finalSnapshotDataUrl ?? draft?.snapshotDataUrl ?? null,
      strokes: request.finalStrokes ?? draft?.strokes,
      completedAt: getNowIso(),
      reportId: 'report-1',
    });

    return wait(
      {
        sessionId,
        status: 'COMPLETED',
        analysisId: 'analysis-1',
        reportId: 'report-1',
        reportStatus: 'GENERATING',
      },
      500,
    );
  },
  getActivityList() {
    const inProgressSessions: DrawingSessionSummary[] = Array.from(sessionStore.entries()).map(
      ([id, session]) => ({
        id,
        childId: session.childId,
        title: null,
        drawingTypeName: session.drawingType.name,
        thumbnailUrl: null,
        status: 'IN_PROGRESS',
        currentStage: 'DRAWING',
        reportStatus: null,
        startedAt: session.startedAt,
        completedAt: null,
      }),
    );

    return wait({
      ...mockActivityList,
      sessions: [...inProgressSessions, ...mockActivityList.sessions],
      pageInfo: {
        ...mockActivityList.pageInfo,
        totalItems: mockActivityList.pageInfo.totalItems + inProgressSessions.length,
      },
    });
  },
  getSessionDetail(sessionId) {
    return wait(
      sessionDetailStore.get(sessionId) ?? {
        sessionId,
        status: 'COMPLETED',
        thumbnailUrl: null,
        completedAt: null,
        reportId: 'report-1',
      },
    );
  },
};
