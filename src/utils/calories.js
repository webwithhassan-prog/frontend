// The maths behind /calorie-calculator. Women only: Mifflin-St Jeor with
// the female constant, times a standard activity factor.
export const ACTIVITY = [
  { id: "low", label: "Mostly sitting", factor: 1.2 },
  { id: "light", label: "Light: housework or walks, 1–3 days of exercise", factor: 1.375 },
  { id: "moderate", label: "Active: exercise 3–5 days a week", factor: 1.55 },
  { id: "high", label: "Very active: hard exercise 6–7 days a week", factor: 1.725 },
];

// Never suggest eating less than this without medical supervision.
export const MIN_CALORIES = 1200;

const round50 = (n) => Math.round(n / 50) * 50;

// asian: use the lower BMI limits (23 / 27.5) that the NHS and NICE apply to
// South Asian, Middle Eastern and some other backgrounds.
const bmiBand = (bmi, asian) => {
  if (bmi < 18.5) return "underweight";
  if (bmi < (asian ? 23 : 25)) return "healthy";
  if (bmi < (asian ? 27.5 : 30)) return "overweight";
  return "obese";
};

// Returns { error } or the numbers. `target` is null whenever eating less
// isn't appropriate: pregnant or breastfeeding, or not above a healthy BMI.
export const calculate = ({ age, heightCm, weightKg, activity, asian, pregnant }) => {
  if (!(age >= 18 && age <= 80)) return { error: "Enter an age between 18 and 80." };
  if (!(heightCm >= 120 && heightCm <= 210)) return { error: "Check your height." };
  if (!(weightKg >= 30 && weightKg <= 250)) return { error: "Check your weight." };

  const bmi = Math.round((weightKg / (heightCm / 100) ** 2) * 10) / 10;
  const band = bmiBand(bmi, asian);
  const factor = (ACTIVITY.find((a) => a.id === activity) || ACTIVITY[0]).factor;
  const maintenance = round50((10 * weightKg + 6.25 * heightCm - 5 * age - 161) * factor);
  const canLose = !pregnant && (band === "overweight" || band === "obese");
  // Someone small may already need about the minimum: no lower target then.
  const target =
    canLose && maintenance > MIN_CALORIES ? Math.max(MIN_CALORIES, maintenance - 500) : null;
  const atFloor = canLose && maintenance - 500 < MIN_CALORIES;
  return { bmi, band, maintenance, target, atFloor, pregnant: Boolean(pregnant) };
};
