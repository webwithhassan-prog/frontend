import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Pencil, Trash2, Plus, Star, Timer } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../services/api";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Modal from "../../components/admin/Modal";
import { getErrorMessage } from "../../utils/errors";

const emptyForm = {
  product_type: "dietplan",
  duration_days: "",
  price: "",
  diet_plans_included: "",
  features: "",
  is_popular: false,
  is_limited: false,
  offer_title: "",
  compare_at_price: "",
  available_from: "",
  available_until: "",
  show_on_homepage: true,
  seats_total: "",
  reset_seats: false,
};

// <input type="datetime-local"> wants local time as "YYYY-MM-DDTHH:mm".
const toLocalInput = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
};

// Quick picks for how long a limited-time offer runs, starting now.
const offerLengths = [1, 2, 3, 7];

const formatWhen = (date) =>
  new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

// Live / Starts later / Ended, for the admin's list.
const limitedStatus = (plan) => {
  const now = Date.now();
  if (plan.available_from && new Date(plan.available_from).getTime() > now) {
    return { label: "Scheduled", className: "bg-brand-blue-pale text-brand-blue" };
  }
  if (!plan.available_until || new Date(plan.available_until).getTime() <= now) {
    return { label: "Ended — hidden", className: "bg-gray-200 text-gray-600" };
  }
  if (plan.seats_total != null && (plan.seats_taken || 0) >= plan.seats_total) {
    return { label: "Sold out", className: "bg-red-100 text-red-700" };
  }
  return { label: "Live now", className: "bg-green-100 text-green-700" };
};

const productTypes = [
  { value: "dietplan", label: "Customized Dietplan" },
  { value: "workout", label: "Home Workouts" },
  { value: "combo", label: "Workout + Dietplan" },
];

// Quick picks only — the duration field takes any whole number of days.
const suggestedDurations = [7, 15, 30, 60, 90, 180, 365];

const inputClass =
  "w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange";

const sections = [
  {
    type: "dietplan",
    title: "Customized Dietplans",
    showDietPlans: true,
    empty: "No dietplan packages yet.",
  },
  {
    type: "workout",
    title: "Home Workouts",
    showDietPlans: false,
    empty: "No home workout packages yet.",
  },
  {
    type: "combo",
    title: "Workout + Dietplan",
    showDietPlans: true,
    empty: "No dedicated combo packages yet.",
    note:
      "Optional — give the combo its own price and feature list. Without one for a given duration, the public packages page falls back to summing that duration's Dietplan + Workout prices (when both exist).",
  },
];

