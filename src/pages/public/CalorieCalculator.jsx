import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../../components/common/Button";
import FaqSection from "../../components/common/FaqSection";
import SourceList from "../../components/common/SourceList";
import { ACTIVITY, calculate } from "../../utils/calories";
import {
  calculatorTitle,
  calculatorIntro,
  calculatorSections,
  calculatorFaqs,
  calculatorSources,
  calculatorReview,
} from "../../content/calculator";
import { reviewers } from "../../content/team";

const reviewer = reviewers[calculatorReview.reviewedBy];

const inputClass =
  "w-full border border-brand-blue/30 rounded-xl px-4 py-3 text-base text-brand-blue bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange";
const labelClass = "block text-sm font-semibold text-brand-blue mb-1.5";

const BANDS = {
  underweight: "Underweight",
  healthy: "Healthy weight",
  overweight: "Overweight",
  obese: "Obese",
};

const advice = ({ band, pregnant, atFloor }) => {
  if (pregnant)
    return "While you're pregnant or breastfeeding, we don't suggest a weight loss target. Your body needs extra energy, so ask your doctor or dietitian what's right for you.";
  if (band === "underweight")
    return "Your BMI is below the healthy range, so we don't suggest losing weight. Speak to your doctor, especially if you've lost weight without trying.";
  if (band === "healthy")
    return "Your BMI is in the healthy range, so there's no need to eat less. Regular strength exercise and balanced meals will help you stay strong.";
  if (atFloor)
    return "We don't suggest eating less than 1,200 calories a day without medical supervision, so moving more is the better way to speed things up.";
  return "This is about 500 calories a day less than you use, which is roughly half a kilo a week for many women.";
};

