import type { SaveStatus as SaveStatusValue } from '../../contracts/domain';
import { saveStatusLabel } from '../../utils/displayLabels';
import { StatusBadge } from '../common/StatusBadge';

type SaveStatusProps = {
  status: SaveStatusValue;
  lastSavedAt: string | null;
};

export function SaveStatus({ status, lastSavedAt }: SaveStatusProps) {
  const tone = status === 'FAILED' ? 'red' : status === 'SAVING' ? 'yellow' : 'green';
  const label = saveStatusLabel(status);

  return (
    <div className="flex items-center gap-2 text-xs text-slate-500">
      <StatusBadge label={label} tone={tone} />
      <span>{lastSavedAt ? `마지막 저장 ${new Date(lastSavedAt).toLocaleTimeString()}` : '아직 저장 전'}</span>
    </div>
  );
}
