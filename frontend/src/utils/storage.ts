import type {
  WeeklyPlan,
  DayLog,
  DailyNutrition,
  WeightEntry,
  PersonalRecords,
} from '../types/workout';

// ─── localStorage keys ──────────────────────────────────────────────────────

const KEYS = {
  prs: 'workout_prs',
  plan: 'workout_plan',
  dayLogs: 'workout_daylogs',          // Record<ISODateString, DayLog>
  nutrition: 'workout_nutrition',      // Record<ISODateString, DailyNutrition>
  bodyWeight: 'workout_bodyweight',    // WeightEntry[]
} as const;

// ─── Helpers ────────────────────────────────────────────────────────────────

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors silently
  }
}

// ─── Default seed data ──────────────────────────────────────────────────────

export const DEFAULT_PRS: PersonalRecords = {
  squat: 0,
  bench: 0,
  deadlift: 0,
  unit: 'kg',
};

export const DEFAULT_PLAN: WeeklyPlan = {
  id: 'default-week-1',
  name: '第1周 — 积累期',
  nutritionTargets: {
    protein: 180,
    carbs: 300,
    fat: 70,
  },
  days: [
    {
      id: 'day-mon',
      label: '周一 — 深蹲日',
      isRestDay: false,
      mainLifts: [
        {
          id: 'main-squat-mon',
          name: '背蹲',
          lift: 'squat',
          percentOf1RM: 0.75,
          plannedSets: 4,
          plannedReps: 5,
        },
      ],
      accessories: [
        {
          id: 'acc-rdl-mon',
          name: '罗马尼亚硬拉',
          plannedSets: 3,
          plannedReps: '8-10',
        },
        {
          id: 'acc-legpress-mon',
          name: '腿举',
          plannedSets: 3,
          plannedReps: '10-12',
        },
        {
          id: 'acc-curl-group-mon',
          label: '三选一',
          options: [
            { id: 'acc-legcurl-mon', name: '腿弯举', plannedSets: 3, plannedReps: '10-12' },
            { id: 'acc-nordic-mon', name: '北欧腿弯举', plannedSets: 3, plannedReps: '6-8' },
            { id: 'acc-ghr-mon', name: 'GHR', plannedSets: 3, plannedReps: '8-10' },
          ],
          selectedOptionId: 'acc-legcurl-mon',
        },
      ],
    },
    {
      id: 'day-tue',
      label: '周二 — 卧推日',
      isRestDay: false,
      mainLifts: [
        {
          id: 'main-bench-tue',
          name: '卧推',
          lift: 'bench',
          percentOf1RM: 0.75,
          plannedSets: 4,
          plannedReps: 5,
        },
      ],
      accessories: [
        {
          id: 'acc-ohp-tue',
          name: '站姿推举',
          plannedSets: 3,
          plannedReps: '8-10',
        },
        {
          id: 'acc-incline-tue',
          name: '上斜哑铃卧推',
          plannedSets: 3,
          plannedReps: '10-12',
        },
        {
          id: 'acc-tricep-group-tue',
          label: '三选一',
          options: [
            { id: 'acc-pushdown-tue', name: '绳索下压', plannedSets: 3, plannedReps: '12-15' },
            { id: 'acc-skullcrusher-tue', name: '法式推举', plannedSets: 3, plannedReps: '10-12' },
            { id: 'acc-dips-tue', name: '双杠臂屈伸', plannedSets: 3, plannedReps: '8-12' },
          ],
          selectedOptionId: 'acc-pushdown-tue',
        },
      ],
    },
    {
      id: 'day-wed',
      label: '周三 — 休息',
      isRestDay: true,
      mainLifts: [],
      accessories: [],
    },
    {
      id: 'day-thu',
      label: '周四 — 硬拉日',
      isRestDay: false,
      mainLifts: [
        {
          id: 'main-deadlift-thu',
          name: '传统硬拉',
          lift: 'deadlift',
          percentOf1RM: 0.80,
          plannedSets: 3,
          plannedReps: 3,
        },
      ],
      accessories: [
        {
          id: 'acc-goodmorning-thu',
          name: '早安式体前屈',
          plannedSets: 3,
          plannedReps: '8-10',
        },
        {
          id: 'acc-pulldown-thu',
          name: '高位下拉',
          plannedSets: 3,
          plannedReps: '10-12',
        },
        {
          id: 'acc-row-group-thu',
          label: '三选一',
          options: [
            { id: 'acc-bbrow-thu', name: '杠铃划船', plannedSets: 3, plannedReps: '8-10' },
            { id: 'acc-cablerow-thu', name: '绳索坐姿划船', plannedSets: 3, plannedReps: '10-12' },
            { id: 'acc-dbrow-thu', name: '哑铃单臂划船', plannedSets: 3, plannedReps: '10-12' },
          ],
          selectedOptionId: 'acc-bbrow-thu',
        },
      ],
    },
    {
      id: 'day-fri',
      label: '周五 — 补充日',
      isRestDay: false,
      mainLifts: [
        {
          id: 'main-bench-fri',
          name: '卧推',
          lift: 'bench',
          percentOf1RM: 0.70,
          plannedSets: 3,
          plannedReps: 8,
        },
        {
          id: 'main-squat-fri',
          name: '背蹲',
          lift: 'squat',
          percentOf1RM: 0.65,
          plannedSets: 3,
          plannedReps: 8,
        },
      ],
      accessories: [
        {
          id: 'acc-bicep-group-fri',
          label: '三选一',
          options: [
            { id: 'acc-barcurl-fri', name: '杠铃弯举', plannedSets: 3, plannedReps: '10-12' },
            { id: 'acc-hammercurl-fri', name: '锤式弯举', plannedSets: 3, plannedReps: '12-15' },
            { id: 'acc-cablecurl-fri', name: '绳索弯举', plannedSets: 3, plannedReps: '12-15' },
          ],
          selectedOptionId: 'acc-barcurl-fri',
        },
      ],
    },
    {
      id: 'day-sat',
      label: '周六 — 休息',
      isRestDay: true,
      mainLifts: [],
      accessories: [],
    },
    {
      id: 'day-sun',
      label: '周日 — 休息',
      isRestDay: true,
      mainLifts: [],
      accessories: [],
    },
  ],
};

