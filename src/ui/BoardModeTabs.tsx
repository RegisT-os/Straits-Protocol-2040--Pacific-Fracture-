import { BOARD_MODES, type BoardMode } from './boardModes';
import { Map, Mail, Flag, Anchor, Layers, ScanEye } from 'lucide-react';

const icons = { map: Map, dispatches: Mail, fronts: Flag, military: Anchor, campaigns: Layers, intelligence: ScanEye };

interface Props {
  mode: BoardMode;
  onChange: (mode: BoardMode) => void;
  /** Optional per-tab attention badges (e.g. active campaign count). */
  badges?: Partial<Record<BoardMode, number>>;
}

export function BoardModeTabs({ mode, onChange, badges = {} }: Props) {
  return (
    <nav aria-label="Theatre board" className="board-tabs" data-testid="board-mode-tabs">
      {BOARD_MODES.map((m) => {
        const badge = badges[m.id];
        const Icon = icons[m.id];
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            aria-pressed={mode === m.id}
          >
            <Icon size={14} aria-hidden="true" />{m.label}
            {badge !== undefined && badge > 0 && (
              <span className="ml-1.5 rounded bg-red-950 px-1.5 font-mono text-[9px] text-red-400">
                {badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
