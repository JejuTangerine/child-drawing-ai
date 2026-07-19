import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { CanvasSize, DrawingStroke } from '../../contracts/domain';

type CanvasProps = {
  activeTool: 'pen' | 'eraser';
  color: string;
  brushSize: number;
  pressureSupported: boolean;
  undoSignal: number;
  clearSignal: number;
  isDodamWatching?: boolean;
  initialStrokes?: DrawingStroke[];
  initialSnapshot?: string | null;
  questionText?: string | null;
  onDrawingChange?: (payload: {
    strokes: DrawingStroke[];
    snapshotDataUrl: string;
    canvasSize: CanvasSize;
  }) => void;
  onAnswerClick?: () => void;
  onQuestionDismiss?: () => void;
  onStrokeEnd?: () => void;
};

type Point = {
  x: number;
  y: number;
  pressure: number;
};

export function Canvas({
  activeTool,
  color,
  brushSize,
  pressureSupported,
  undoSignal,
  clearSignal,
  isDodamWatching = false,
  initialStrokes = [],
  initialSnapshot = null,
  questionText = null,
  onDrawingChange,
  onAnswerClick,
  onQuestionDismiss,
  onStrokeEnd,
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);
  const historyRef = useRef<ImageData[]>([]);
  const strokesRef = useRef<DrawingStroke[]>([]);
  const currentStrokeRef = useRef<DrawingStroke | null>(null);
  const restoredRef = useRef(false);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? 900;
    const height = parent?.clientHeight ?? 460;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(ratio, ratio);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.fillStyle = '#fffdf7';
    context.fillRect(0, 0, width, height);
    historyRef.current = [context.getImageData(0, 0, canvas.width, canvas.height)];
  }, []);

  useEffect(() => {
    if (restoredRef.current) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || (!initialSnapshot && initialStrokes.length === 0)) return;
    const canvasElement = canvas;
    const canvasContext = context;

    function finishRestore() {
      initialStrokes.forEach((stroke) => drawStroke(stroke));
      strokesRef.current = [...initialStrokes];
      historyRef.current = [canvasContext.getImageData(0, 0, canvasElement.width, canvasElement.height)];
      setEmpty(initialStrokes.length === 0 && !initialSnapshot);
      restoredRef.current = true;
    }

    if (initialSnapshot) {
      const image = new Image();
      image.onload = () => {
        canvasContext.drawImage(image, 0, 0, canvasElement.clientWidth, canvasElement.clientHeight);
        finishRestore();
      };
      image.src = initialSnapshot;
      return;
    }

    finishRestore();
  }, [initialSnapshot, initialStrokes]);

  useEffect(() => {
    if (undoSignal === 0) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || historyRef.current.length <= 1) return;
    historyRef.current.pop();
    const previous = historyRef.current[historyRef.current.length - 1];
    context.putImageData(previous, 0, 0);
    setEmpty(historyRef.current.length <= 1);
  }, [undoSignal]);

  useEffect(() => {
    if (clearSignal === 0) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#fffdf7';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.restore();
    historyRef.current = [context.getImageData(0, 0, canvas.width, canvas.height)];
    strokesRef.current = [];
    onDrawingChange?.({
      strokes: [],
      snapshotDataUrl: getSnapshotDataUrl(),
      canvasSize: getCanvasSize(),
    });
    setEmpty(true);
  }, [clearSignal, onDrawingChange]);

  function getPoint(event: PointerEvent<HTMLCanvasElement>): Point {
    const canvas = canvasRef.current;
    const rect = canvas?.getBoundingClientRect();
    return {
      x: event.clientX - (rect?.left ?? 0),
      y: event.clientY - (rect?.top ?? 0),
      pressure: event.pressure && event.pressure > 0 ? event.pressure : 0.5,
    };
  }

  function saveHistory() {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    historyRef.current = [
      ...historyRef.current.slice(-19),
      context.getImageData(0, 0, canvas.width, canvas.height),
    ];
  }

  function drawLine(from: Point, to: Point) {
    const context = canvasRef.current?.getContext('2d');
    if (!context) return;

    context.save();
    context.globalCompositeOperation = activeTool === 'eraser' ? 'destination-out' : 'source-over';
    context.strokeStyle = color;
    context.lineWidth = activeTool === 'eraser' ? brushSize * 1.8 : brushSize * Math.max(to.pressure, 0.35);
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    context.restore();
  }

  function drawStroke(stroke: DrawingStroke) {
    const context = canvasRef.current?.getContext('2d');
    if (!context) return;
    if (stroke.points.length < 2) return;
    for (let index = 1; index < stroke.points.length; index += 1) {
      const from = stroke.points[index - 1];
      const to = stroke.points[index];
      context.save();
      context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
      context.strokeStyle = stroke.color;
      context.lineWidth =
        stroke.tool === 'eraser'
          ? stroke.brushSize * 1.8
          : stroke.brushSize * Math.max(to.pressure ?? 0.5, 0.35);
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
      context.restore();
    }
  }

  function getSnapshotDataUrl() {
    return canvasRef.current?.toDataURL('image/png') ?? '';
  }

  function getCanvasSize(): CanvasSize {
    const canvas = canvasRef.current;
    return {
      width: canvas?.clientWidth ?? 0,
      height: canvas?.clientHeight ?? 0,
    };
  }

  function handlePointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (questionText) {
      onQuestionDismiss?.();
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = getPoint(event);
    currentStrokeRef.current = {
      strokeId: `stroke-${Date.now()}`,
      tool: activeTool,
      color,
      brushSize,
      points: [
        {
          pointerType: event.pointerType === 'pen' || event.pointerType === 'touch' ? event.pointerType : 'mouse',
          x: lastPointRef.current.x,
          y: lastPointRef.current.y,
          timestamp: Date.now(),
          pressure: pressureSupported ? lastPointRef.current.pressure : null,
        },
      ],
    };
    saveHistory();
  }

  function handlePointerMove(event: PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const nextPoint = getPoint(event);
    drawLine(lastPointRef.current, nextPoint);
    currentStrokeRef.current?.points.push({
      pointerType: event.pointerType === 'pen' || event.pointerType === 'touch' ? event.pointerType : 'mouse',
      x: nextPoint.x,
      y: nextPoint.y,
      timestamp: Date.now(),
      pressure: pressureSupported ? nextPoint.pressure : null,
    });
    lastPointRef.current = nextPoint;
    setEmpty(false);
  }

  function handlePointerUp(event: PointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (currentStrokeRef.current && currentStrokeRef.current.points.length > 1) {
      strokesRef.current = [...strokesRef.current, currentStrokeRef.current];
      onDrawingChange?.({
        strokes: strokesRef.current,
        snapshotDataUrl: getSnapshotDataUrl(),
        canvasSize: getCanvasSize(),
      });
    }
    currentStrokeRef.current = null;
    onStrokeEnd?.();
  }

  return (
    <div className="relative min-h-[58vh] overflow-hidden rounded-2xl border-4 border-white bg-[#fffdf7] shadow-sm ring-1 ring-[#f2d8ac]">
      <div className="absolute left-6 top-6 text-xs font-semibold text-slate-400">
        {activeTool === 'pen' ? '펜으로 그리는 중' : '지우개 사용 중'}
      </div>
      <div className="absolute right-6 top-6 rounded-full bg-[#ffd36b] px-3 py-2 text-xs font-bold text-amber-900">
        {pressureSupported ? 'S Pen 필압 지원' : '필압 미지원'}
      </div>
      {empty ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center text-sm font-bold text-slate-300">
          여기에 그림을 그려보세요
        </div>
      ) : null}
      {isDodamWatching ? (
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-sm font-black text-orange-700 shadow-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff2ce]">도담</span>
          도담이가 그림을 보고 있어요...
        </div>
      ) : null}
      {questionText ? (
        <div className="absolute bottom-6 right-6 z-10 max-w-[300px] animate-[fadeIn_180ms_ease-out]">
          <div className="mb-2 ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-black text-orange-700 shadow-sm">
            도담
          </div>
          <div className="rounded-[20px] border-2 border-[#ffd9b8] bg-white px-4 py-3 text-sm font-black leading-6 text-slate-900 shadow-sm">
            {questionText}
            <p className="mt-2 text-xs font-bold text-slate-500">그냥 계속 그려도 괜찮아</p>
            <button
              className="mt-3 w-full rounded-xl bg-[#31925a] px-3 py-2 text-sm font-black text-white"
              type="button"
              onClick={onAnswerClick}
            >
              대답하기
            </button>
          </div>
        </div>
      ) : null}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 touch-none"
        aria-label="그림 그리기 캔버스"
        onPointerCancel={handlePointerUp}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />
    </div>
  );
}
