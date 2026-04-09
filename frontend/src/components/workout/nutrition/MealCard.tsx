import { useState } from 'react';
import type { Meal } from '../../../types/workout';
import { calcCalories } from '../../../utils/calculations';
import MacroInput from './MacroInput';

interface MealCardProps {
  meal: Meal;
  onChange: (updated: Meal) => void;
  onDelete: (id: string) => void;
}

const MealCard = ({ meal, onChange, onDelete }: MealCardProps) => {
  const [expanded, setExpanded] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const calories = calcCalories(meal);

  const updateMacro = (field: 'protein' | 'carbs' | 'fat', value: number) => {
    onChange({ ...meal, [field]: value });
  };

  const updateName = (name: string) => {
    onChange({ ...meal, name });
  };

  return (
    <div style={{
      background: '#111',
      border: '1px solid #1e1e1e',
      borderRadius: 10,
      marginBottom: 10,
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '10px 14px',
        gap: 8,
      }}>
        <input
          type="text"
          value={meal.name}
          onChange={e => updateName(e.target.value)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            color: '#e0e0e0',
            fontSize: 14,
            fontWeight: 600,
            outline: 'none',
            minWidth: 0,
          }}
          placeholder="餐食名称"
        />

        <span style={{ fontSize: 13, color: '#27eab6', fontWeight: 600, whiteSpace: 'nowrap' }}>
          {Math.round(calories)} kcal
        </span>

        <button
          onClick={() => setExpanded(!expanded)}
          style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', padding: '0 4px', fontSize: 12 }}
        >
          {expanded ? '▲' : '▼'}
        </button>

        {/* Delete */}
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer', padding: '0 4px', fontSize: 14 }}
            title="删除"
          >
            ✕
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: '#888' }}>确认删除?</span>
            <button
              onClick={() => onDelete(meal.id)}
              style={{ background: '#3a1a1a', border: '1px solid #5a2a2a', color: '#f07070', borderRadius: 4, padding: '2px 8px', cursor: 'pointer', fontSize: 11 }}
            >是</button>
            <button
              onClick={() => setConfirmDelete(false)}
              style={{ background: '#1a1a1a', border: '1px solid #333', color: '#888', borderRadius: 4, padding: '2px 8px', cursor: 'pointer', fontSize: 11 }}
            >否</button>
          </div>
        )}
      </div>

      {/* Expanded macros */}
      {expanded && (
        <div style={{
          padding: '10px 14px 14px',
          borderTop: '1px solid #1a1a1a',
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}>
          <MacroInput label="蛋白质" value={meal.protein} color="#5bb8f5" onChange={v => updateMacro('protein', v)} />
          <MacroInput label="碳水" value={meal.carbs} color="#f5c842" onChange={v => updateMacro('carbs', v)} />
          <MacroInput label="脂肪" value={meal.fat} color="#f59142" onChange={v => updateMacro('fat', v)} />

          {/* Calorie breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, marginLeft: 'auto' }}>
            <span style={{ fontSize: 11, color: '#666' }}>本餐热量</span>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#27eab6' }}>{Math.round(calories)}</span>
            <span style={{ fontSize: 10, color: '#555' }}>kcal</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealCard;
