import type { AccessoryGroup, AccessoryExercise, AccessoryLog } from '../../../types/workout';
import { AccessoryRow } from './ExerciseRow';

interface AccessoryDropdownProps {
  group: AccessoryGroup;
  log: AccessoryLog;
  onSelectionChange: (groupId: string, optionId: string) => void;
  onLogChange: (log: AccessoryLog) => void;
}

const AccessoryDropdown = ({ group, log, onSelectionChange, onLogChange }: AccessoryDropdownProps) => {
  const selected: AccessoryExercise | undefined = group.options.find(o => o.id === group.selectedOptionId);

  return (
    <div style={{ marginBottom: 6 }}>
      {/* Dropdown selector */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
        padding: '4px 0',
      }}>
        <span style={{ fontSize: 11, color: '#666', whiteSpace: 'nowrap' }}>{group.label}</span>
        <select
          value={group.selectedOptionId}
          onChange={e => onSelectionChange(group.id, e.target.value)}
          style={{
            flex: 1,
            maxWidth: 220,
            background: '#141414',
            border: '1px solid #2a2a2a',
            borderRadius: 6,
            color: '#ccc',
            fontSize: 13,
            padding: '5px 8px',
          }}
        >
          {group.options.map(opt => (
            <option key={opt.id} value={opt.id}>{opt.name}</option>
          ))}
        </select>
      </div>

      {/* Selected exercise row */}
      {selected && (
        <AccessoryRow
          exercise={selected}
          log={log}
          onLogChange={onLogChange}
        />
      )}
    </div>
  );
};

export default AccessoryDropdown;