// ─── Personal Records ───────────────────────────────────────────────────────

export function loadPRs(): PersonalRecords {
  return load<PersonalRecords>(KEYS.prs, DEFAULT_PRS);
}

export function savePRs(prs: PersonalRecords): void {
  save(KEYS.prs, prs);
}

// ─── Weekly Plan ────────────────────────────────────────────────────────────

export function loadPlan(): WeeklyPlan {
  return load<WeeklyPlan>(KEYS.plan, DEFAULT_PLAN);
}

export function savePlan(plan: WeeklyPlan): void {
  save(KEYS.plan, plan);
}

// ─── Day Logs (training results) ────────────────────────────────────────────

export function loadDayLogs(): Record<string, DayLog> {
  return load<Record<string, DayLog>>(KEYS.dayLogs, {});
}

export function saveDayLog(log: DayLog): void {
  const all = loadDayLogs();
  all[log.date] = log;
  save(KEYS.dayLogs, all);
}

// ─── Nutrition ──────────────────────────────────────────────────────────────

export function loadNutrition(): Record<string, DailyNutrition> {
  return load<Record<string, DailyNutrition>>(KEYS.nutrition, {});
}

export function saveNutritionDay(entry: DailyNutrition): void {
  const all = loadNutrition();
  all[entry.date] = entry;
  save(KEYS.nutrition, all);
}

// ─── Body Weight ────────────────────────────────────────────────────────────

export function loadBodyWeight(): WeightEntry[] {
  return load<WeightEntry[]>(KEYS.bodyWeight, []);
}

export function saveBodyWeight(entries: WeightEntry[]): void {
  save(KEYS.bodyWeight, entries);
}
