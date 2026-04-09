import { useState } from 'react';
import type { WeightEntry } from '../../../types/workout';
import { loadBodyWeight, saveBodyWeight } from '../../../utils/storage';
import { todayISO, addDays, displayDate } from '../../../utils/calculations';
import WeightChart from './WeightChart';

const BodyWeightDay = () => {
  const [entries, setEntries] = useState<WeightEntry[]>(() => loadBodyWeight());
  const [date, setDate] = useState(todayISO());
  const [unit, setUnit] = useState<'kg' | 'lbs'>(() => {
    const saved = localStorage.getItem('workout_weight_unit');
    return (saved as 'kg' | 'lbs') ?? 'kg';
  });
  const [inputVal, setInputVal] = useState('');

  const existingEntry = entries.find(e => e.date === date);
  const isToday = date === todayISO();

  const handleSave = () => {
    const w = parseFloat(inputVal);
    if (isNaN(w) || w <= 0) return;

    const entry: WeightEntry = { date, weight: w, unit };
    const updated = [...entries.filter(e => e.date !== date), entry]
      .sort((a, b) => a.date.localeCompare(b.date));
    setEntries(updated);
    saveBodyWeight(updated);
    setInputVal('');
  };

  const handleDelete = () => {
    const updated = entries.filter(e => e.date !== date);
    setEntries(updated);
    saveBodyWeight(updated);
  };

  const toggleUnit = () => {
    const newUnit = unit === 'kg' ? 'lbs' : 'kg';
    setUnit(newUnit);
    localStorage.setItem('workout_weight_unit', newUnit);
  };

  return (
    <div>
      {/* Date navigation */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        gap: 8,
      }}>
        <button onClick={() => setDate(addDays(date, -1))} style={navBtnStyle}>←</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: isToday ? '#27eab6' : '#e0e0e0' }}>
            {displayDate(date)}
          </div>
          {isToday && <div style={{ fontSize: 10, color: '#27eab6' }}>今天</div>}
        </div>
        <button
          onClick={() => setDate(addDays(date, 1))}
          disabled={date >= todayISO()}
          style={{ ...navBtnStyle, opacity: date >= todayISO() ? 0.3 : 1 }}
        >→</button>
      </div>

      {/* Weight entry card */}
      <div style={{
        background: '#141414',
        border: '1px solid #222',
        borderRadius: 12,
        padding: '20px',
        marginBottom: 20,
        textAlign: 'center',
      }}>
        {existingEntry ? (
          <div>
            <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>当日体重</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: '#27eab6', lineHeight: 1.1 }}>
              {existingEntry.weight}
              <span style={{ fontSize: 16, color: '#555', marginLeft: 4 }}>{existingEntry.unit}</span>
            </div>
            <button
              onClick={handleDelete}
              style={{
                marginTop: 12,
                background: 'transparent',
                border: '1px solid #2a2a2a',
                borderRadius: 6,
                color: '#666',
                fontSize: 12,
                padding: '4px 12px',
                cursor: 'pointer',
              }}
            >
              删除记录
            </button>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 12, color: '#666', marginBottom: 12 }}>
              {isToday ? '记录今日体重' : `记录 ${displayDate(date)} 体重`}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <input
                type="number"
                min={0}
                step={0.1}
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSave()}
                placeholder="0.0"
                style={{
                  width: 100,
                  background: '#0f0f0f',
                  border: '1px solid #333',
                  borderRadius: 8,
                  color: '#e0e0e0',
                  fontSize: 24,
                  fontWeight: 600,
                  padding: '8px 12px',
                  textAlign: 'center',
                }}
              />
              <button
                onClick={toggleUnit}
                style={{
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: 6,
                  color: '#aaa',
                  fontSize: 13,
                  padding: '8px 10px',
                  cursor: 'pointer',
                }}
              >
                {unit}
              </button>
            </div>
            <button
              onClick={handleSave}
              disabled={!inputVal}
              style={{
                marginTop: 12,
                padding: '8px 28px',
                background: inputVal ? '#27eab6' : '#1a1a1a',
                border: 'none',
                borderRadius: 8,
                color: inputVal ? '#000' : '#444',
                fontSize: 14,
                fontWeight: 600,
                cursor: inputVal ? 'pointer' : 'default',
                transition: 'background 0.15s',
              }}
            >
              保存
            </button>
          </div>
        )}
      </div>

      {/* Trend chart */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 12, color: '#666', marginBottom: 10, fontWeight: 600 }}>
          体重趋势
          <span style={{ color: '#444', fontWeight: 400, marginLeft: 6 }}>({entries.length} 条记录)</span>
        </div>
        <WeightChart entries={entries} />
      </div>
    </div>
  );
};

const navBtnStyle: React.CSSProperties = {
  background: '#1a1a1a',
  border: '1px solid #2a2a2a',
  borderRadius: 8,
  color: '#aaa',
  fontSize: 16,
  padding: '6px 14px',
  cursor: 'pointer',
};

export default BodyWeightDay;
