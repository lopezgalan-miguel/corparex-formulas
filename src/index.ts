/**
 * Body-composition and energy-expenditure formulas shared by Corparex and ai-fitness-bot,
 * so both give the same numbers. Units: kg, cm, years, kcal/day.
 */

export const Sex = { Male: "M", Female: "F" } as const;
export type Sex = (typeof Sex)[keyof typeof Sex];

/** Physical activity level (PAL) multipliers applied to the basal metabolic rate. */
export const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  intense: 1.725,
  veryIntense: 1.9,
} as const;

export type ActivityLevel = keyof typeof ACTIVITY_FACTORS;

export const calcBMI = (weight: number, heightCm: number): number => {
  const heightM = heightCm / 100;
  return weight / (heightM * heightM);
};

/** Harris-Benedict equation, revised (Roza and Shizgal, 1984). */
export const calcBMRHarrisBenedict = (weight: number, heightCm: number, age: number, sex: Sex): number =>
  sex === Sex.Male
    ? 66.5 + 13.75 * weight + 5.003 * heightCm - 6.755 * age
    : 655.1 + 9.563 * weight + 1.85 * heightCm - 4.676 * age;

/** Mifflin-St Jeor equation (1990). */
export const calcBMRMifflinStJeor = (weight: number, heightCm: number, age: number, sex: Sex): number =>
  sex === Sex.Male
    ? 10 * weight + 6.25 * heightCm - 5 * age + 5
    : 10 * weight + 6.25 * heightCm - 5 * age - 161;

/** From this BMI upwards the basal metabolic rate uses Mifflin-St Jeor; below it, Harris-Benedict. */
export const MIFFLIN_BMI_CUTOFF = 25;

export type BMRFormula = "Mifflin-St Jeor" | "Harris-Benedict";

export type BMRInput = { sex: Sex; age: number; weight: number; heightCm: number };

/** Basal metabolic rate with the equation that matches the person's BMI. */
export const calcBMR = ({ sex, age, weight, heightCm }: BMRInput): { value: number; formula: BMRFormula } =>
  calcBMI(weight, heightCm) >= MIFFLIN_BMI_CUTOFF
    ? { value: calcBMRMifflinStJeor(weight, heightCm, age, sex), formula: "Mifflin-St Jeor" }
    : { value: calcBMRHarrisBenedict(weight, heightCm, age, sex), formula: "Harris-Benedict" };

/** Total daily energy expenditure: basal metabolic rate times the activity factor. */
export const calcTDEE = (bmr: number, activity: ActivityLevel): { value: number; factor: number } => {
  const factor = ACTIVITY_FACTORS[activity];
  return { value: bmr * factor, factor };
};
