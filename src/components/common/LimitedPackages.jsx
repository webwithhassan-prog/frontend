import { useEffect, useState } from "react";
import { Check, Timer } from "lucide-react";
import Card from "./Card";
import Button from "./Button";
import { featuresFor } from "../../utils/packages";

const TYPE_LABELS = {
  combo: "Dietplan + Home Workouts",
  dietplan: "Dietplan only",
  workout: "Home Workouts only",
};

const pad = (n) => String(n).padStart(2, "0");

// "2d 04h 12m", or "04h 12m 09s" in the last day.
const formatLeft = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m` : `${pad(h)}h ${pad(m)}m ${pad(sec)}s`;
};

const formatDay = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// Limited-time packages the admin set up (Admin → Packages): each with a
// "Limited offer" badge, the dates it runs and a live countdown. A card
// disappears the moment its offer ends, even on a page loaded earlier.
const LimitedPackages = ({
  plans,
  getPrice,
  format,
  payLabel,
  checkingOutKey,
  onPay,
  manualMethods = [],
  onManualPay,
  className = "",
}) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (plans.length === 0) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [plans.length]);

  const live = plans
    .filter((p) => {
      const from = p.available_from ? new Date(p.available_from).getTime() : 0;
      const until = p.available_until ? new Date(p.available_until).getTime() : 0;
      return from <= now && until > now;
    })
    // Ending soonest first; sold-out offers last.
    .sort(
      (a, b) =>
        (a.seats_left === 0) - (b.seats_left === 0) ||
        new Date(a.available_until) - new Date(b.available_until),
    );

  if (live.length === 0) return null;

  return (
    <div className={className}>
      <h2 className="font-display text-2xl text-brand-blue text-center mb-1">
        Limited-Time Offers
      </h2>
      <p className="text-brand-blue/70 text-center text-sm mb-6">
        Available for a few days only — grab it before it&apos;s gone.
      </p>
      <div className="flex flex-wrap justify-center gap-6">
        {live.map((plan) => {
          const total = getPrice(plan);
          const was =
            plan.compare_at_price && plan.compare_at_price > total
              ? plan.compare_at_price
              : plan.price > total
                ? plan.price
                : null;
          const percentOff = was ? Math.round((1 - total / was) * 100) : 0;
          const until = new Date(plan.available_until).getTime();
          const from = plan.available_from;
          const key = `limited-${plan._id}`;
          // null/undefined = no seat limit.
          const seatsLeft = plan.seats_left ?? null;
          const soldOut = seatsLeft === 0;
          const title = plan.offer_title || `${plan.duration_days} Days Special`;

          return (
            <Card
              key={plan._id}
              className={`w-full sm:w-[340px] flex flex-col border-2 ${
                soldOut ? "border-brand-blue-pale" : "border-brand-orange shadow-xl"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h3 className="font-display text-brand-blue text-lg">{title}</h3>
                  <p className="text-xs font-semibold text-brand-orange">
                    {plan.duration_days} Days · {TYPE_LABELS[plan.product_type]}
                  </p>
                </div>
                {soldOut ? (
                  <span className="bg-brand-blue text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                    SOLD OUT
                  </span>
                ) : (
                  <span className="flex items-center gap-1 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                    <Timer size={11} aria-hidden="true" /> LIMITED OFFER
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-display text-3xl text-brand-blue tabular-nums">
                  {format(total)}
                </p>
                {percentOff > 0 && (
                  <span className="text-[10px] font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">
                    {percentOff}% OFF
                  </span>
                )}
              </div>
              {was && (
                <p className="text-sm text-brand-blue/40 line-through tabular-nums">
                  {format(was)}
                </p>
              )}

              {!soldOut && (
                <div
                  className="mt-3 rounded-xl bg-brand-orange/10 border border-brand-orange/30 px-3 py-2 text-center"
                >
                  <p className="text-xs text-brand-blue/80">
                    Only {from ? `${formatDay(from)} – ` : "until "}
                    {formatDay(plan.available_until)}
                  </p>
                  <p className="text-sm text-brand-blue">
                    Ends in{" "}
                    <span className="font-display tabular-nums text-brand-orange">
                      {formatLeft(until - now)}
                    </span>
                  </p>
                </div>
              )}

              {seatsLeft !== null && (
                <div className="mt-3">
                  <p className="text-sm font-semibold text-brand-blue text-center tabular-nums">
                    {soldOut
                      ? "All seats are taken"
                      : `${seatsLeft === 1 ? "Last seat" : `${seatsLeft} seats`} left of ${plan.seats_total}`}
                  </p>
                  <div
                    className="mt-1.5 h-1.5 rounded-full bg-brand-blue-pale overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-brand-orange"
                      style={{
                        width: `${Math.min(100, (1 - seatsLeft / plan.seats_total) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {plan.diet_plans_included && plan.product_type !== "workout" ? (
                <p className="text-sm text-brand-blue/70 mt-3">
                  Includes {plan.diet_plans_included} diet plan
                  {plan.diet_plans_included === 1 ? "" : "s"}
                </p>
              ) : null}

              <ul className="space-y-2.5 my-4 flex-1">
                {featuresFor([plan], plan.product_type, plan.duration_days).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-brand-blue/70">
                    <Check size={16} className="text-brand-orange mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => onPay(plan)}
                disabled={soldOut || checkingOutKey === key}
                className="w-full"
              >
                {soldOut
                  ? "Sold Out"
                  : checkingOutKey === key
                    ? "Redirecting..."
                    : payLabel}
              </Button>
              {!soldOut && (
                <p className="text-[11px] text-brand-blue-light text-center mt-1.5">
                  Instant Access
                </p>
              )}

              {!soldOut && manualMethods.length > 0 && (
                <>
                  <Button
                    onClick={() => onManualPay(plan, total)}
                    variant="secondary"
                    className="w-full mt-3"
                  >
                    {manualMethods.map((m) => m.name).join(" / ")}
                  </Button>
                  <p className="text-[11px] text-brand-blue-light text-center mt-1.5">
                    Instant Access (once your payment is verified by our team)
                  </p>
                </>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default LimitedPackages;