const CalorieCalculator = () => {
  const [form, setForm] = useState({
    age: "",
    unit: "ft",
    ft: "",
    inch: "",
    cm: "",
    weight: "",
    weightUnit: "kg",
    activity: "low",
    asian: false,
    pregnant: false,
  });
  const [result, setResult] = useState(null);

  // Any change clears the old answer, so it never sits beside new numbers.
  const set = (key) => (e) => {
    const { type, checked, value } = e.target;
    setForm((f) => ({ ...f, [key]: type === "checkbox" ? checked : value }));
    setResult(null);
  };

  const submit = (e) => {
    e.preventDefault();
    const heightCm =
      form.unit === "ft"
        ? Number(form.ft) * 30.48 + Number(form.inch || 0) * 2.54
        : Number(form.cm);
    setResult(
      calculate({
        age: Number(form.age),
        heightCm,
        weightKg:
          Number(form.weight) * (form.weightUnit === "lb" ? 0.45359237 : 1),
        activity: form.activity,
        asian: form.asian,
        pregnant: form.pregnant,
      }),
    );
  };

  return (
    <>
      <section className="max-w-3xl mx-auto px-6 pt-12 md:pt-16 pb-8">
        <p className="font-display text-brand-orange-dark text-xs tracking-[0.2em] mb-3 text-center">
          FREE TOOL
        </p>
        <h1 className="font-display text-3xl md:text-4xl text-brand-blue text-center mb-4 text-balance">
          {calculatorTitle}
        </h1>
        <p className="text-brand-blue/75 text-center leading-relaxed mb-8">
          {calculatorIntro}
        </p>

        <form
          onSubmit={submit}
          noValidate
          className="bg-white border border-brand-blue-pale rounded-2xl shadow-sm p-5 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          <div>
            <label htmlFor="calc-age" className={labelClass}>
              Age
            </label>
            <input id="calc-age" type="number" inputMode="numeric" value={form.age} onChange={set("age")} className={inputClass} />
          </div>
          <div>
            <label htmlFor="calc-weight" className={labelClass}>
              Weight
            </label>
            <div className="flex gap-3">
              <input id="calc-weight" type="number" inputMode="decimal" step="any" value={form.weight} onChange={set("weight")} className={`${inputClass} min-w-0`} />
              <select aria-label="Weight unit" value={form.weightUnit} onChange={set("weightUnit")} className={`${inputClass} !w-auto shrink-0`}>
                <option value="kg">kg</option>
                <option value="lb">lb</option>
              </select>
            </div>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={labelClass}>Height</legend>
            <div className="flex gap-3">
              <select aria-label="Height unit" value={form.unit} onChange={set("unit")} className={`${inputClass} !w-auto shrink-0`}>
                <option value="ft">ft / in</option>
                <option value="cm">cm</option>
              </select>
              {form.unit === "ft" ? (
                <>
                  <input aria-label="Feet" placeholder="Feet" type="number" inputMode="numeric" value={form.ft} onChange={set("ft")} className={`${inputClass} min-w-0`} />
                  <input aria-label="Inches" placeholder="Inches" type="number" inputMode="decimal" step="any" value={form.inch} onChange={set("inch")} className={`${inputClass} min-w-0`} />
                </>
              ) : (
                <input aria-label="Centimetres" placeholder="Centimetres" type="number" inputMode="decimal" step="any" value={form.cm} onChange={set("cm")} className={`${inputClass} min-w-0`} />
              )}
            </div>
          </fieldset>

          <div className="sm:col-span-2">
            <label htmlFor="calc-activity" className={labelClass}>
              How active are you?
            </label>
            <select id="calc-activity" value={form.activity} onChange={set("activity")} className={inputClass}>
              {ACTIVITY.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 space-y-3 text-sm text-brand-blue/85">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={form.asian} onChange={set("asian")} className="mt-0.5 w-5 h-5 shrink-0 accent-brand-blue-light" />
              My background is South Asian, Middle Eastern, other Asian, Black African or African-Caribbean (uses lower BMI limits)
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={form.pregnant} onChange={set("pregnant")} className="mt-0.5 w-5 h-5 shrink-0 accent-brand-blue-light" />
              I&apos;m pregnant or breastfeeding
            </label>
          </div>

          <div className="sm:col-span-2 text-center">
            <Button type="submit" className="w-full sm:w-auto">
              Calculate
            </Button>
          </div>

          <div aria-live="polite" className="sm:col-span-2 empty:hidden">
            {result?.error && (
              <p className="text-center text-sm font-semibold text-red-700">
                {result.error}
              </p>
            )}
            {result && !result.error && (
              <div className="bg-brand-blue-pale/50 rounded-2xl p-5">
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  {/* No BMI in pregnancy: it isn't meant for it. */}
                  {!result.pregnant && (
                    <div>
                      <dt className="text-xs font-semibold text-brand-blue/75">Your BMI</dt>
                      <dd className="font-display text-2xl text-brand-blue">{result.bmi.toFixed(1)}</dd>
                      <dd className="text-sm text-brand-blue/85">{BANDS[result.band]}</dd>
                    </div>
                  )}
                  {!result.pregnant && (
                    <div>
                      <dt className="text-xs font-semibold text-brand-blue/75">To keep your weight</dt>
                      <dd className="font-display text-2xl text-brand-blue">{result.maintenance.toLocaleString("en-GB")}</dd>
                      <dd className="text-sm text-brand-blue/85">calories a day</dd>
                    </div>
                  )}
                  {result.target && (
                    <div>
                      <dt className="text-xs font-semibold text-brand-blue/75">To lose weight</dt>
                      <dd className="font-display text-2xl text-brand-orange-dark">{result.target.toLocaleString("en-GB")}</dd>
                      <dd className="text-sm text-brand-blue/85">calories a day</dd>
                    </div>
                  )}
                </dl>
                <p className="text-sm text-brand-blue/85 leading-relaxed text-center mt-4">
                  {advice(result)}
                </p>
                <div className="text-center mt-5">
                  <Button to="/online-diet-plan">See the customized diet plan</Button>
                </div>
              </div>
            )}
          </div>
        </form>
        <p className="mt-4 text-xs text-brand-blue/70 leading-relaxed text-center">
          For women aged 18 and over. This is a general estimate, not medical
          advice. Talk to your doctor before changing your diet if you have a
          health condition or a history of an eating disorder.
        </p>
        {reviewer && (
          <p className="mt-2 text-xs text-brand-blue/70 text-center">
            Reviewed by{" "}
            <Link
              to="/about#dietitian"
              className="font-semibold underline underline-offset-2 hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              {reviewer.name}, {reviewer.credential}
            </Link>
          </p>
        )}
      </section>

      <div className="max-w-3xl mx-auto px-6 pb-6 space-y-8">
        {calculatorSections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl md:text-2xl text-brand-blue mb-3 text-balance">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-brand-blue/85 leading-relaxed mb-3">
                {p}
              </p>
            ))}
            {section.links?.map(([label, to]) => (
              <p key={to}>
                <Link
                  to={to}
                  className="inline-flex items-center gap-1.5 py-1 font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  {label} <ArrowRight size={16} className="shrink-0" />
                </Link>
              </p>
            ))}
          </section>
        ))}
        <SourceList ids={calculatorSources} />
      </div>

      <FaqSection items={calculatorFaqs} intro="Common questions about calories and BMI." />
    </>
  );
};

export default CalorieCalculator;
