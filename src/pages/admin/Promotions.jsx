import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2, Plus } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../services/api";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Modal from "../../components/admin/Modal";
import { getErrorMessage } from "../../utils/errors";

const appliesToLabels = {
  all: "All Packages",
  dietplan: "Dietplan Only",
  workout: "Workout Sessions Only",
  combo: "Workout + Dietplan Only",
};

// <input type="datetime-local"> works in the admin's own local time.
const toLocalInput = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const fromLocalInput = (value) => (value ? new Date(value).toISOString() : null);

// Live, Scheduled or Ended, from the switch and the offer's time window.
const offerState = (offer, now = new Date()) => {
  if (!offer.active) return { label: "Off", tone: "bg-gray-100 text-gray-500" };
  if (offer.starts_at && new Date(offer.starts_at) > now)
    return { label: "Scheduled", tone: "bg-blue-100 text-blue-700" };
  if (offer.ends_at && new Date(offer.ends_at) <= now)
    return { label: "Ended", tone: "bg-gray-100 text-gray-500" };
  return { label: "Live", tone: "bg-green-100 text-green-700" };
};
const fmtWhen = (iso) =>
  new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const emptyOfferForm = {
  title: "",
  message: "",
  cta_label: "View Offer",
  cta_link: "/plans",
  discount_percent: "",
  applies_to: "all",
  active: true,
  starts_at: "",
  ends_at: "",
};

const emptyCouponForm = {
  code: "",
  discount_percent: "",
  applies_to: "all",
  max_uses: "",
  expires_at: "",
  active: true,
};

