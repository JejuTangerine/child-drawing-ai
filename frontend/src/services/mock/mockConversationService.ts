import type { ConversationService } from '../contracts/conversation.service';
import { getNowIso, wait } from './mockUtils';

export const mockConversationService: ConversationService = {
  startConversation(sessionId) {
    return wait({
      conversationSessionId: 'conversation-1',
      drawingSessionId: sessionId,
      status: 'ACTIVE',
      reused: true,
    });
  },
  generateNextQuestion() {
    return wait({
      questionMessage: {
        id: `message-q-${Date.now()}`,
        senderType: 'AI',
        messageType: 'QUESTION',
        contentText: '지금 그리고 있는 건 뭐야?',
        sttText: null,
        speechStatus: null,
        answerStatus: null,
        options: [
          { id: 'option-person', label: '사람이야', value: '사람' },
          { id: 'option-animal', label: '동물이야', value: '동물' },
          { id: 'option-food', label: '음식이야', value: '음식' },
          { id: 'option-other', label: '다른 거야', value: '기타' },
        ],
        createdAt: getNowIso(),
      },
      detectedObjects: [],
    });
  },
  submitVoiceAnswer() {
    return wait(
      {
        answerMessageId: 'message-temp-answer',
        sttText: null,
        speechStatus: 'UPLOADED',
        answerStatus: 'CONFIRMED',
      },
      900,
    );
  },
  confirmAnswer(answerMessageId) {
    return wait({
      answerMessageId,
      answerStatus: 'CONFIRMED',
    });
  },
  discardAnswer() {
    return wait({
      deleted: true,
    });
  },
  submitOptionAnswer() {
    return wait({
      answerMessageId: 'message-option-answer',
      answerStatus: 'CONFIRMED',
    });
  },
};
