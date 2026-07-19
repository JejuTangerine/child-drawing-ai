import type {
  AnalysisStatus,
  AnswerStatus,
  DrawingSessionStage,
  DrawingSessionStatus,
  ReportStatus,
  SaveStatus,
  SpeechStatus,
} from '../contracts/domain';

export function drawingSessionStatusLabel(status: DrawingSessionStatus) {
  return {
    IN_PROGRESS: '진행 중',
    COMPLETED: '완료',
    CANCELLED: '취소됨',
    DELETED: '삭제됨',
  }[status];
}

export function drawingSessionStageLabel(stage: DrawingSessionStage) {
  return {
    DRAWING: '그림 그리는 중',
    CONVERSATION: '질문에 답하는 중',
    EMOTION_SELECTION: '마음 고르는 중',
  }[stage];
}

export function reportStatusLabel(status: ReportStatus) {
  return {
    PENDING: '리포트 준비 중',
    GENERATING: '리포트 생성 중',
    READY: '리포트 완료',
    FAILED: '생성 실패',
  }[status];
}

export function analysisStatusLabel(status: AnalysisStatus) {
  return {
    PENDING: '분석 대기 중',
    PROCESSING: '분석 중',
    SUCCEEDED: '분석 완료',
    FAILED: '분석 실패',
  }[status];
}

export function speechStatusLabel(status: SpeechStatus) {
  return {
    UPLOADED: '음성 업로드됨',
    TRANSCRIBING: '말을 글로 바꾸는 중',
    TRANSCRIBED: '글 변환 완료',
    CONFIRMED: '답변 확인됨',
    DISCARDED: '다시 말하기',
    FAILED: '음성 인식 실패',
  }[status];
}

export function answerStatusLabel(status: AnswerStatus) {
  return {
    TEMP: '확인 필요',
    CONFIRMED: '확정됨',
    DISCARDED: '폐기됨',
  }[status];
}

export function saveStatusLabel(status: SaveStatus) {
  return {
    IDLE: '저장 대기',
    SAVING: '저장 중',
    SAVED: '저장됨',
    FAILED: '저장 실패',
  }[status];
}
