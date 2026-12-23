import { Calculator, ChevronDown } from "lucide-react";
import Button from "../common/Button";
import CalorieForm from "../common/CalorieForm";

// Calorie and BMI calculator on the dashboard. One row until it's opened, so
// it doesn't push the daily tools apart; the quick link at the top opens it.
// Someone on a diet plan is told to follow their dietitian's plan, not this.
const CalculatorCard = ({ hasDietplan }) => (
  <details
    id="calorie-calculator"
    className="group max-w-xl mt-12 mb-12 scroll-mt-24 bg-white border border-brand-blue-pale rounded-2xl shadow-sm"
  >
    <summary className="flex items-center gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange">
      <span className="inline-flex shrink-0 bg-brand-blue-pale rounded-full p-2.5">
        <Calculator size={18} className="text-brand-blue" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-brand-blue text-sm">
          Calorie &amp; BMI calculator
        </span>
        <span className="block text-xs text-brand-blue/70">
          See how many calories you need a day
        </span>
      </span>
      <ChevronDown
        size={18}
        className="shrink-0 text-brand-blue/70 transition-transform group-open:rotate-180"
        aria-hidden="true"
      />
    </summary>
    <div className="px-4 pb-4">
      <p className="text-brand-blue/70 text-xs mb-3">
        {hasDietplan &&
          "This is only a general guide. Keep following the plan your dietitian made for you, and ask them before you change how much you eat. "}
        Your numbers stay on your device and aren&apos;t saved.
      </p>
      <CalorieForm
        compact
        cta={
          hasDietplan ? null : (
            <Button to="/plans?type=dietplan" size="sm">
              See diet plan packages
            </Button>
          )
        }
      />
    </div>
  </details>
);

export default CalculatorCard;