const Packages = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [seatsBusyId, setSeatsBusyId] = useState(null);

  const fetchData = async () => {
    try {
      const plansRes = await api.get("/plans");
      setPlans(plansRes.data);
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't load packages"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = (productType = "dietplan", limited = false) => {
    const now = new Date();
    setFormData({
      ...emptyForm,
      product_type: productType,
      ...(limited && {
        is_limited: true,
        available_from: toLocalInput(now),
        available_until: toLocalInput(new Date(now.getTime() + 3 * 86400000)),
      }),
    });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (plan) => {
    setFormData({
      product_type: plan.product_type,
      duration_days: plan.duration_days,
      price: plan.price,
      diet_plans_included: plan.diet_plans_included || "",
      features: (plan.features || []).join("\n"),
      is_popular: !!plan.is_popular,
      is_limited: !!plan.is_limited,
      offer_title: plan.offer_title || "",
      compare_at_price: plan.compare_at_price ?? "",
      available_from: toLocalInput(plan.available_from),
      available_until: toLocalInput(plan.available_until),
      show_on_homepage: plan.show_on_homepage !== false,
      seats_total: plan.seats_total ?? "",
      reset_seats: false,
    });
    setEditingId(plan._id);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const includesDietPlans =
      formData.product_type === "dietplan" || formData.product_type === "combo";
    const payload = {
      product_type: formData.product_type,
      duration_days: Number(formData.duration_days),
      price: Number(formData.price),
      diet_plans_included: includesDietPlans
        ? Number(formData.diet_plans_included) || null
        : null,
      features: formData.features
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      is_popular: formData.is_limited ? false : formData.is_popular,
      is_limited: formData.is_limited,
      offer_title: formData.is_limited ? formData.offer_title.trim() : "",
      compare_at_price:
        formData.is_limited && formData.compare_at_price !== ""
          ? Number(formData.compare_at_price)
          : null,
      available_from:
        formData.is_limited && formData.available_from
          ? new Date(formData.available_from).toISOString()
          : null,
      available_until:
        formData.is_limited && formData.available_until
          ? new Date(formData.available_until).toISOString()
          : null,
      show_on_homepage: formData.show_on_homepage,
      seats_total:
        formData.is_limited && formData.seats_total !== ""
          ? Number(formData.seats_total)
          : null,
      reset_seats: formData.reset_seats,
    };
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/plans/${editingId}`, payload);
        toast.success("Package updated");
      } else {
        await api.post("/plans", payload);
        toast.success("Package added");
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't save the package"));
    } finally {
      setSaving(false);
    }
  };

  // Website sales take their seat by themselves; these are for everything
  // else (someone who paid on WhatsApp, a refund).
  const handleSeats = async (plan, action) => {
    setSeatsBusyId(plan._id);
    try {
      const { data } = await api.post(`/plans/${plan._id}/seats`, { action });
      setPlans((list) => list.map((p) => (p._id === data._id ? data : p)));
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't change the seats"));
      fetchData();
    } finally {
      setSeatsBusyId(null);
    }
  };

  const editingPlan = plans.find((p) => p._id === editingId);

  const handleDelete = async (plan, label) => {
    if (
      !window.confirm(
        `Delete the ${plan.duration_days}-day ${label} package? It disappears from the packages page straight away.`,
      )
    ) {
      return;
    }
    try {
      await api.delete(`/plans/${plan._id}`);
      toast.success("Package deleted");
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't delete the package"));
    }
  };

  const typeLabel = (type) =>
    productTypes.find((t) => t.value === type)?.label || type;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-8">
        <motion.h1
          className="text-2xl font-bold text-brand-blue"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Packages
        </motion.h1>
        <div className="flex flex-wrap gap-2 justify-end">
          <Button variant="secondary" onClick={() => openAddModal("combo", true)}>
            <span className="flex items-center gap-2">
              <Timer size={16} /> Add Limited Offer
            </span>
          </Button>
          <Button onClick={() => openAddModal()}>
            <span className="flex items-center gap-2">
              <Plus size={16} /> Add Package
            </span>
          </Button>
        </div>
      </div>

      {!loading && (
        <div className="mb-10">
          <div className="flex items-center justify-between gap-4 mb-2">
            <h2 className="text-lg font-bold text-brand-blue">
              Limited-Time Offers
            </h2>
            <button
              onClick={() => openAddModal("combo", true)}
              className="flex items-center gap-1 text-sm font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <Plus size={15} /> Add
            </button>
          </div>
          <p className="text-brand-blue-light text-sm">
            Any package type, length and price, sold only between the dates you
            set (e.g. 2–3 days). Shown on the packages page with a
            &quot;Limited offer&quot; badge and countdown, and hidden
            automatically when it ends.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {plans.filter((p) => p.is_limited).length === 0 ? (
              <p className="text-brand-blue-light col-span-full">
                No limited-time offers yet.
              </p>
            ) : (
              plans
                .filter((p) => p.is_limited)
                .sort((a, b) => new Date(b.available_until) - new Date(a.available_until))
                .map((plan) => {
                  const status = limitedStatus(plan);
                  const label = typeLabel(plan.product_type);
                  const taken = plan.seats_taken || 0;
                  const seatsLeft =
                    plan.seats_total != null
                      ? Math.max(0, plan.seats_total - taken)
                      : null;
                  const seatButton =
                    "flex items-center justify-center w-9 h-9 rounded-full border border-brand-blue-pale bg-white text-brand-blue hover:border-brand-blue disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange";
                  return (
                    <Card key={plan._id}>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-brand-blue font-bold text-lg">
                            {plan.offer_title || `${plan.duration_days} Days Special`}
                          </h3>
                          <p className="text-brand-blue-light text-sm">
                            {label} · {plan.duration_days} Days
                            {plan.show_on_homepage !== false && " · On homepage"}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="text-brand-blue font-semibold my-2">
                        ₹{plan.price.toLocaleString("en-IN")}
                        {plan.compare_at_price ? (
                          <span className="ml-2 text-brand-blue-light line-through font-normal text-sm">
                            ₹{plan.compare_at_price.toLocaleString("en-IN")}
                          </span>
                        ) : null}
                      </p>
                      <p className="text-brand-blue-light text-xs mb-3">
                        {plan.available_from
                          ? formatWhen(plan.available_from)
                          : "From when saved"}{" "}
                        →{" "}
                        {plan.available_until
                          ? formatWhen(plan.available_until)
                          : "no end set"}
                      </p>
                      {seatsLeft === null ? (
                        <p className="text-brand-blue-light text-xs mb-4">
                          No seat limit
                        </p>
                      ) : (
                        <div className="flex items-center justify-between gap-3 rounded-lg bg-brand-blue-pale/50 px-3 py-2 mb-4">
                          <div>
                            <p className="text-sm font-semibold text-brand-blue tabular-nums">
                              {seatsLeft} of {plan.seats_total} seats left
                            </p>
                            <p className="text-xs text-brand-blue-light tabular-nums">
                              {taken} taken
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleSeats(plan, "take")}
                              disabled={seatsBusyId === plan._id || seatsLeft === 0}
                              className={seatButton}
                              title="Take one seat off"
                              aria-label="Take one seat off"
                            >
                              <Minus size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSeats(plan, "give")}
                              disabled={seatsBusyId === plan._id || taken === 0}
                              className={seatButton}
                              title="Give one seat back"
                              aria-label="Give one seat back"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      )}
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEditModal(plan)}
                          className="text-brand-blue-light hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                          aria-label={`Edit ${plan.offer_title || "limited offer"} package`}
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(plan, `limited-offer ${label}`)}
                          className="text-red-400 hover:text-red-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                          aria-label={`Delete ${plan.offer_title || "limited offer"} package`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </Card>
                  );
                })
            )}
          </div>
        </div>
      )}

      {loading ? (
        <Loader />
      ) : (
        sections.map((section) => {
          const sectionPlans = plans
            .filter((p) => p.product_type === section.type && !p.is_limited)
            .sort((a, b) => a.duration_days - b.duration_days);
          const label = typeLabel(section.type);

          return (
            <div key={section.type} className="mb-10">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h2 className="text-lg font-bold text-brand-blue">
                  {section.title}
                </h2>
                <button
                  onClick={() => openAddModal(section.type)}
                  className="flex items-center gap-1 text-sm font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <Plus size={15} /> Add
                </button>
              </div>
              {section.note && (
                <p className="text-brand-blue-light text-sm">{section.note}</p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                {sectionPlans.length === 0 ? (
                  <p className="text-brand-blue-light col-span-full">
                    {section.empty}
                  </p>
                ) : (
                  sectionPlans.map((plan) => (
                    <Card key={plan._id}>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-brand-blue font-bold text-lg">
                          {plan.duration_days} Days
                        </h3>
                        {plan.is_popular && (
                          <span className="flex items-center gap-1 bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            <Star size={10} fill="currentColor" /> MOST POPULAR
                          </span>
                        )}
                      </div>
                      {section.showDietPlans && plan.diet_plans_included ? (
                        <p className="text-brand-blue-light text-sm mb-1">
                          {plan.diet_plans_included} diet plans included
                        </p>
                      ) : null}
                      <p className="text-brand-blue font-semibold mb-2">
                        ₹{plan.price.toLocaleString("en-IN")}
                      </p>
                      {plan.features?.length > 0 && (
                        <ul className="text-brand-blue-light text-xs mb-4 list-disc pl-4 space-y-0.5">
                          {plan.features.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      )}
                      <div className="flex gap-3">
                        <button
                          onClick={() => openEditModal(plan)}
                          className="text-brand-blue-light hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                          aria-label={`Edit ${plan.duration_days} Days ${label} package`}
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(plan, label)}
                          className="text-red-400 hover:text-red-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                          aria-label={`Delete ${plan.duration_days} Days ${label} package`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </div>
          );
        })
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={
          formData.is_limited
            ? editingId
              ? "Edit Limited Offer"
              : "Add Limited Offer"
            : editingId
              ? "Edit Package"
              : "Add Package"
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex items-start gap-2.5 cursor-pointer rounded-lg border border-brand-orange/40 bg-brand-orange/5 p-3">
            <input
              type="checkbox"
              name="is_limited"
              checked={formData.is_limited}
              onChange={(e) => {
                const on = e.target.checked;
                const now = new Date();
                setFormData({
                  ...formData,
                  is_limited: on,
                  ...(on &&
                    !formData.available_until && {
                      available_from: toLocalInput(now),
                      available_until: toLocalInput(
                        new Date(now.getTime() + 3 * 86400000),
                      ),
                    }),
                });
              }}
              className="mt-1 accent-brand-orange"
            />
            <span className="text-sm text-brand-blue">
              <span className="font-semibold">Limited-time offer</span>
              <span className="block text-xs text-brand-blue-light">
                Sold only between the dates below, with a &quot;Limited
                offer&quot; badge and countdown on the packages page.
              </span>
            </span>
          </label>

          {formData.is_limited && (
            <div className="space-y-4 rounded-lg border border-brand-blue-pale p-3">
              <label className="block">
                <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                  Offer name
                </span>
                <input
                  type="text"
                  name="offer_title"
                  maxLength={60}
                  placeholder="e.g. New Year Special"
                  value={formData.offer_title}
                  onChange={handleChange}
                  className={inputClass}
                />
              </label>

              <div>
                <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                  Runs for
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {offerLengths.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        const start = formData.available_from
                          ? new Date(formData.available_from)
                          : new Date();
                        setFormData({
                          ...formData,
                          available_from: toLocalInput(start),
                          available_until: toLocalInput(
                            new Date(start.getTime() + d * 86400000),
                          ),
                        });
                      }}
                      className="px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      {d} {d === 1 ? "day" : "days"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                    Starts
                  </span>
                  <input
                    type="datetime-local"
                    name="available_from"
                    value={formData.available_from}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                    Ends
                  </span>
                  <input
                    type="datetime-local"
                    name="available_until"
                    value={formData.available_until}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </label>
              </div>

              <div>
                <label className="block">
                  <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                    Seats — optional
                  </span>
                  <input
                    type="number"
                    name="seats_total"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    placeholder="e.g. 20 (empty = no limit)"
                    value={formData.seats_total}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </label>
                <p className="text-xs text-brand-blue-light mt-1.5">
                  One seat goes with every purchase. At 0 the offer shows as
                  sold out and can&apos;t be bought.
                </p>
                {editingPlan?.seats_taken > 0 && (
                  <label className="flex items-start gap-2.5 cursor-pointer mt-2">
                    <input
                      type="checkbox"
                      name="reset_seats"
                      checked={formData.reset_seats}
                      onChange={handleChange}
                      className="mt-1 accent-brand-orange"
                    />
                    <span className="text-sm text-brand-blue">
                      Start the count again
                      <span className="block text-xs text-brand-blue-light">
                        {editingPlan.seats_taken} taken so far. Use this when
                        you run the offer a second time.
                      </span>
                    </span>
                  </label>
                )}
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  name="show_on_homepage"
                  checked={formData.show_on_homepage}
                  onChange={handleChange}
                  className="mt-1 accent-brand-orange"
                />
                <span className="text-sm text-brand-blue">
                  Also show on the homepage
                  <span className="block text-xs text-brand-blue-light">
                    Off = packages page only.
                  </span>
                </span>
              </label>
            </div>
          )}

          <label className="block">
            <span className="block text-sm font-semibold text-brand-blue mb-1.5">
              Package type
            </span>
            <select
              name="product_type"
              value={formData.product_type}
              onChange={handleChange}
              className={inputClass}
            >
              {productTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <div>
            <label className="block">
              <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                Duration (days)
              </span>
              <input
                type="number"
                name="duration_days"
                min={1}
                max={3650}
                step={1}
                inputMode="numeric"
                placeholder="Any number of days, e.g. 45"
                value={formData.duration_days}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {suggestedDurations.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setFormData({ ...formData, duration_days: d })}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    Number(formData.duration_days) === d
                      ? "bg-brand-blue text-white"
                      : "bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="block text-sm font-semibold text-brand-blue mb-1.5">
              Price (₹)
            </span>
            <input
              type="number"
              name="price"
              min={0}
              placeholder="e.g. 1500"
              value={formData.price}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </label>

          {formData.is_limited && (
            <label className="block">
              <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                Regular price (₹) — optional
              </span>
              <input
                type="number"
                name="compare_at_price"
                min={0}
                placeholder="Shown crossed out, e.g. 3000"
                value={formData.compare_at_price}
                onChange={handleChange}
                className={inputClass}
              />
            </label>
          )}

          {(formData.product_type === "dietplan" ||
            formData.product_type === "combo") && (
            <label className="block">
              <span className="block text-sm font-semibold text-brand-blue mb-1.5">
                Diet plans included
              </span>
              <input
                type="number"
                name="diet_plans_included"
                min={1}
                placeholder="e.g. 3"
                value={formData.diet_plans_included}
                onChange={handleChange}
                required={formData.product_type === "dietplan"}
                className={inputClass}
              />
            </label>
          )}

          <label className="block">
            <span className="block text-sm font-semibold text-brand-blue mb-1.5">
              Features
            </span>
            <textarea
              name="features"
              placeholder="One per line — shown on the packages page for this package"
              value={formData.features}
              onChange={handleChange}
              rows={5}
              className={inputClass}
            />
          </label>

          {!formData.is_limited && (
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              name="is_popular"
              checked={formData.is_popular}
              onChange={handleChange}
              className="mt-1 accent-brand-orange"
            />
            <span className="text-sm text-brand-blue">
              Mark as <span className="font-semibold">Most popular</span>
              <span className="block text-xs text-brand-blue-light">
                Highlighted on the packages page. If no package of this type is
                marked, the middle duration is highlighted.
              </span>
            </span>
          </label>
          )}

          <Button type="submit" className="w-full" disabled={saving}>
            {saving
              ? "Saving..."
              : editingId
                ? "Save Changes"
                : formData.is_limited
                  ? "Add Limited Offer"
                  : "Add Package"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default Packages;
