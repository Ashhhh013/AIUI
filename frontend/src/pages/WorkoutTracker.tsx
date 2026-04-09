import { useState } from 'react';
import WeeklyPlan from '../components/workout/plan/WeeklyPlan';
import NutritionDay from '../components/workout/nutrition/NutritionDay';
import BodyWeightDay from '../components/workout/bodyweight/BodyWeightDay';

type WorkoutTab = 'plan' | 'nutrition' | 'weight';

const TAB_LABELS: Record<WorkoutTab, string> = {
  plan: '📋 运动计划',
  nutrition: '🥗 饮食记录',
  weight: '⚖️ 体重追踪',
};

const WorkoutTracker = () => {
  const [tab, setTab] = useState<WorkoutTab>('plan');

  return (
    <div style={{ minHeight: 'calc(100vh - 48px)', background: '#0a0a0a', color: '#e0e0e0' }}>
      {/* Sub-tab nav */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid #1e1e1e',
        background: '#111',
        overflowX: 'auto',
      }}>
        {(Object.keys(TAB_LABELS) as WorkoutTab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              minWidth: 100,
              padding: '12px 8px',
              border: 'none',
              borderBottom: tab === t ? '2px solid #27eab6' : '2px solid transparent',
              background: 'transparent',
              color: tab === t ? '#27eab6' : '#888',
              fontSize: 13,
              fontWeight: tab === t ? 600 : 400,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'color 0.15s',
            }}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ padding: '16px' }}>
        {tab === 'plan' && <WeeklyPlan />}
        {tab === 'nutrition' && <NutritionDay />}
        {tab === 'weight' && <BodyWeightDay />}
      </div>
    </div>
  );
};

export default WorkoutTracker;
