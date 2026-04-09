import type { Meal } from '../../../types/workout';
import type { NutritionTargets } from '../../../types/workout';
import { sumMacros, calcCalories } from '../../../utils/calculations';

interface DailyTotalsProps {
  meals: Meal[];
  targets?: NutritionTargets;
}

interface NutrientBarProps {
  label: string;
  actual: number;
  target?: number;
  color: string;
  unit?: string;
}

const NutrientBar = ({ label, actual, target, color, unit = 'g' }: NutrientBarProps) => {
  const pct = target ? Math.min((actual / target) * 100, 100) : 0;
  const overTarget = target ? actual > target : false;

  return (
    <div style={{ flex: 1, minWidth: 60 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: '#777' }}>{label}</span>
        <span style={{ fontSize: 11, color: overTarget ? '#f07070' : color, fontWeight: 600 }}>
          {actual}{unit}
          {target ? <span style={{ color: '#444', fontWeight: 400 }}>/{target}</span> : null}
        </span>
      </div>
      {target ? (
        <div style={{ height: 4, background: '#1a1a1a', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${pct}%`,
            background: overTarget ? '#c04444' : color,
            borderRadius: 2,
            transition: 'width 0.3s ease',
          }} />
        </div>
      ) : (
        <div style={{ height: 4, background: '#1a1a1a', borderRadius: 2 }} />
      )}
    </div>
  );
};

const DailyTotals = ({ meals, targets }: DailyTotalsProps) => {
  const totals = sumMacros(meals);
  const calories = calcCalories(totals);
  const targetCalories = targets?.calories ?? (targets
    ? targets.protein * 4 + targets.carbs * 4 + targets.fat * 9
    : undefined);

  return (
    <div style={{
      background: '#141414',
      border: '1px solid #222',
      borderRadius: 10,
      padding: '14px 16px',
      marginTop: 12,
    }}>
      <div style={{ fontSize: 12, color: '#666', marginBottom: 10, fontWeight: 600 }}>
        全天合计
        {targets && <span style={{ color: '#444', fontWeight: 400, marginLeft: 4 }}>/ 目标</span>}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <NutrientBar label="蛋白质" actual={Math.round(totals.protein)} target={targets?.protein} color="#5bb8f5" />
        <NutrientBar label="碳水" actual={Math.round(totals.carbs)} target={targets?.carbs} color="#f5c842" />
        <NutrientBar label="脂肪" actual={Math.round(totals.fat)} target={targets?.fat} color="#f59142" />
        <NutrientBar label="热量" actual={Math.round(calories)} target={targetCalories} color="#27eab6" unit="kcal" />
      </div>
    </div>
  );
};

export default DailyTotals;
