import type {
  CanvasSize,
  ChildSummary,
  CommunityPostSummary,
  ConversationMessageContract,
  DetectedObject,
  DrawingSessionSummary,
  DrawingSessionStage,
  DrawingSessionStatus,
  DrawingTypeSummary,
  PageInfo,
  ReportStatus,
  ReportSummary,
} from './domain';

export type S12ChildHomeData = {
  child: ChildSummary;
  availableDrawingTypes: DrawingTypeSummary[];
  recentSessions: DrawingSessionSummary[];
};

export type S15DrawingConversationData = {
  session: {
    id: string;
    childId: string;
    drawingType: DrawingTypeSummary;
    status: DrawingSessionStatus;
    currentStage: DrawingSessionStage;
    hasDraft: boolean;
    draftSavedAt: string | null;
    lastSavedAt: string | null;
  };
  canvas: {
    size: CanvasSize;
    pressureSupported: boolean;
  };
  conversation: {
    conversationSessionId: string | null;
    messages: ConversationMessageContract[];
    currentQuestion: ConversationMessageContract | null;
  };
};

export type S17EmotionFinishData = {
  sessionId: string;
  child: ChildSummary;
  selectedEmotions: string[];
  emotionOptions: {
    code: string;
    label: string;
    emoji: string;
  }[];
};

export type S04GuardianHomeData = {
  guardian: {
    id: string;
    nickname: string;
  };
  children: ChildSummary[];
  recentReports: ReportSummary[];
};

export type S041ActivityListData = {
  child: ChildSummary;
  sessions: DrawingSessionSummary[];
  pageInfo: PageInfo;
};

export type S042ReportDetailData = {
  reportId: string;
  sessionId: string;
  status: ReportStatus;
  finalImageUrl: string;
  detectedObjects: DetectedObject[];
  conversationSummary: string;
  selectedEmotions: string[];
  totalDurationSeconds: number;
  drawingDurationSeconds: number;
  longPauseCount: number;
  eraseCount: number;
  pressure: {
    supported: boolean;
    average: number | null;
    max: number | null;
    min: number | null;
  };
  limitationsText: string;
};

export type S07CommunityListData = {
  posts: CommunityPostSummary[];
  pageInfo: PageInfo;
};

export type S071CommunityDetailData = {
  post: {
    id: string;
    title: string;
    content: string;
    postType: string;
    authorNickname: string;
    likeCount: number;
    commentCount: number;
    createdAt: string;
  };
  comments: {
    id: string;
    authorNickname: string;
    content: string;
    createdAt: string;
  }[];
};

export type { DrawingSessionSummary } from './domain';
