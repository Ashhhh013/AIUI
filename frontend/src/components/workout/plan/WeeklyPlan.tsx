import { useState, useEffect } from 'react';
import type { WeeklyPlan as WeeklyPlanType, PersonalRecords, DayLog } from '../../../types/workout';
import { loadPlan, savePlan, loadPRs, savePRs, loadDayLogs, saveDayLog } from '../../../utils/storage';
import { todayISO } from '../../../utils/calculations';
import PREditor from './PREditor';
import DayCard from './DayCard';

// Determine which day index (0=Mon…6=Sun) corresponds to today
function todayDayIndex(): number {
  const jsDay = new Date().getDay(); // 0=Sun … 6=Sat
  return jsDay === 0 ? 6 : jsDay - 1; // convert to Mon=0 … Sun=6
}

const WeeklyPlan = () => {
  const [plan] = useState<WeeklyPlanType>(() => loadPlan());
  const [prs, setPRs] = useState<PersonalRecords>(() => loadPRs());
  const [dayLogs, setDayLogs] = useState<Record<string, DayLog>>(() => loadDayLogs());
  const today = todayISO();
  const todayIdx = todayDayIndex();

  // Persist plan changes
  useEffect(() => { savePlan(plan); }, [plan]);
  useEffect(() => { savePRs(prs); }, [prs]);

  const getDayLog = (dayId: string): DayLog => {
    const key = `${today}_${dayId}`;
    return dayLogs[key] ?? {
      date: today,
      dayId,
      mainLiftLogs: [],
      accessoryLogs: [],
      accessorySelections: {},
    };
  };

  const handleLogChange = (dayId: string, log: DayLog) => {
    const key = `${today}_${dayId}`;
    const updated = { ...dayLogs, [key]: log };
    setDayLogs(updated);
    saveDayLog({ ...log, date: today, dayId });
  };

  return (
    <div>
      {/* Cycle name */}
      <div style={{ marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 16, color: '#e0e0e0', fontWeight: 600 }}>
          {plan.name}
        </h2>
        {plan.nutritionTargets && (
          <div style={{
            marginTop: 6,
            padding: '8px 12px',
            background: '#141414',
            border: '1px solid #1e1e1e',
            borderRadius: 8,
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 11, color: '#666', marginRight: 4 }}>📌 本周营养目标</span>
            {[
              { label: '蛋白质', val: plan.nutritionTargets.protein, color: '#5bb8f5' },
              { label: '碳水', val: plan.nutritionTargets.carbs, color: '#f5c842' },
              { label: '脂肪', val: plan.nutritionTargets.fat, color: '#f59142' },
              {
                label: '热量',
                val: plan.nutritionTargets.calories ??
                  (plan.nutritionTargets.protein * 4 + plan.nutritionTargets.carbs * 4 + plan.nutritionTargets.fat * 9),
                color: '#27eab6',
                unit: 'kcal',
              },
            ].map(({ label, val, color, unit = 'g' }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: '#666' }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color }}>{val}<span style={{ fontSize: 10, color: '#555', marginLeft: 1 }}>{unit}</span></span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PR inputs */}
      <PREditor prs={prs} onChange={setPRs} />

      {/* Weekly day cards — horizontal scroll */}
      <div style={{
        display: 'flex',
        gap: 12,
        overflowX: 'auto',
        paddingBottom: 16,
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
      }}>
        {plan.days.map((day, idx) => (
          <div key={day.id} style={{ scrollSnapAlign: 'start', flexShrink: 0 }}>
            <DayCard
              day={day}
              prs={prs}
              log={getDayLog(day.id)}
              isToday={idx === todayIdx}
              onLogChange={(log) => handleLogChange(day.id, log)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyPlan;
