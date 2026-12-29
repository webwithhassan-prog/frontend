import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Tag, X } from "lucide-react";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import api from "../../services/api";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import LoadError from "../../components/common/LoadError";
import { trackEvent } from "../../utils/analytics";
import { useCurrency } from "../../context/CurrencyContext";
import CurrencySwitcher from "../../components/common/CurrencySwitcher";
import DurationChips from "../../components/common/DurationChips";
import { getErrorMessage } from "../../utils/errors";
import Modal from "../../components/admin/Modal";
import FaqSection from "../../components/common/FaqSection";
import { plansFaqs } from "../../content/faq";
import ManualPaymentPanel from "../../components/common/ManualPaymentPanel";
import CardSlider from "../../components/common/CardSlider";
import CardRow from "../../components/common/CardRow";
import ClassTimesLink from "../../components/common/ClassTimesLink";
import { durationsForType, popularFlags, featuresFor, liveOfferPercent } from "../../utils/packages";
import OfferCountdown from "../../components/common/OfferCountdown";
import LimitedPackages from "../../components/common/LimitedPackages";

const packageLabels = {
  dietplan: "Customized Dietplan",
  workout: "Home Workouts",
  combo: "Workout + Dietplan",
};

// Workout + Dietplan first: it's what most clients buy, and the page used to
// open on Dietplan — a client meaning to buy the combo paid for a 90-day
// Dietplan card that looked almost the same. A type with nothing on sale
// has no tab, and with only one type there are no tabs at all.
const packageTabs = [
  { type: "combo", label: "Workout + Dietplan" },
  { type: "dietplan", label: "Dietplan" },
  { type: "workout", label: "Home Workouts" },
];

// Says on every card exactly what it includes.
const cardTypeLabels = {
  combo: "Workout + Dietplan",
  dietplan: "Dietplan only",
  workout: "Home Workouts only",
};

