import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../../components/common/Button";
import FaqSection from "../../components/common/FaqSection";
import SourceList from "../../components/common/SourceList";
import CalorieForm from "../../components/common/CalorieForm";
import {
  calculatorTitle,
  calculatorIntro,
  calculatorSections,
  calculatorFaqs,
  calculatorSources,
} from "../../content/calculator";

const CalorieCalculator = () => (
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

      <CalorieForm
        cta={<Button to="/online-diet-plan">See the customized diet plan</Button>}
      />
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

export default CalorieCalculator;