const OffersTab = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyOfferForm);

  const fetchData = async () => {
    try {
      const res = await api.get("/offers");
      setOffers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setFormData(emptyOfferForm);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (offer) => {
    setFormData({
      title: offer.title,
      message: offer.message,
      cta_label: offer.cta_label,
      cta_link: offer.cta_link,
      discount_percent: offer.discount_percent || "",
      applies_to: offer.applies_to || "all",
      active: offer.active,
      starts_at: toLocalInput(offer.starts_at),
      ends_at: toLocalInput(offer.ends_at),
    });
    setEditingId(offer._id);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.starts_at && formData.ends_at && formData.ends_at <= formData.starts_at) {
      toast.error("The end must be after the start");
      return;
    }
    const payload = {
      ...formData,
      discount_percent: Number(formData.discount_percent) || 0,
      starts_at: fromLocalInput(formData.starts_at),
      ends_at: fromLocalInput(formData.ends_at),
    };
    try {
      if (editingId) {
        await api.put(`/offers/${editingId}`, payload);
        toast.success("Offer updated");
      } else {
        await api.post("/offers", payload);
        toast.success("Offer created");
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Something went wrong"));
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/offers/${id}`);
      toast.success("Offer deleted");
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete offer"));
    }
  };

  const toggleActive = async (offer) => {
    try {
      await api.put(`/offers/${offer._id}`, { active: !offer.active });
      toast.success(offer.active ? "Offer turned off" : "Offer turned on");
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update offer"));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <p className="text-brand-blue-light text-sm max-w-lg">
          Active offers pop up for visitors when they open the website. Turn
          one on for a special day, then switch it off when it's over.
        </p>
        <Button onClick={openAddModal}>
          <span className="flex items-center gap-2">
            <Plus size={16} /> Add Offer
          </span>
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : offers.length === 0 ? (
        <p className="text-brand-blue-light text-sm">
          No offers yet — add one to run a promo popup.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <Card key={offer._id} className={offerState(offer).label === "Live" ? "" : "opacity-60"}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-brand-blue font-bold text-lg">
                  {offer.title}
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${offerState(offer).tone}`}
                >
                  {offerState(offer).label}
                </span>
              </div>
              {(offer.starts_at || offer.ends_at) && (
                <p className="text-xs text-brand-blue/70 mb-2">
                  {offer.starts_at ? `From ${fmtWhen(offer.starts_at)}` : "From now"}
                  {offer.ends_at ? ` until ${fmtWhen(offer.ends_at)}` : ", no end date"}
                </p>
              )}
              {offer.discount_percent > 0 && (
                <span className="inline-block text-xs font-bold text-white bg-brand-orange px-2.5 py-1 rounded-full mb-2">
                  {offer.discount_percent}% OFF ·{" "}
                  {appliesToLabels[offer.applies_to] || "All Packages"}
                </span>
              )}
              <p className="text-brand-blue-light text-sm mb-4">
                {offer.message}
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleActive(offer)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  {offer.active ? "Turn Off" : "Turn On"}
                </button>
                <button
                  onClick={() => openEditModal(offer)}
                  className="text-brand-blue-light hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  aria-label={`Edit ${offer.title}`}
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(offer._id)}
                  className="text-red-400 hover:text-red-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  aria-label={`Delete ${offer.title}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Offer" : "Add Offer"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Title (e.g. Eid Special)"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <textarea
            name="message"
            placeholder="Message (e.g. Get 20% off all packages this week!)"
            value={formData.message}
            onChange={handleChange}
            required
            rows={3}
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <input
            type="text"
            name="cta_label"
            placeholder="Button Label (e.g. View Offer)"
            value={formData.cta_label}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <input
            type="text"
            name="cta_link"
            placeholder="Button Link (e.g. /plans)"
            value={formData.cta_link}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              name="discount_percent"
              placeholder="Discount % (optional)"
              min="0"
              max="100"
              value={formData.discount_percent}
              onChange={handleChange}
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
            <select
              name="applies_to"
              value={formData.applies_to}
              onChange={handleChange}
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            >
              <option value="all">All Packages</option>
              <option value="dietplan">Dietplan Only</option>
              <option value="workout">Workout Sessions Only</option>
              <option value="combo">Workout + Dietplan Only</option>
            </select>
          </div>
          <p className="text-xs text-brand-blue-light -mt-2">
            Leave discount at 0 for an announcement-only popup. A discount
            here actually applies at checkout — it's not just text.
          </p>

          <fieldset className="border border-brand-blue-pale rounded-lg p-3">
            <legend className="px-1 text-sm font-medium text-brand-blue">
              Limited time (optional)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="text-xs text-brand-blue">
                Starts
                <input
                  type="datetime-local"
                  name="starts_at"
                  value={formData.starts_at}
                  onChange={handleChange}
                  className="mt-1 w-full border border-brand-blue-pale rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </label>
              <label className="text-xs text-brand-blue">
                Ends
                <input
                  type="datetime-local"
                  name="ends_at"
                  value={formData.ends_at}
                  onChange={handleChange}
                  className="mt-1 w-full border border-brand-blue-pale rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </label>
            </div>
            <p className="text-xs text-brand-blue-light mt-2">
              In your local time. The discount starts and stops by itself; with
              an end date, packages show a countdown. Leave both empty for an
              offer that runs until you turn it off.
            </p>
          </fieldset>

          <label className="flex items-center gap-2 text-sm text-brand-blue">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              className="w-4 h-4"
            />
            Show this offer to visitors now
          </label>
          <Button type="submit" className="w-full">
            {editingId ? "Save Changes" : "Add Offer"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

const CouponsTab = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyCouponForm);
  const [formError, setFormError] = useState("");

  const fetchData = async () => {
    try {
      const res = await api.get("/coupons");
      setCoupons(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setFormData(emptyCouponForm);
    setEditingId(null);
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (coupon) => {
    setFormData({
      code: coupon.code,
      discount_percent: coupon.discount_percent,
      applies_to: coupon.applies_to || "all",
      max_uses: coupon.max_uses ?? "",
      expires_at: coupon.expires_at ? coupon.expires_at.slice(0, 10) : "",
      active: coupon.active,
    });
    setEditingId(coupon._id);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    const payload = {
      ...formData,
      discount_percent: Number(formData.discount_percent) || 0,
      max_uses: formData.max_uses === "" ? null : Number(formData.max_uses),
      expires_at: formData.expires_at || null,
    };
    try {
      if (editingId) {
        await api.put(`/coupons/${editingId}`, payload);
        toast.success("Coupon updated");
      } else {
        await api.post("/coupons", payload);
        toast.success("Coupon created");
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      const msg = getErrorMessage(err, "Something went wrong");
      setFormError(msg);
      toast.error(msg);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/coupons/${id}`);
      toast.success("Coupon deleted");
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete coupon"));
    }
  };

  const resetUses = async (coupon) => {
    if (!window.confirm(`Reset ${coupon.code}'s uses to 0? Clients can use it again up to its limit.`)) return;
    try {
      await api.put(`/coupons/${coupon._id}`, { used_count: 0 });
      toast.success(`${coupon.code} can be used again`);
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to reset uses"));
    }
  };

  const toggleActive = async (coupon) => {
    try {
      await api.put(`/coupons/${coupon._id}`, { active: !coupon.active });
      toast.success(coupon.active ? "Coupon turned off" : "Coupon turned on");
      fetchData();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update coupon"));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <p className="text-brand-blue-light text-sm max-w-lg">
          Coupons are codes clients type in at checkout. Set a usage limit or
          expiry date to keep them under control.
        </p>
        <Button onClick={openAddModal}>
          <span className="flex items-center gap-2">
            <Plus size={16} /> Add Coupon
          </span>
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : coupons.length === 0 ? (
        <p className="text-brand-blue-light text-sm">
          No coupons yet — add one to let clients type in a code at checkout.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((coupon) => {
            const isExpired =
              coupon.expires_at && new Date(coupon.expires_at) < new Date();
            const isMaxedOut =
              coupon.max_uses != null && coupon.used_count >= coupon.max_uses;
            return (
              <Card
                key={coupon._id}
                className={!coupon.active ? "opacity-60" : ""}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-brand-blue font-bold text-lg tracking-wide">
                    {coupon.code}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      coupon.active && !isExpired && !isMaxedOut
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {!coupon.active
                      ? "Off"
                      : isExpired
                        ? "Expired"
                        : isMaxedOut
                          ? "Maxed Out"
                          : "Live"}
                  </span>
                </div>
                <span className="inline-block text-xs font-bold text-white bg-brand-orange px-2.5 py-1 rounded-full mb-2">
                  {coupon.discount_percent}% OFF ·{" "}
                  {appliesToLabels[coupon.applies_to] || "All Packages"}
                </span>
                <p className="text-brand-blue-light text-sm mb-1">
                  Used {coupon.used_count}
                  {coupon.max_uses != null ? ` / ${coupon.max_uses}` : ""}{" "}
                  times
                </p>
                {coupon.expires_at && (
                  <p className="text-brand-blue-light text-sm mb-4">
                    Expires {new Date(coupon.expires_at).toLocaleDateString()}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => toggleActive(coupon)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    {coupon.active ? "Turn Off" : "Turn On"}
                  </button>
                  {coupon.used_count > 0 && (
                    <button
                      onClick={() => resetUses(coupon)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-blue-pale text-brand-blue hover:bg-brand-blue-pale/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    >
                      Reset uses
                    </button>
                  )}
                  <button
                    onClick={() => openEditModal(coupon)}
                    className="text-brand-blue-light hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    aria-label={`Edit ${coupon.code}`}
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(coupon._id)}
                    className="text-red-400 hover:text-red-600 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    aria-label={`Delete ${coupon.code}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Coupon" : "Add Coupon"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="code"
            placeholder="Code (e.g. WELCOME20)"
            value={formData.code}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 uppercase focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              name="discount_percent"
              placeholder="Discount %"
              min="1"
              max="100"
              value={formData.discount_percent}
              onChange={handleChange}
              required
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
            <select
              name="applies_to"
              value={formData.applies_to}
              onChange={handleChange}
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            >
              <option value="all">All Packages</option>
              <option value="dietplan">Dietplan Only</option>
              <option value="workout">Workout Sessions Only</option>
              <option value="combo">Workout + Dietplan Only</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              name="max_uses"
              placeholder="Max uses (optional)"
              min="1"
              value={formData.max_uses}
              onChange={handleChange}
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
            <input
              type="date"
              name="expires_at"
              value={formData.expires_at}
              onChange={handleChange}
              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 text-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
          <p className="text-xs text-brand-blue-light -mt-2">
            Leave max uses or expiry blank for no limit.
          </p>

          {formError && <p className="text-red-500 text-sm">{formError}</p>}

          <label className="flex items-center gap-2 text-sm text-brand-blue">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              className="w-4 h-4"
            />
            Clients can redeem this code now
          </label>
          <Button type="submit" className="w-full">
            {editingId ? "Save Changes" : "Add Coupon"}
          </Button>
        </form>
      </Modal>
    </div>
  );
};

const Promotions = () => {
  const [tab, setTab] = useState("offers");

  return (
    <div>
      <motion.h1
        className="text-2xl font-bold text-brand-blue mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Promotions
      </motion.h1>

      <div className="flex gap-2 mb-6 border-b border-brand-blue-pale">
        {[
          { key: "offers", label: "Offers" },
          { key: "coupons", label: "Coupons" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-5 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
              tab === t.key
                ? "border-brand-orange text-brand-blue"
                : "border-transparent text-brand-blue-light hover:text-brand-blue"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "offers" ? <OffersTab /> : <CouponsTab />}
    </div>
  );
};

export default Promotions;