const Plans = () => {
  const [plans, setPlans] = useState([]);
  // Limited-time packages get their own section, outside the duration cards.
  const [limitedPlans, setLimitedPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // "Try again" loads once more
  const [checkingOutDuration, setCheckingOutDuration] = useState(null);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const { format, currency, paymentCountry, payLabel } = useCurrency();
  // Asks "Where are you joining from?" once these prices are on screen.

  const [couponInput, setCouponInput] = useState("");
  const [couponChecking, setCouponChecking] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null); // { code, discount_percent, applies_to }

  const [manualMethods, setManualMethods] = useState([]);
  const [manualPayFor, setManualPayFor] = useState(null); // { duration, planIds, amountLabel }
  const [jumpTo, setJumpTo] = useState(null);
  // Re-renders the prices the moment a limited-time offer ends.
  const [, setOfferEnded] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  // Links to a type that isn't on sale (an old link, a locked service on the
  // dashboard) show the Workout + Dietplan packages instead of an empty page.
  const tabs = packageTabs.filter(
    (tab) => durationsForType(plans, tab.type).length > 0,
  );
  const requestedType = searchParams.get("type");
  const selectedType = tabs.some((tab) => tab.type === requestedType)
    ? requestedType
    : "combo";

  // Which manual (non-Stripe) payment methods, if any, apply to the
  // country tied to the client's currently-selected currency — entirely
  // admin-managed, see admin/ManualPaymentMethods.jsx. Tied to the
  // currency (not the raw geo-detected country) so switching currency
  // manually also switches which methods show — a client can deliberately
  // reveal a country's methods by picking its currency, same as they'd
  // pick it to see prices in that currency.
  const manualMethodsCountry = paymentCountry;
  useEffect(() => {
    if (!manualMethodsCountry) {
      setManualMethods([]);
      return;
    }
    api
      .get("/manual-payment-methods/public", {
        params: { country: manualMethodsCountry },
      })
      .then((res) => setManualMethods(res.data))
      .catch((err) => console.error(err));
  }, [manualMethodsCountry]);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await api.get("/plans/public");
        setPlans(res.data.filter((p) => !p.is_limited));
        setLimitedPlans(res.data.filter((p) => p.is_limited));
      } catch (err) {
        console.error(err);
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, [attempt]);

  const retryLoad = () => {
    setLoading(true);
    setLoadFailed(false);
    setAttempt((n) => n + 1);
  };

  const getSelectionForDuration = (duration) => {
    const dietplan = plans.find(
      (p) => p.product_type === "dietplan" && p.duration_days === duration,
    );
    const workout = plans.find(
      (p) => p.product_type === "workout" && p.duration_days === duration,
    );
    const combo = plans.find(
      (p) => p.product_type === "combo" && p.duration_days === duration,
    );

    if (selectedType === "dietplan") return dietplan ? [dietplan] : [];
    if (selectedType === "workout") return workout ? [workout] : [];
    // A dedicated combo plan (its own price + features) takes priority;
    // falling back to summing Dietplan + Workout keeps older durations
    // working before a combo price is set for them — but only when both
    // halves exist, or a lone dietplan would be sold as "Workout + Dietplan".
    if (selectedType === "combo") {
      if (combo) return [combo];
      return dietplan && workout ? [dietplan, workout] : [];
    }
    return [];
  };

  // No client_id here — the backend resolves that from the auth token when
  // logged in, and lets Stripe's own checkout page collect an email (plus
  // phone/name) for a guest. Either way, the account this purchase grants
  // access to is settled once the payment actually completes, not before.
  const startCheckout = async (planIds) => {
    try {
      const res = await api.post("/payments/stripe/checkout", {
        plan_ids: planIds,
        coupon_code: appliedCoupon?.code,
        currency_code: currency.code,
      });
      window.location.href = res.data.url;
    } catch (err) {
      const msg = getErrorMessage(err, "Checkout failed");
      setError(msg);
      toast.error(msg);
      setCheckingOutDuration(null);
    }
  };

  const handleApplyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) return;
    setCouponChecking(true);
    setCouponError("");
    try {
      // Exactly the plans this tab sells — on Workout + Dietplan that's the
      // combo plan where one exists, not the separate Dietplan/Workout
      // plans (checking those let a Dietplan-only coupon say "applied"
      // while the combo price didn't change).
      const typePlans = durationsForType(plans, selectedType).flatMap(
        getSelectionForDuration,
      );
      const res = await api.post("/coupons/validate", {
        code,
        plan_ids: typePlans.map((p) => p._id),
      });
      setAppliedCoupon({
        code: code.toUpperCase(),
        discount_percent: res.data.discount_percent,
        applies_to: res.data.applies_to,
      });
      toast.success(
        `${code.toUpperCase()} applied — ${res.data.discount_percent}% off`,
      );
    } catch (err) {
      setAppliedCoupon(null);
      const msg = getErrorMessage(err, "Invalid coupon code");
      setCouponError(msg);
      toast.error(msg);
    } finally {
      setCouponChecking(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  const getBestDiscountPercent = (plan) => {
    const offerPercent = liveOfferPercent(plan);
    const couponPercent =
      appliedCoupon &&
      (appliedCoupon.applies_to === "all" ||
        appliedCoupon.applies_to === plan.product_type)
        ? appliedCoupon.discount_percent
        : 0;
    return Math.max(offerPercent, couponPercent);
  };

  const getPlanPrice = (plan) =>
    Math.round(plan.price * (1 - getBestDiscountPercent(plan) / 100));

  const handleCheckout = (duration) => {
    setError("");
    const selection = getSelectionForDuration(duration);

    if (selection.length === 0) {
      setError("This package/duration combination isn\u2019t available yet.");
      return;
    }

    const planIds = selection.map((p) => p._id);
    setCheckingOutDuration(duration);

    trackEvent("checkout_started", "/plans", {
      type: selectedType,
      duration,
    });

    startCheckout(planIds);
  };

  const handleManualPayClick = (duration, selection, total) => {
    const planIds = selection.map((p) => p._id);
    const amountLabel = format(total);
    setManualPayFor({ duration, planIds, amountLabel });
  };

  const handleLimitedCheckout = (plan) => {
    setError("");
    setCheckingOutDuration(`limited-${plan._id}`);
    trackEvent("checkout_started", "/plans", {
      type: plan.product_type,
      duration: plan.duration_days,
      limited: true,
    });
    startCheckout([plan._id]);
  };

  const handleLimitedManualPay = (plan, total) => {
    setManualPayFor({
      duration: plan.duration_days,
      planIds: [plan._id],
      amountLabel: format(total),
      itemLabel: `${plan.offer_title || "Limited Offer"} — ${
        packageLabels[plan.product_type]
      } (${plan.duration_days} Days)`,
    });
  };

  const durations = durationsForType(plans, selectedType);
  const popular = popularFlags(
    durations.map((d) => getSelectionForDuration(d).some((p) => p.is_popular)),
  );

  const renderCard = (duration, i, inSlider) => {
    const selection = getSelectionForDuration(duration);
    const total = selection.reduce((sum, p) => sum + getPlanPrice(p), 0);
    const originalTotal = selection.reduce((sum, p) => sum + p.price, 0);
    const hasDiscount = selection.length > 0 && total < originalTotal;
    const discountPercent = hasDiscount
      ? Math.round((1 - total / originalTotal) * 100)
      : 0;
    const dietplan = selection.find((p) => p.product_type === "dietplan");
    const isDedicatedCombo =
      selectedType === "combo" &&
      selection.length === 1 &&
      selection[0].product_type === "combo";
    const dietPlansIncluded = isDedicatedCombo
      ? selection[0].diet_plans_included
      : selectedType === "dietplan"
        ? dietplan?.diet_plans_included
        : null;
    const isPopular = popular[i];
    const perDay = selection.length > 0 ? Math.round(total / duration) : null;

    return (
      <Card
        revealOnScroll={!inSlider}
        className={`h-full flex flex-col ${
          isPopular ? "border-brand-orange border-2 shadow-xl" : ""
        }`}
      >
        {/* Badge shares the title row so every card is the same height —
            in the phone slider the arrows and dots stay put. */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <div>
            <h3 className="font-display text-brand-blue text-lg">
              {duration} Days
            </h3>
            <p className="text-xs font-semibold text-brand-orange">
              {cardTypeLabels[selectedType]}
            </p>
          </div>
          {isPopular && (
            <span className="bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
              MOST POPULAR
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-display text-3xl text-brand-blue tabular-nums">
            {selection.length > 0 ? format(total) : "—"}
          </p>
          {hasDiscount && (
            <span className="text-[10px] font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">
              {discountPercent}% OFF
            </span>
          )}
        </div>
        {hasDiscount && (
          <p className="text-sm text-brand-blue/40 line-through tabular-nums">
            {format(originalTotal)}
          </p>
        )}
        {perDay && (
          <p className="text-xs text-brand-blue/50 mb-4 tabular-nums">
            ≈ {format(perDay)} / day
          </p>
        )}

        {dietPlansIncluded && (
          <p className="text-sm text-brand-blue/70 mb-2">
            Includes {dietPlansIncluded} diet plans
          </p>
        )}

        {selectedType === "combo" ? (
          <div className="grid grid-cols-2 gap-4 my-4 flex-1">
            <div className="pr-4 border-r border-brand-blue-pale">
              <p className="text-[11px] font-bold text-brand-blue uppercase tracking-wide mb-2.5">
                Dietplan
              </p>
              <ul className="space-y-2">
                {featuresFor(plans, "dietplan", duration).map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-1.5 text-xs text-brand-blue/70"
                  >
                    <Check
                      size={14}
                      className="text-brand-orange mt-0.5 shrink-0"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pl-1">
              <p className="text-[11px] font-bold text-brand-blue uppercase tracking-wide mb-2.5">
                Home Workouts
              </p>
              <ul className="space-y-2">
                {featuresFor(plans, "workout", duration).map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-1.5 text-xs text-brand-blue/70"
                  >
                    <Check
                      size={14}
                      className="text-brand-orange mt-0.5 shrink-0"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <ul className="space-y-2.5 my-4 flex-1">
            {featuresFor(plans, selectedType, duration).map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-sm text-brand-blue/70"
              >
                <Check
                  size={16}
                  className="text-brand-orange mt-0.5 shrink-0"
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        <Button
          onClick={() => handleCheckout(duration)}
          disabled={checkingOutDuration === duration}
          variant={isPopular ? "primary" : "secondary"}
          className="w-full"
        >
          {checkingOutDuration === duration ? "Redirecting..." : payLabel}
        </Button>
        <p className="text-[11px] text-brand-blue-light text-center mt-1.5">
          Instant Access
        </p>

        {manualMethods.length > 0 && selection.length > 0 && (
          <>
            <Button
              onClick={() => handleManualPayClick(duration, selection, total)}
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

        {/* Diet plans alone have no classes to time. */}
        {selectedType !== "dietplan" && <ClassTimesLink className="mt-3" />}
      </Card>
    );
  };

  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-4">
        <motion.h1
          className="font-display text-3xl md:text-4xl text-brand-blue text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {packageLabels[selectedType]?.toUpperCase() || "PACKAGES"}
        </motion.h1>
        <p className="text-brand-blue/70 text-center mb-4">
          {tabs.length > 1
            ? "Customized diet plans, live online workout classes, or both together — choose the length that works for you."
            : "Live online workout classes and your own customized diet plan in one package — choose the length that works for you."}
        </p>
        <div className="flex justify-center mb-6">
          <CurrencySwitcher />
        </div>

        {tabs.length > 1 && (
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.type}
                onClick={() => {
                  setSearchParams({ type: tab.type });
                  setActiveCard(0);
                  setJumpTo(null);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  selectedType === tab.type
                    ? "bg-brand-blue text-white"
                    : "bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="max-w-sm mx-auto mb-14">
          {appliedCoupon ? (
            <div className="flex items-center justify-between gap-3 bg-brand-blue-pale/50 border border-brand-blue-pale rounded-full px-4 py-2.5">
              <span className="flex items-center gap-2 text-sm text-brand-blue font-medium">
                <Tag size={15} className="text-brand-orange" />
                {appliedCoupon.code} — {appliedCoupon.discount_percent}% off
                applied
              </span>
              <button
                onClick={handleRemoveCoupon}
                className="text-brand-blue/50 hover:text-red-500 transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                title="Remove coupon"
                aria-label="Remove coupon"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                placeholder="Have a coupon code?"
                className="flex-1 border border-brand-blue-pale rounded-full px-4 py-2.5 text-sm text-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={handleApplyCoupon}
                disabled={couponChecking || !couponInput.trim()}
              >
                {couponChecking ? "Checking..." : "Apply"}
              </Button>
            </div>
          )}
          {couponError && (
            <p className="text-red-500 text-xs text-center mt-2">
              {couponError}
            </p>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-center text-sm mb-8">{error}</p>
        )}

        {!loading && (
          <LimitedPackages
            className="mb-14"
            plans={limitedPlans}
            getPrice={getPlanPrice}
            format={format}
            payLabel={payLabel}
            checkingOutKey={checkingOutDuration}
            onPay={handleLimitedCheckout}
            manualMethods={manualMethods}
            onManualPay={handleLimitedManualPay}
          />
        )}

        <OfferCountdown className="mb-6" onEnded={() => setOfferEnded((n) => n + 1)} />

        {!loading && (
          <DurationChips
            key={selectedType}
            className="mb-8"
            durations={durations}
            activeIndex={activeCard}
            onSelect={(i) => {
              setActiveCard(i);
              setJumpTo({ index: i });
            }}
          />
        )}

        {loading ? (
          // Holds the cards' space so the FAQ below doesn't jump when they load.
          <div className="min-h-[600px]">
            <Loader />
          </div>
        ) : loadFailed ? (
          <LoadError what="the packages" onRetry={retryLoad} />
        ) : durations.length === 0 ? (
          <p className="text-center text-brand-blue/60">
            No {packageLabels[selectedType] || ""} packages are available right
            now.
          </p>
        ) : (
          <>
            {/* Tablet and up: a centred row, which becomes a slider with
              arrows once there are more durations than fit (3 on desktop,
              2 on tablets); keyed by tab so each type starts at its first. */}
            <CardRow
              key={`row-${selectedType}`}
              jumpTo={jumpTo}
              className="hidden md:block"
              items={durations}
              getKey={(duration) => duration}
              getLabel={(duration) => `the ${duration}-day package`}
              itemName="package"
              renderItem={(duration, i) => renderCard(duration, i, false)}
            />

            {/* Phones: one card at a time; keyed by tab so switching package
              type starts again from the first card. */}
            <CardSlider
              key={selectedType}
              jumpTo={jumpTo}
              onIndexChange={setActiveCard}
              className="md:hidden"
              items={durations}
              getKey={(duration) => duration}
              getLabel={(duration) => `${duration}-day package`}
              itemName="package"
              renderItem={(duration, i) => renderCard(duration, i, true)}
            />
          </>
        )}

        <Modal
          isOpen={!!manualPayFor}
          onClose={() => setManualPayFor(null)}
          title="Manual Payment"
        >
          {manualPayFor && (
            <ManualPaymentPanel
              methods={manualMethods}
              type="package"
              planIds={manualPayFor.planIds}
              couponCode={appliedCoupon?.code}
              itemLabel={
                manualPayFor.itemLabel ||
                `${packageLabels[selectedType]} (${manualPayFor.duration} Days)`
              }
              amountLabel={manualPayFor.amountLabel}
              currencyCode={currency.code}
            />
          )}
        </Modal>
      </section>
      {/* Answers to what people ask before choosing a package — also in
          the page's FAQPage structured data (seo/build.js). */}
      <FaqSection
        items={plansFaqs}
        intro="What's included, how classes work, and how to pay."
      />
    </>
  );
};

export default Plans;
