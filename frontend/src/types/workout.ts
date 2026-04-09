// ─── Shared ────────────────────────────────────────────────────────────────

export type ISODateString = string; // "YYYY-MM-DD"

// ─── Personal Records ──────────────────────────────────────────────────────

export interface PersonalRecords {
  squat: number;
  bench: number;
  deadlift: number;
  unit: 'kg' | 'lbs';
}

// ─── Weekly Plan — Coach-defined template ──────────────────────────────────

/** A main powerlifting lift (squat/bench/deadlift) with % of 1RM prescription */
export interface MainLiftConfig {
  id: string;
  name: string;                          // e.g. "背蹲"
  lift: 'squat' | 'bench' | 'deadlift'; // which PR to reference
  percentOf1RM: number;                  // e.g. 0.75 for 75%
  plannedSets: number;                   // coach-defined (read-only for user)
  plannedReps: number | string;          // e.g. 5 or "3-5"
}

/** A fixed accessory exercise (no dropdown) */
export interface AccessoryExercise {
  id: string;
  name: string;
  plannedSets: number;
  plannedReps: number | string;
}

/** A selectable accessory slot — user picks one from a list */
export interface AccessoryGroup {
  id: string;
  label: string;       // e.g. "三选一"
  options: AccessoryExercise[];
  selectedOptionId: string;
}

export type AnyAccessory = AccessoryExercise | AccessoryGroup;

export function isAccessoryGroup(a: AnyAccessory): a is AccessoryGroup {
  return 'options' in a;
}

export interface TrainingDay {
  id: string;
  label: string;       // e.g. "周一 — 蹲举日"
  isRestDay: boolean;
  mainLifts: MainLiftConfig[];
  accessories: AnyAccessory[];
}

/** Coach-defined daily nutrition targets for this cycle */
export interface NutritionTargets {
  protein: number; // grams per day
  carbs: number;   // grams per day
  fat: number;     // grams per day
  // calories are derived from macros, but can also be manually set
  calories?: number; // optional override; otherwise auto-calculated
}

export interface WeeklyPlan {
  id: string;
  name: string;              // e.g. "第1周 — 积累期"
  days: TrainingDay[];       // 7 entries, index 0 = 周一
  nutritionTargets?: NutritionTargets; // coach-set daily macro targets
}

// ─── Training Log — User fills in after training ───────────────────────────

/** Actual results for one main lift on a given day */
export interface MainLiftLog {
  exerciseId: string;
  actualSets?: number;
  actualReps?: string;
  actualWeight?: number;
  rpe?: number;
}

/** Actual results for one accessory (fixed or from a group) */
export interface AccessoryLog {
  exerciseId: string;
  actualSets?: number;
  actualReps?: string;
  actualWeight?: number;
  rpe?: number;
}

/** Full training log for one calendar date */
export interface DayLog {
  date: ISODateString;
  dayId: string;                                      // which TrainingDay this maps to
  mainLiftLogs: MainLiftLog[];
  accessoryLogs: AccessoryLog[];
  accessorySelections: Record<string, string>;        // groupId → selectedOptionId
}

// ─── Nutrition ─────────────────────────────────────────────────────────────

export interface MacroEntry {
  protein: number; // grams
  carbs: number;   // grams
  fat: number;     // grams
  // calories derived: protein*4 + carbs*4 + fat*9
}

export interface Meal extends MacroEntry {
  id: string;
  name: string;   // "早饭", "午饭", user-defined
  time?: string;  // optional "HH:MM"
}

export interface DailyNutrition {
  date: ISODateString;
  meals: Meal[];
}

// ─── Body Weight ───────────────────────────────────────────────────────────

export interface WeightEntry {
  date: ISODateString;
  weight: number;
  unit: 'kg' | 'lbs';
}
