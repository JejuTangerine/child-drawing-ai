import {
  OBJECT_DETECTION_CONFIDENCE_THRESHOLD,
} from '../../constants/drawingInteraction';
import type { DetectedObject } from '../../contracts/domain';
import type {
  DrawingInteractionService,
  DrawingQuestionTrigger,
} from '../contracts/drawing-interaction.service';
import { getNowIso, wait } from './mockUtils';
import { mockObjectDetectionService } from './mockObjectDetectionService';

const openDrawingQuestions = [
  '여기에 새로 그린 건 뭐야?',
  '지금 그리고 있는 건 뭐야?',
  '새로 그린 것에 대해 이야기해줄래?',
];

const idleQuestions = [
  '어떤 걸 더 그려볼까?',
  '지금 그리고 있는 건 뭐야?',
  '여기에서 제일 마음에 드는 건 뭐야?',
];

const openObjectOptions = ['사람이야', '동물이야', '음식이야', '다른 거야', '잘 모르겠어'];

const idleOptions = ['사람', '동물', '좋아하는 것', '색칠', '잘 모르겠어'];

const confirmObjectOptions = ['맞아', '아니야', '다른 거야', '잘 모르겠어'];

function pickOne(items: string[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function canUseDetectedObject(detectedObject: DetectedObject | null) {
  return (
    Boolean(detectedObject?.label) &&
    (detectedObject?.confidence ?? 0) >= OBJECT_DETECTION_CONFIDENCE_THRESHOLD
  );
}

function getQuestionText(trigger: DrawingQuestionTrigger, detectedObject: DetectedObject | null) {
  const reliableDetectedObject = canUseDetectedObject(detectedObject) ? detectedObject : null;

  if (trigger !== 'IDLE' && reliableDetectedObject) {
    return `이건 ${reliableDetectedObject.label}을 그린 거야?`;
  }

  if (trigger === 'IDLE') {
    return pickOne(idleQuestions);
  }

  return pickOne(openDrawingQuestions);
}

function getOptions(trigger: DrawingQuestionTrigger, detectedObject: DetectedObject | null) {
  if (trigger !== 'IDLE' && canUseDetectedObject(detectedObject)) {
    return confirmObjectOptions;
  }

  if (trigger === 'IDLE') {
    return idleOptions;
  }

  return openObjectOptions;
}

export const mockDrawingInteractionService: DrawingInteractionService = {
  async analyzeDrawingSnapshot(request) {
    const detection = await mockObjectDetectionService.detect({
      sessionId: request.sessionId,
      snapshot: request.snapshot,
      askedObjectLabels: request.askedObjectLabels,
    });
    const reliableObject =
      detection.objects.find((object) => canUseDetectedObject(object)) ?? null;

    return {
      detectedObject: reliableObject,
      shouldAskQuestion: true,
    };
  },
  generateQuestion(request) {
    const detectedObject = canUseDetectedObject(request.detectedObject)
      ? request.detectedObject
      : null;
    const text = getQuestionText(request.trigger, detectedObject);
    const options = getOptions(request.trigger, detectedObject);

    return wait({
      detectedObject,
      questionMessage: {
        id: `message-auto-${Date.now()}`,
        senderType: 'AI',
        messageType: 'QUESTION',
        contentText: text,
        sttText: null,
        speechStatus: null,
        answerStatus: null,
        options: options.map((option, index) => ({
          id: `auto-option-${index}`,
          label: option,
          value: option,
        })),
        createdAt: getNowIso(),
      },
    });
  },
};
