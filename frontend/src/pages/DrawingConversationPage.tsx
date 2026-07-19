import { useMutation, useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ErrorState, LoadingState } from '../components/common/AsyncState';
import { Canvas } from '../components/drawing/Canvas';
import { DrawingToolbar } from '../components/drawing/DrawingToolbar';
import { FloatingAnswerSheet } from '../components/drawing/FloatingAnswerSheet';
import { SaveStatus } from '../components/drawing/SaveStatus';
import {
  AUTOSAVE_DEBOUNCE_MS,
  DRAWING_CHANGE_PAUSE_TRIGGER_MS,
  DRAWING_IDLE_TRIGGER_MS,
  MAX_AUTO_QUESTIONS,
  MEANINGFUL_STROKE_THRESHOLD,
  QUESTION_COOLDOWN_MS,
  QUESTION_AUTO_DISMISS_MS,
  QUESTION_WATCHING_MS,
} from '../constants/drawingInteraction';
import type {
  AnswerOption,
  AnswerStatus,
  ConversationMessageContract,
  DrawingDraft,
  DrawingSessionStage,
  SaveStatus as SaveStatusValue,
  SpeechStatus,
} from '../contracts/domain';
import type {
  VoiceRecording,
  VoiceRecordingStatus,
} from '../services/contracts/voice-recording.service';
import { services } from '../services';
import { drawingSessionStageLabel } from '../utils/displayLabels';

