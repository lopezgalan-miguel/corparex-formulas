import { describe, expect, it } from "vitest";
import {
  ACTIVITY_FACTORS,
  calcBMI,
  calcBMR,
  calcBMRHarrisBenedict,
  calcBMRMifflinStJeor,
  calcTDEE,
  MIFFLIN_BMI_CUTOFF,
  Sex,
} from "../src/index.js";

// Every expected value below is worked out by hand from the published equations.

describe("calcBMI", () => {
  it("70 kg and 175 cm → 70 / 1.75² = 22.857", () => {
    expect(calcBMI(70, 175)).toBeCloseTo(22.857, 3);
  });
});

describe("calcBMRMifflinStJeor", () => {
  it("man, 80 kg, 180 cm, 30 years → 800 + 1125 − 150 + 5 = 1780", () => {
    expect(calcBMRMifflinStJeor(80, 180, 30, Sex.Male)).toBeCloseTo(1780, 6);
  });

  it("woman, 60 kg, 165 cm, 30 years → 600 + 1031.25 − 150 − 161 = 1320.25", () => {
    expect(calcBMRMifflinStJeor(60, 165, 30, Sex.Female)).toBeCloseTo(1320.25, 6);
  });
});

describe("calcBMRHarrisBenedict (revised)", () => {
  it("man, 70 kg, 175 cm, 30 years → 66.5 + 962.5 + 875.525 − 202.65 = 1701.875", () => {
    expect(calcBMRHarrisBenedict(70, 175, 30, Sex.Male)).toBeCloseTo(1701.875, 6);
  });

  it("woman, 60 kg, 165 cm, 30 years → 655.1 + 573.78 + 305.25 − 140.28 = 1393.85", () => {
    expect(calcBMRHarrisBenedict(60, 165, 30, Sex.Female)).toBeCloseTo(1393.85, 6);
  });
});

describe("calcBMR picks the equation by BMI", () => {
  it("uses Harris-Benedict below the cut-off (BMI 22.86)", () => {
    expect(calcBMR({ sex: Sex.Male, age: 30, weight: 70, heightCm: 175 })).toEqual({
      value: expect.closeTo(1701.875, 6),
      formula: "Harris-Benedict",
    });
  });

  it("uses Mifflin-St Jeor from the cut-off (100 kg, 200 cm → BMI exactly 25 → 1000 + 1250 − 150 + 5 = 2105)", () => {
    expect(MIFFLIN_BMI_CUTOFF).toBe(25);
    expect(calcBMR({ sex: Sex.Male, age: 30, weight: 100, heightCm: 200 })).toEqual({
      value: expect.closeTo(2105, 6),
      formula: "Mifflin-St Jeor",
    });
  });
});

describe("calcTDEE", () => {
  it("1780 kcal with moderate activity → 1780 × 1.55 = 2759", () => {
    expect(calcTDEE(1780, "moderate")).toEqual({ value: expect.closeTo(2759, 6), factor: 1.55 });
  });

  it("keeps the activity factors", () => {
    expect(ACTIVITY_FACTORS).toEqual({
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      intense: 1.725,
      veryIntense: 1.9,
    });
  });
});
