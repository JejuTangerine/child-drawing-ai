import type { CurrentUser } from '../../contracts/domain';
import type {
  S041ActivityListData,
  S042ReportDetailData,
  S04GuardianHomeData,
  S071CommunityDetailData,
  S07CommunityListData,
  S12ChildHomeData,
  S15DrawingConversationData,
  S17EmotionFinishData,
} from '../../contracts/screens';

export const mockCurrentUser: CurrentUser = {
  id: 'user-guardian-1',
  nickname: '민지엄마',
  role: 'GUARDIAN',
};

export const mockChildHome: S12ChildHomeData = {
  child: {
    id: 'child-1',
    nickname: '도윤',
    profileImageUrl: null,
    preferredCharacter: '곰돌이',
  },
  availableDrawingTypes: [
    {
      id: 'drawing-type-house',
      code: 'HOUSE',
      name: '그림 그리기',
      guideText: '오늘 마음에 떠오르는 장면을 자유롭게 그려요.',
    },
    {
      id: 'drawing-type-family',
      code: 'FAMILY',
      name: '가족 그리기',
      guideText: '함께 있고 싶은 사람이나 장면을 그려요.',
    },
  ],
  recentSessions: [
    {
      id: 'session-1',
      childId: 'child-1',
      title: '우리 집',
      drawingTypeName: '그림 그리기',
      thumbnailUrl: null,
      status: 'COMPLETED',
      currentStage: 'EMOTION_SELECTION',
      reportStatus: 'READY',
      startedAt: '2026-07-18T09:20:00+09:00',
      completedAt: '2026-07-18T09:42:00+09:00',
    },
    {
      id: 'session-2',
      childId: 'child-1',
      title: null,
      drawingTypeName: '가족 그리기',
      thumbnailUrl: null,
      status: 'IN_PROGRESS',
      currentStage: 'DRAWING',
      reportStatus: null,
      startedAt: '2026-07-17T19:10:00+09:00',
      completedAt: null,
    },
  ],
};

export const mockDrawingConversation: S15DrawingConversationData = {
  session: {
    id: 'session-1',
    childId: 'child-1',
    drawingType: mockChildHome.availableDrawingTypes[0],
    status: 'IN_PROGRESS',
    currentStage: 'DRAWING',
    hasDraft: true,
    draftSavedAt: '2026-07-18T09:34:00+09:00',
    lastSavedAt: '2026-07-18T09:34:00+09:00',
  },
  canvas: {
    size: {
      width: 1024,
      height: 720,
    },
    pressureSupported: true,
  },
  conversation: {
    conversationSessionId: 'conversation-1',
    messages: [
      {
        id: 'message-q-1',
        senderType: 'AI',
        messageType: 'QUESTION',
        contentText: '이 집에는 누가 함께 살고 있어?',
        sttText: null,
        speechStatus: null,
        answerStatus: null,
        options: [
          { id: 'option-1', label: '가족', value: '가족' },
          { id: 'option-2', label: '친구', value: '친구' },
          { id: 'option-3', label: '혼자', value: '혼자' },
        ],
        createdAt: '2026-07-18T09:35:00+09:00',
      },
      {
        id: 'message-a-1',
        senderType: 'CHILD',
        messageType: 'VOICE_ANSWER',
        contentText: null,
        sttText: '엄마랑 나랑 같이 있어요',
        speechStatus: 'CONFIRMED',
        answerStatus: 'CONFIRMED',
        options: [],
        createdAt: '2026-07-18T09:36:00+09:00',
      },
    ],
    currentQuestion: {
      id: 'message-q-2',
      senderType: 'AI',
      messageType: 'QUESTION',
      contentText: '오른쪽에 있는 해는 어떤 기분일까?',
      sttText: null,
      speechStatus: null,
      answerStatus: null,
      options: [
        { id: 'option-happy', label: '기뻐요', value: '기쁨' },
        { id: 'option-calm', label: '편안해요', value: '편안함' },
        { id: 'option-not-sure', label: '모르겠어요', value: '모르겠어' },
      ],
      createdAt: '2026-07-18T09:38:00+09:00',
    },
  },
};

export const mockEmotionFinish: S17EmotionFinishData = {
  sessionId: 'session-1',
  child: mockChildHome.child,
  selectedEmotions: ['편안함'],
  emotionOptions: [
    { code: 'HAPPY', label: '기쁨', emoji: ':)' },
    { code: 'SAD', label: '슬픔', emoji: ':(' },
    { code: 'ANGRY', label: '화남', emoji: '!' },
    { code: 'SCARED', label: '무서움', emoji: '?' },
    { code: 'CALM', label: '편안함', emoji: '~' },
    { code: 'NOT_SURE', label: '모르겠어', emoji: '...' },
  ],
};

