import { useState } from 'react';
import type { MainLiftConfig, AccessoryExercise, MainLiftLog, AccessoryLog, PersonalRecords } from '../../../types/workout';
import { calcWeightFromPR, formatWeight } from '../../../utils/calculations';

// ─── Main lift row ──────────────────────────────────────────────────────────

interface MainLiftRowProps {
  config: MainLiftConfig;
  prs: PersonalRecords;
  log: MainLiftLog;
  onLogChange: (log: MainLiftLog) => void;
}

const inputStyle: React.CSSProperties = {
  width: 56,
  background: '#111',
  border: '1px solid #2a2a2a',
  borderRadius: 5,
  color: '#e0e0e0',
  fontSize: 13,
  padding: '4px 6px',
  textAlign: 'center',
};

const fieldLabel: React.CSSProperties = {
  fontSize: 10,
  color: '#666',
  marginBottom: 2,
  textAlign: 'center',
};

const refBadge: React.CSSProperties = {
  fontSize: 11,
  color: '#27eab6',
  background: 'rgba(39,234,182,0.08)',
  border: '1px solid rgba(39,234,182,0.2)',
  borderRadius: 4,
  padding: '2px 6px',
  whiteSpace: 'nowrap',
};

export const MainLiftRow = ({ config, prs, log, onLogChange }: MainLiftRowProps) => {
  const refWeight = prs[config.lift] > 0
    ? calcWeightFromPR(prs[config.lift], config.percentOf1RM, prs.unit)
    : null;

  const update = (field: keyof MainLiftLog, value: string | number | undefined) => {
    onLogChange({ ...log, exerciseId: config.id, [field]: value });
  };

  return (
    <div style={{
      background: '#161616',
      border: '1px solid #222',
      borderRadius: 8,
      padding: '10px 12px',
      marginBottom: 8,
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#f0f0f0' }}>{config.name}</span>
          <span style={{ fontSize: 12, color: '#666', marginLeft: 8 }}>
            计划 {config.plannedSets}×{config.plannedReps}
          </span>
        </div>
        {refWeight !== null && (
          <span style={refBadge}>
            参考 {(config.percentOf1RM * 100).toFixed(0)}% = {formatWeight(refWeight, prs.unit)}
          </span>
        )}
        {refWeight === null && prs[config.lift] === 0 && (
          <span style={{ fontSize: 11, color: '#555' }}>请先填写PR</span>
        )}
      </div>

      {/* Actual log row */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={fieldLabel}>实际组数</span>
          <input
            type="number"
            min={0}
            placeholder={String(config.plannedSets)}
            value={log.actualSets ?? ''}
            onChange={e => update('actualSets', e.target.value ? parseInt(e.target.value) : undefined)}
            style={inputStyle}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={fieldLabel}>实际次数</span>
          <input
            type="text"
            placeholder={String(config.plannedReps)}
            value={log.actualReps ?? ''}
            onChange={e => update('actualReps', e.target.value || undefined)}
            style={inputStyle}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={fieldLabel}>使用重量</span>
          <input
            type="number"
            min={0}
            step={2.5}
            placeholder="—"
            value={log.actualWeight ?? ''}
            onChange={e => update('actualWeight', e.target.value ? parseFloat(e.target.value) : undefined)}
            style={{ ...inputStyle, width: 68 }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={fieldLabel}>RPE</span>
          <input
            type="number"
            min={1}
            max={10}
            step={0.5}
            placeholder="—"
            value={log.rpe ?? ''}
            onChange={e => update('rpe', e.target.value ? parseFloat(e.target.value) : undefined)}
            style={inputStyle}
          />
        </div>
      </div>
    </div>
  );
};

// ─── Accessory row ──────────────────────────────────────────────────────────

interface AccessoryRowProps {
  exercise: AccessoryExercise;
  log: AccessoryLog;
  onLogChange: (log: AccessoryLog) => void;
}

export const AccessoryRow = ({ exercise, log, onLogChange }: AccessoryRowProps) => {
  const [expanded, setExpanded] = useState(false);

  const update = (field: keyof AccessoryLog, value: string | number | undefined) => {
    onLogChange({ ...log, exerciseId: exercise.id, [field]: value });
  };

  const hasData = log.actualWeight !== undefined || log.rpe !== undefined ||
    log.actualSets !== undefined || log.actualReps !== undefined;

  return (
    <div style={{
      background: '#0f0f0f',
      border: '1px solid #1e1e1e',
      borderRadius: 8,
      marginBottom: 6,
      overflow: 'hidden',
    }}>
      {/* Collapsed header */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '9px 12px',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#d0d0d0' }}>{exercise.name}</span>
          <span style={{ fontSize: 11, color: '#555' }}>
            {exercise.plannedSets}×{exercise.plannedReps}
          </span>
          {hasData && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#27eab6', display: 'inline-block' }} />}
        </div>
        <span style={{ color: '#555', fontSize: 12 }}>{expanded ? '▲' : '▼'}</span>
      </div>

      {/* Expanded log inputs */}
      {expanded && (
        <div style={{ padding: '8px 12px 12px', borderTop: '1px solid #1a1a1a' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={fieldLabel}>实际组数</span>
              <input
                type="number"
                min={0}
                placeholder={String(exercise.plannedSets)}
                value={log.actualSets ?? ''}
                onChange={e => update('actualSets', e.target.value ? parseInt(e.target.value) : undefined)}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={fieldLabel}>实际次数</span>
              <input
                type="text"
                placeholder={String(exercise.plannedReps)}
                value={log.actualReps ?? ''}
                onChange={e => update('actualReps', e.target.value || undefined)}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={fieldLabel}>重量</span>
              <input
                type="number"
                min={0}
                step={2.5}
                placeholder="—"
                value={log.actualWeight ?? ''}
                onChange={e => update('actualWeight', e.target.value ? parseFloat(e.target.value) : undefined)}
                style={{ ...inputStyle, width: 68 }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={fieldLabel}>RPE</span>
              <input
                type="number"
                min={1}
                max={10}
                step={0.5}
                placeholder="—"
                value={log.rpe ?? ''}
                onChange={e => update('rpe', e.target.value ? parseFloat(e.target.value) : undefined)}
                style={inputStyle}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
