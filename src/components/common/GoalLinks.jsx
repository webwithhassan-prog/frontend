import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { goalLinks } from "../../content/goals";

// Homepage: one card per program page.
const GoalLinks = () => (
  <section className="px-4 sm:px-6 pt-10 pb-4 md:pt-12">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display text-2xl md:text-3xl text-brand-blue text-center mb-3 text-balance">
        Find the right plan for you
      </h2>
      <p className="text-brand-blue/75 text-center max-w-xl mx-auto mb-8 md:mb-10">
        Start with what you need help with most.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {goalLinks.map(({ to, title, desc }) => (
          <li key={to}>
            <Link
              to={to}
              className="flex items-center justify-between gap-4 h-full bg-white border border-brand-blue-pale rounded-2xl shadow-sm px-5 py-4 hover:border-brand-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <span>
                <span className="block font-display text-brand-blue text-base">
                  {title}
                </span>
                <span className="block text-brand-blue/75 text-sm leading-relaxed mt-1">
                  {desc}
                </span>
              </span>
              <ArrowRight
                size={18}
                className="text-brand-orange-dark shrink-0"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-6">
        <Link
          to="/calorie-calculator"
          className="inline-flex items-center gap-1.5 py-1 font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          Free calorie calculator <ArrowRight size={16} />
        </Link>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 py-1 font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          Read our free diet and workout guides <ArrowRight size={16} />
        </Link>
      </p>
    </div>
  </section>
);

export default GoalLinks;
