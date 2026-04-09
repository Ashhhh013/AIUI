import type {
  TrainingDay,
  PersonalRecords,
  DayLog,
  MainLiftLog,
  AccessoryLog,
  AnyAccessory,
} from '../../../types/workout';
import { isAccessoryGroup } from '../../../types/workout';
import { MainLiftRow } from './ExerciseRow';
import { AccessoryRow } from './ExerciseRow';
import AccessoryDropdown from './AccessoryDropdown';

interface DayCardProps {
  day: TrainingDay;
  prs: PersonalRecords;
  log: DayLog;
  isToday?: boolean;
  onLogChange: (log: DayLog) => void;
}

const DayCard = ({ day, prs, log, isToday, onLogChange }: DayCardProps) => {
  const updateMainLog = (updated: MainLiftLog) => {
    const existing = log.mainLiftLogs.filter(l => l.exerciseId !== updated.exerciseId);
    onLogChange({ ...log, mainLiftLogs: [...existing, updated] });
  };

  const updateAccessoryLog = (updated: AccessoryLog) => {
    const existing = log.accessoryLogs.filter(l => l.exerciseId !== updated.exerciseId);
    onLogChange({ ...log, accessoryLogs: [...existing, updated] });
  };

  const updateSelection = (groupId: string, optionId: string) => {
    onLogChange({
      ...log,
      accessorySelections: { ...log.accessorySelections, [groupId]: optionId },
    });
  };

  const getMainLog = (id: string): MainLiftLog =>
    log.mainLiftLogs.find(l => l.exerciseId === id) ?? { exerciseId: id };

  const getAccessoryLog = (id: string): AccessoryLog =>
    log.accessoryLogs.find(l => l.exerciseId === id) ?? { exerciseId: id };

  const getSelectedOptionId = (group: { id: string; selectedOptionId: string }): string =>
    log.accessorySelections[group.id] ?? group.selectedOptionId;

  if (day.isRestDay) {
    return (
      <div style={{
        minWidth: 200,
        maxWidth: 240,
        background: '#0c0c0c',
        border: '1px solid #1a1a1a',
        borderRadius: 12,
        padding: '16px 14px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 140,
        opacity: 0.5,
      }}>
        <div style={{ fontSize: 28, marginBottom: 6 }}>😴</div>
        <div style={{ fontSize: 13, color: '#666' }}>{day.label}</div>
      </div>
    );
  }

  return (
    <div style={{
      minWidth: 280,
      maxWidth: 340,
      background: '#111',
      border: isToday ? '1px solid rgba(39,234,182,0.4)' : '1px solid #1e1e1e',
      borderRadius: 12,
      padding: '14px',
      flexShrink: 0,
    }}>
      {/* Day header */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: isToday ? '#27eab6' : '#ccc' }}>
            {day.label}
          </span>
          {isToday && (
            <span style={{
              fontSize: 10,
              background: 'rgba(39,234,182,0.15)',
              color: '#27eab6',
              border: '1px solid rgba(39,234,182,0.3)',
              borderRadius: 8,
              padding: '1px 6px',
            }}>今天</span>
          )}
        </div>
      </div>

      {/* Main lifts */}
      {day.mainLifts.length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>
            主项
          </div>
          {day.mainLifts.map(lift => (
            <MainLiftRow
              key={lift.id}
              config={lift}
              prs={prs}
              log={getMainLog(lift.id)}
              onLogChange={updateMainLog}
            />
          ))}
        </div>
      )}

      {/* Accessories */}
      {day.accessories.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>
            辅项
          </div>
          {day.accessories.map((acc: AnyAccessory) => {
            if (isAccessoryGroup(acc)) {
              const selectedId = getSelectedOptionId(acc);
              const groupWithSelection = { ...acc, selectedOptionId: selectedId };
              const selectedExercise = acc.options.find(o => o.id === selectedId);
              return (
                <AccessoryDropdown
                  key={acc.id}
                  group={groupWithSelection}
                  log={selectedExercise ? getAccessoryLog(selectedExercise.id) : { exerciseId: '' }}
                  onSelectionChange={updateSelection}
                  onLogChange={updateAccessoryLog}
                />
              );
            } else {
              return (
                <AccessoryRow
                  key={acc.id}
                  exercise={acc}
                  log={getAccessoryLog(acc.id)}
                  onLogChange={updateAccessoryLog}
                />
              );
            }
          })}
        </div>
      )}
    </div>
  );
};

export default DayCard;