export function DrawingConversationPage() {
  const { sessionId = 'session-1' } = useParams();
  const navigate = useNavigate();
  const [stage, setStage] = useState<DrawingSessionStage>('DRAWING');
  const [activeTool, setActiveTool] = useState<'pen' | 'eraser'>('pen');
  const [activeColor, setActiveColor] = useState('#ef4444');
  const [brushSize, setBrushSize] = useState(8);
  const [undoSignal, setUndoSignal] = useState(0);
  const [clearSignal, setClearSignal] = useState(0);
  const [saveStatus, setSaveStatus] = useState<SaveStatusValue>('SAVED');
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus | null>(null);
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus | null>(null);
  const [sttText, setSttText] = useState<string | null>(null);
  const [voiceRecordingStatus, setVoiceRecordingStatus] = useState<VoiceRecordingStatus>('IDLE');
  const [voiceRecording, setVoiceRecording] = useState<VoiceRecording | null>(null);
  const [voiceRecordingSeconds, setVoiceRecordingSeconds] = useState(0);
  const [voiceRecordingError, setVoiceRecordingError] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<ConversationMessageContract | null>(null);
  const [answerSheetOpen, setAnswerSheetOpen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [isDodamWatching, setIsDodamWatching] = useState(false);
  const strokeCountSinceQuestionRef = useRef(0);
  const autoQuestionCountRef = useRef(0);
  const askedObjectLabelsRef = useRef<string[]>([]);
  const lastInputAtRef = useRef(Date.now());
  const lastQuestionAtRef = useRef(0);
  const changePauseTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const autoSaveTimerRef = useRef<number | null>(null);
  const questionDismissTimerRef = useRef<number | null>(null);
  const voiceTimerRef = useRef<number | null>(null);
  const currentDrawingDraftRef = useRef<Omit<DrawingDraft, 'sessionId' | 'savedAt'> | null>(null);

  const { data, isError, isLoading } = useQuery({
    queryKey: ['drawing-conversation', sessionId],
    queryFn: () => services.drawingSession.getDrawingConversation(sessionId),
  });

  const draftQuery = useQuery({
    queryKey: ['drawing-draft', sessionId],
    queryFn: () => services.drawingSession.loadDraft(sessionId),
    enabled: Boolean(data?.session.hasDraft),
  });

  const saveDraft = useMutation({
    mutationFn: () => {
      setSaveStatus('SAVING');
      return services.drawingSession.saveDraft(sessionId, {
        strokes: currentDrawingDraftRef.current?.strokes ?? [],
        snapshotDataUrl: currentDrawingDraftRef.current?.snapshotDataUrl,
        snapshotUrl: currentDrawingDraftRef.current?.snapshotUrl,
        lastBatchSeq: 1,
      });
    },
    onSuccess: (response) => {
      setSaveStatus('SAVED');
      setLastSavedAt(response.lastSavedAt);
    },
    onError: () => setSaveStatus('FAILED'),
  });

  const canAskAutoQuestion = useCallback(() => {
    const now = Date.now();
    return (
      stage === 'DRAWING' &&
      !isDodamWatching &&
      !currentQuestion &&
      autoQuestionCountRef.current < MAX_AUTO_QUESTIONS &&
      now - lastQuestionAtRef.current > QUESTION_COOLDOWN_MS
    );
  }, [currentQuestion, isDodamWatching, stage]);

  const askDodamQuestion = useCallback(
    async (trigger: 'DRAWING_CHANGE' | 'IDLE' | 'MANUAL') => {
      if (trigger === 'MANUAL' && (isDodamWatching || currentQuestion)) {
        setAnswerSheetOpen(Boolean(currentQuestion));
        return;
      }

      if (trigger !== 'MANUAL' && !canAskAutoQuestion()) return;

      setIsDodamWatching(true);
      const analysis = await services.drawingInteraction.analyzeDrawingSnapshot({
        sessionId,
        trigger,
        strokeCountSinceQuestion: strokeCountSinceQuestionRef.current,
        askedObjectLabels: askedObjectLabelsRef.current,
      });

      window.setTimeout(async () => {
        if (!analysis.shouldAskQuestion && trigger !== 'MANUAL') {
          setIsDodamWatching(false);
          return;
        }

        const generated = await services.drawingInteraction.generateQuestion({
          sessionId,
          trigger,
          detectedObject: analysis.detectedObject,
          askedObjectLabels: askedObjectLabelsRef.current,
        });

        if (generated.detectedObject?.label) {
          askedObjectLabelsRef.current = [...askedObjectLabelsRef.current, generated.detectedObject.label];
        }

        setCurrentQuestion(generated.questionMessage);
        setStage('CONVERSATION');
        setAnswerSheetOpen(false);
        setSpeechStatus(null);
        setAnswerStatus(null);
        setSttText(null);
        setIsDodamWatching(false);
        strokeCountSinceQuestionRef.current = 0;
        lastQuestionAtRef.current = Date.now();
        if (trigger !== 'MANUAL') {
          autoQuestionCountRef.current += 1;
        }
      }, QUESTION_WATCHING_MS);
    },
    [canAskAutoQuestion, currentQuestion, isDodamWatching, sessionId],
  );

  const scheduleAutoSave = useCallback(() => {
    if (autoSaveTimerRef.current) window.clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = window.setTimeout(() => {
      saveDraft.mutate();
    }, AUTOSAVE_DEBOUNCE_MS);
  }, [saveDraft]);

  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      const idleForMs = Date.now() - lastInputAtRef.current;
      if (idleForMs >= DRAWING_IDLE_TRIGGER_MS) {
        void askDodamQuestion('IDLE');
      }
    }, DRAWING_IDLE_TRIGGER_MS);
  }, [askDodamQuestion]);

  const dismissQuestion = useCallback(() => {
    if (questionDismissTimerRef.current) window.clearTimeout(questionDismissTimerRef.current);
    if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
    services.voiceRecording.cancelActive();
    setStage('DRAWING');
    setCurrentQuestion(null);
    setAnswerSheetOpen(false);
    setSttText(null);
    setSpeechStatus(null);
    setAnswerStatus(null);
    setVoiceRecording((recording) => {
      if (recording) {
        services.voiceRecording.discard(recording.id);
      }
      return null;
    });
    setVoiceRecordingStatus('IDLE');
    setVoiceRecordingSeconds(0);
    setVoiceRecordingError(null);
    lastInputAtRef.current = Date.now();
    resetIdleTimer();
  }, [resetIdleTimer]);

  useEffect(() => {
    return () => {
      if (changePauseTimerRef.current) window.clearTimeout(changePauseTimerRef.current);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (autoSaveTimerRef.current) window.clearTimeout(autoSaveTimerRef.current);
      if (questionDismissTimerRef.current) window.clearTimeout(questionDismissTimerRef.current);
      if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
      services.voiceRecording.cancelActive();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (voiceRecording) {
        services.voiceRecording.discard(voiceRecording.id);
      }
    };
  }, [voiceRecording]);

  useEffect(() => {
    if (questionDismissTimerRef.current) window.clearTimeout(questionDismissTimerRef.current);

    if (stage !== 'CONVERSATION' || !currentQuestion || answerSheetOpen) return;

    questionDismissTimerRef.current = window.setTimeout(() => {
      dismissQuestion();
    }, QUESTION_AUTO_DISMISS_MS);
  }, [answerSheetOpen, currentQuestion, dismissQuestion, stage]);

  useEffect(() => {
    if (stage !== 'DRAWING' || currentQuestion) return;

    resetIdleTimer();
  }, [currentQuestion, resetIdleTimer, stage]);

  if (isLoading || draftQuery.isLoading) {
    return <PageFrame><LoadingState title="그림 화면을 준비하는 중" /></PageFrame>;
  }

  if (isError || draftQuery.isError || !data) {
    return <PageFrame><ErrorState title="그림 화면을 불러오지 못했어요" /></PageFrame>;
  }

  if (data.session.status === 'COMPLETED') {
    return (
      <PageFrame>
        <ErrorState title="이미 완료한 그림이에요" description="완료한 활동은 다시 그리지 않고 보기 화면에서 확인할 수 있어요." />
        <button className="mt-4 rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white" type="button" onClick={() => navigate(`/sessions/${sessionId}`)}>
          완료 그림 보기
        </button>
      </PageFrame>
    );
  }

  if (data.session.status === 'CANCELLED' || data.session.status === 'DELETED') {
    return <PageFrame><ErrorState title="그림 활동을 열 수 없어요" description="취소되었거나 삭제된 활동이에요." /></PageFrame>;
  }

  const question = currentQuestion ?? data.conversation.currentQuestion;
  const displayedLastSavedAt = lastSavedAt ?? data.session.lastSavedAt;

  function discardVoiceRecording() {
    if (voiceRecording) {
      services.voiceRecording.discard(voiceRecording.id);
    }
    if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
    setVoiceRecording(null);
    setVoiceRecordingSeconds(0);
    setVoiceRecordingError(null);
    setVoiceRecordingStatus('IDLE');
    setSpeechStatus(null);
  }

  async function startVoiceRecording() {
    try {
      discardVoiceRecording();
      setSttText(null);
      setAnswerStatus(null);
      setVoiceRecordingError(null);
      setVoiceRecordingStatus('REQUESTING_PERMISSION');

      if (!services.voiceRecording.isSupported()) {
        throw new Error('VOICE_RECORDING_UNSUPPORTED');
      }

      await services.voiceRecording.start();
      setVoiceRecordingStatus('RECORDING');
      setVoiceRecordingSeconds(0);
      voiceTimerRef.current = window.setInterval(() => {
        setVoiceRecordingSeconds((current) => current + 1);
      }, 1000);
    } catch {
      setVoiceRecordingStatus('FAILED');
      setSpeechStatus('FAILED');
      setVoiceRecordingError('마이크를 사용할 수 없어요.');
    }
  }

  async function stopVoiceRecording() {
    try {
      if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
      const recording = await services.voiceRecording.stop();
      setVoiceRecording(recording);
      setVoiceRecordingSeconds(Math.max(1, Math.round(recording.durationMs / 1000)));
      setVoiceRecordingStatus('RECORDED');
      setSpeechStatus('UPLOADED');
    } catch {
      setVoiceRecordingStatus('FAILED');
      setSpeechStatus('FAILED');
      setVoiceRecordingError('녹음을 마치지 못했어요.');
    }
  }

  async function saveVoiceRecording() {
    if (!voiceRecording) return;

    try {
      const response = await services.voiceRecording.save(voiceRecording.id);
      setAnswerStatus(response.answerStatus);
      setSpeechStatus('CONFIRMED');
      setVoiceRecordingStatus('SAVED');
      setSttText(null);
    } catch {
      setVoiceRecordingStatus('FAILED');
      setSpeechStatus('FAILED');
      setVoiceRecordingError('음성을 남기지 못했어요.');
    }
  }

  function retryVoiceRecording() {
    discardVoiceRecording();
    void startVoiceRecording();
  }

  function returnToDrawing() {
    dismissQuestion();
  }

  async function finishDrawing() {
    if (currentDrawingDraftRef.current) {
      await saveDraft.mutateAsync();
    }
    navigate(`/sessions/${sessionId}/finish`);
  }

  return (
    <PageFrame>
      <section className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <h1 className="text-2xl font-black">{data.session.drawingType.name}</h1>
          <p className="text-sm font-semibold text-orange-700">{drawingSessionStageLabel(stage)}</p>
        </div>
        <SaveStatus status={saveStatus} lastSavedAt={displayedLastSavedAt} />
      </section>

      <div className="rounded-[28px] bg-[#fff2ce] p-3 md:p-4">
        <div className="space-y-3">
          <DrawingToolbar
            activeColor={activeColor}
            activeTool={activeTool}
            brushSize={brushSize}
            onBrushSizeChange={setBrushSize}
            onClear={() => {
              setClearSignal((current) => current + 1);
              setSaveStatus('IDLE');
              scheduleAutoSave();
            }}
            onColorChange={setActiveColor}
            onToolChange={setActiveTool}
            onUndo={() => {
              setUndoSignal((current) => current + 1);
              setSaveStatus('IDLE');
              scheduleAutoSave();
            }}
          />
          <Canvas
            activeTool={activeTool}
            brushSize={brushSize}
            clearSignal={clearSignal}
            color={activeColor}
            key={sessionId}
            isDodamWatching={isDodamWatching}
            initialSnapshot={draftQuery.data?.snapshotDataUrl ?? draftQuery.data?.snapshotUrl ?? null}
            initialStrokes={draftQuery.data?.strokes ?? []}
            onDrawingChange={(payload) => {
              currentDrawingDraftRef.current = {
                strokes: payload.strokes,
                snapshotDataUrl: payload.snapshotDataUrl,
              };
            }}
            onAnswerClick={() => setAnswerSheetOpen(true)}
            onQuestionDismiss={dismissQuestion}
            pressureSupported={data.canvas.pressureSupported}
            questionText={stage === 'CONVERSATION' ? question?.contentText ?? null : null}
            undoSignal={undoSignal}
            onStrokeEnd={() => {
              setSaveStatus('IDLE');
              scheduleAutoSave();
              lastInputAtRef.current = Date.now();
              resetIdleTimer();
              strokeCountSinceQuestionRef.current += 1;
              if (changePauseTimerRef.current) window.clearTimeout(changePauseTimerRef.current);
              changePauseTimerRef.current = window.setTimeout(() => {
                if (strokeCountSinceQuestionRef.current >= MEANINGFUL_STROKE_THRESHOLD) {
                  void askDodamQuestion('DRAWING_CHANGE');
                }
              }, DRAWING_CHANGE_PAUSE_TRIGGER_MS);
            }}
          />
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button className="rounded-xl bg-white px-4 py-3 text-sm font-black text-orange-700 shadow-sm" type="button" onClick={() => void askDodamQuestion('MANUAL')}>
              도담이랑 이야기하기
            </button>
            <button className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-black text-white" type="button" onClick={() => void finishDrawing()}>
              그림 다 그렸어요
            </button>
          </div>
        </div>
      </div>

      {answerSheetOpen && question ? (
        <FloatingAnswerSheet
          answerStatus={answerStatus}
          question={question}
          speechStatus={speechStatus}
          sttText={sttText}
          onContinueDrawing={returnToDrawing}
          onConfirm={() => setAnswerStatus('CONFIRMED')}
          onOption={(option: AnswerOption) => {
            discardVoiceRecording();
            setSttText(option.label);
            setAnswerStatus('CONFIRMED');
            setSpeechStatus(null);
          }}
          voiceRecordingError={voiceRecordingError}
          voiceRecordingSeconds={voiceRecordingSeconds}
          voiceRecordingStatus={voiceRecordingStatus}
          voiceRecordingUrl={voiceRecording?.objectUrl ?? null}
          onRetryVoice={retryVoiceRecording}
          onSaveVoice={() => void saveVoiceRecording()}
          onStartRecording={() => void startVoiceRecording()}
          onStopRecording={() => void stopVoiceRecording()}
          onRetry={() => {
            setSttText(null);
            setSpeechStatus('DISCARDED');
            setAnswerStatus('DISCARDED');
          }}
        />
      ) : null}
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-7xl px-3 py-3 md:px-4">{children}</main>;
}
