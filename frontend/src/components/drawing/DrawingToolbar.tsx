type DrawingToolbarProps = {
  activeTool: 'pen' | 'eraser';
  activeColor: string;
  brushSize: number;
  onToolChange: (tool: 'pen' | 'eraser') => void;
  onColorChange: (color: string) => void;
  onBrushSizeChange: (brushSize: number) => void;
  onUndo: () => void;
  onClear: () => void;
};

const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#111827'];

export function DrawingToolbar({
  activeTool,
  activeColor,
  brushSize,
  onToolChange,
  onColorChange,
  onBrushSizeChange,
  onUndo,
  onClear,
}: DrawingToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#f1d3a2] bg-white p-2 shadow-sm">
      <button
        className={`rounded-xl px-4 py-3 text-sm font-bold ${
          activeTool === 'pen' ? 'bg-[#ff7f32] text-white' : 'bg-[#f6f6f1] text-slate-700'
        }`}
        type="button"
        onClick={() => onToolChange('pen')}
      >
        펜
      </button>
      <button
        className={`rounded-xl px-4 py-3 text-sm font-bold ${
          activeTool === 'eraser' ? 'bg-[#ff7f32] text-white' : 'bg-[#f6f6f1] text-slate-700'
        }`}
        type="button"
        onClick={() => onToolChange('eraser')}
      >
        지우개
      </button>
      <div className="mx-1 h-6 w-px bg-slate-200" />
      {colors.map((color) => (
        <button
          aria-label={`${color} 색상`}
          className={`h-8 w-8 rounded-full border-2 border-white shadow ${
            activeColor === color ? 'ring-4 ring-orange-200' : 'ring-1 ring-slate-200'
          }`}
          key={color}
          style={{ backgroundColor: color }}
          type="button"
          onClick={() => onColorChange(color)}
        />
      ))}
      <label className="ml-auto flex items-center gap-2 rounded-xl bg-[#f6f6f1] px-3 py-2 text-xs font-bold text-slate-600">
        굵기
        <input
          className="w-24 accent-[#ff7f32]"
          max={28}
          min={3}
          type="range"
          value={brushSize}
          onChange={(event) => onBrushSizeChange(Number(event.target.value))}
        />
      </label>
      <button className="rounded-xl bg-[#f6f6f1] px-4 py-3 text-sm font-bold text-slate-700" type="button" onClick={onUndo}>
        실행취소
      </button>
      <button className="rounded-xl bg-[#f6f6f1] px-4 py-3 text-sm font-bold text-slate-700" type="button" onClick={onClear}>
        모두 지우기
      </button>
    </div>
  );
}
