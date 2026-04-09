import { useState, useEffect } from 'react';
import type { Meal, DailyNutrition } from '../../../types/workout';
import { loadNutrition, saveNutritionDay, loadPlan } from '../../../utils/storage';
import { todayISO, addDays, displayDate, generateId } from '../../../utils/calculations';
import MealCard from './MealCard';
import DailyTotals from './DailyTotals';

const DEFAULT_MEAL_NAMES = ['早饭', '午饭', '晚饭', '加餐'];

const NutritionDay = () => {
  const [date, setDate] = useState(todayISO());
  const [allNutrition, setAllNutrition] = useState<Record<string, DailyNutrition>>(() => loadNutrition());
  const plan = loadPlan();
  const targets = plan.nutritionTargets;

  const dayData: DailyNutrition = allNutrition[date] ?? { date, meals: [] };

  useEffect(() => {
    if (allNutrition[date]) {
      saveNutritionDay(allNutrition[date]);
    }
  }, [allNutrition, date]);

  const updateDay = (updated: DailyNutrition) => {
    setAllNutrition(prev => ({ ...prev, [date]: updated }));
    saveNutritionDay(updated);
  };

  const addMeal = () => {
    const existing = dayData.meals.length;
    const name = DEFAULT_MEAL_NAMES[existing] ?? `加餐${existing - 2}`;
    const newMeal: Meal = {
      id: generateId(),
      name,
      protein: 0,
      carbs: 0,
      fat: 0,
    };
    updateDay({ ...dayData, meals: [...dayData.meals, newMeal] });
  };

  const updateMeal = (updated: Meal) => {
    updateDay({
      ...dayData,
      meals: dayData.meals.map(m => m.id === updated.id ? updated : m),
    });
  };

  const deleteMeal = (id: string) => {
    updateDay({ ...dayData, meals: dayData.meals.filter(m => m.id !== id) });
  };

  const isToday = date === todayISO();

  return (
    <div>
      {/* Date navigation */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 8,
      }}>
        <button
          onClick={() => setDate(addDays(date, -1))}
          style={navBtnStyle}
        >←</button>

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

      {/* Nutrition targets banner */}
      {targets && (
        <div style={{
          background: '#141414',
          border: '1px solid #1e1e1e',
          borderRadius: 8,
          padding: '8px 12px',
          marginBottom: 12,
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: 11, color: '#555' }}>📌 本周目标</span>
          {[
            { label: '蛋白质', val: targets.protein, unit: 'g', color: '#5bb8f5' },
            { label: '碳水', val: targets.carbs, unit: 'g', color: '#f5c842' },
            { label: '脂肪', val: targets.fat, unit: 'g', color: '#f59142' },
            {
              label: '热量',
              val: targets.calories ?? (targets.protein * 4 + targets.carbs * 4 + targets.fat * 9),
              unit: 'kcal',
              color: '#27eab6',
            },
          ].map(({ label, val, unit, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
              <span style={{ fontSize: 10, color: '#666' }}>{label} </span>
              <span style={{ fontSize: 13, fontWeight: 600, color }}>{val}<span style={{ fontSize: 10, color: '#555' }}>{unit}</span></span>
            </div>
          ))}
        </div>
      )}

      {/* Meal cards */}
      {dayData.meals.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#444', fontSize: 13, padding: '40px 0' }}>
          暂无记录，点击下方添加餐食
        </div>
      ) : (
        dayData.meals.map(meal => (
          <MealCard
            key={meal.id}
            meal={meal}
            onChange={updateMeal}
            onDelete={deleteMeal}
          />
        ))
      )}

      {/* Add meal button */}
      <button
        onClick={addMeal}
        style={{
          width: '100%',
          padding: '10px',
          background: 'transparent',
          border: '1px dashed #2a2a2a',
          borderRadius: 8,
          color: '#555',
          fontSize: 13,
          cursor: 'pointer',
          marginTop: 4,
          transition: 'border-color 0.15s, color 0.15s',
        }}
        onMouseOver={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = '#27eab6';
          (e.currentTarget as HTMLButtonElement).style.color = '#27eab6';
        }}
        onMouseOut={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = '#2a2a2a';
          (e.currentTarget as HTMLButtonElement).style.color = '#555';
        }}
      >
        + 添加餐食
      </button>

      {/* Daily totals */}
      {dayData.meals.length > 0 && (
        <DailyTotals meals={dayData.meals} targets={targets} />
      )}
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

export default NutritionDay;