export const mockGuardianHome: S04GuardianHomeData = {
  guardian: {
    id: mockCurrentUser.id,
    nickname: mockCurrentUser.nickname,
  },
  children: [mockChildHome.child],
  recentReports: [
    {
      id: 'report-1',
      sessionId: 'session-1',
      status: 'READY',
      title: '우리 집',
      thumbnailUrl: null,
      completedAt: '2026-07-18T09:45:00+09:00',
    },
    {
      id: 'report-2',
      sessionId: 'session-3',
      status: 'GENERATING',
      title: '오늘의 마음',
      thumbnailUrl: null,
      completedAt: null,
    },
    {
      id: 'report-3',
      sessionId: 'session-4',
      status: 'FAILED',
      title: '가족 산책',
      thumbnailUrl: null,
      completedAt: null,
    },
  ],
};

export const mockActivityList: S041ActivityListData = {
  child: mockChildHome.child,
  sessions: mockChildHome.recentSessions,
  pageInfo: {
    page: 1,
    size: 20,
    totalItems: 2,
    totalPages: 1,
  },
};

export const mockReportDetail: S042ReportDetailData = {
  reportId: 'report-1',
  sessionId: 'session-1',
  status: 'READY',
  finalImageUrl: '',
  detectedObjects: [
    { label: '집', confidence: 0.91 },
    { label: '해', confidence: 0.78 },
    { label: '사람', confidence: 0.64 },
  ],
  conversationSummary: '아이는 집 안에 엄마와 자신이 함께 있다고 말했고, 해를 편안한 대상으로 표현했습니다.',
  selectedEmotions: ['편안함'],
  totalDurationSeconds: 1320,
  drawingDurationSeconds: 1020,
  longPauseCount: 3,
  eraseCount: 5,
  pressure: {
    supported: true,
    average: 0.42,
    max: 0.81,
    min: 0.12,
  },
  limitationsText:
    '이 리포트는 진단이나 치료 목적이 아닌 보호자 참고용 관찰 기록입니다. 중요한 판단은 전문가와 상의해 주세요.',
};

export const mockCommunityList: S07CommunityListData = {
  posts: [
    {
      id: 'post-1',
      title: '아이가 검은색만 쓰려고 해요, 괜찮은 걸까요?',
      excerpt: '요즘 그림에서 검은 크레파스를 자주 골라서 걱정돼요.',
      postType: '전문가 Q&A',
      authorNickname: '달빛토끼',
      commentCount: 2,
      likeCount: 24,
      createdAt: '2026-07-18T08:10:00+09:00',
    },
    {
      id: 'post-2',
      title: '비 오는 날 그리기 활동 후기',
      excerpt: '주말에 아이와 함께 빗소리를 들으며 그림을 그려봤어요.',
      postType: '보호자 이야기',
      authorNickname: '민지엄마',
      commentCount: 1,
      likeCount: 11,
      createdAt: '2026-07-17T20:20:00+09:00',
    },
  ],
  pageInfo: {
    page: 1,
    size: 20,
    totalItems: 2,
    totalPages: 1,
  },
};

export const mockCommunityDetail: S071CommunityDetailData = {
  post: {
    id: 'post-1',
    title: '아이가 검은색만 쓰려고 해요, 괜찮은 걸까요?',
    content:
      '6살 아이인데 최근 한 달째 그림마다 검은 크레파스만 골라요. 억지로 다른 색을 권하는 게 맞을지 궁금합니다.',
    postType: '전문가 Q&A',
    authorNickname: '달빛토끼',
    likeCount: 24,
    commentCount: 2,
    createdAt: '2026-07-18T08:10:00+09:00',
  },
  comments: [
    {
      id: 'comment-1',
      authorNickname: '김하늘 미술치료사',
      content:
        '특정 색만 고르는 시기는 발달 과정에서 흔히 나타날 수 있습니다. 색 자체보다 그림의 이야기와 아이의 설명을 함께 살펴보세요.',
      createdAt: '2026-07-18T10:00:00+09:00',
    },
    {
      id: 'comment-2',
      authorNickname: '햇살맘',
      content: '저희 아이도 비슷한 시기가 있었는데 지나고 나니 다양한 색을 쓰더라고요.',
      createdAt: '2026-07-18T11:15:00+09:00',
    },
  ],
};
