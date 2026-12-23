import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import PhoneInput from "../../components/common/PhoneInput";
import { getErrorMessage } from "../../utils/errors";

const ZoomAccess = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone_number: "",
    class_id: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [classesFailed, setClassesFailed] = useState(false);
  const [classesTry, setClassesTry] = useState(0);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/classes/public`,
        );
        setClasses(res.data);
        setClassesFailed(false);
      } catch (err) {
        console.error(err);
        setClassesFailed(true);
      } finally {
        setLoadingClasses(false);
      }
    };
    fetchClasses();
  }, [classesTry]);

  const retryClasses = () => {
    setLoadingClasses(true);
    setClassesTry((n) => n + 1);
  };

  // Listed under their day ("Tuesday 10 December"), in the visitor's own
  // time. A cancelled class can't be joined.
  const classDays = [];
  [...classes]
    .filter((c) => c.status !== "cancelled")
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime))
    .forEach((c) => {
      const day = new Date(c.datetime).toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
      const last = classDays[classDays.length - 1];
      if (last?.day === day) last.classes.push(c);
      else classDays.push({ day, classes: [c] });
    });

  // "7:00 pm / LIVE — Yoga with Miss Nukhba"
  const classLabel = (c) => {
    const time = new Date(c.datetime).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    const type =
      c.class_type === "live"
        ? " / LIVE"
        : c.class_type === "recorded"
          ? " / Recorded"
          : "";
    return `${time}${type} — ${c.type}${
      c.trainer_ref?.name ? ` with ${c.trainer_ref.name}` : ""
    }`;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    // A dropped connection is retried twice before showing an error.
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/join/lookup`,
          formData,
        );
        setMessage("Opening Zoom…");
        window.location.href = res.data.join_url;
        return;
      } catch (err) {
        const status = err.response?.status;
        const retryable = !status || status >= 500;
        if (!retryable || attempt === 3) {
          setError(getErrorMessage(err, "Unable to verify your details"));
          setLoading(false);
          return;
        }
        await new Promise((r) => setTimeout(r, attempt * 1500));
      }
    }
  };

  return (
    <section className="max-w-md mx-auto px-6 py-24">
      <motion.h1
        className="text-3xl font-bold text-brand-blue text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Join Your Class
      </motion.h1>
      <p className="text-brand-blue-light text-center mb-8">
        Enter your name and phone number to access your class — no login needed.
      </p>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          {classesFailed && !loadingClasses && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
            >
              <span>Couldn&apos;t load the classes.</span>
              <button
                type="button"
                onClick={retryClasses}
                className="font-semibold underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                Try again
              </button>
            </div>
          )}
          <label
            htmlFor="zoom-class"
            className="block text-sm font-semibold text-brand-blue mb-1.5"
          >
            Class
          </label>
          <select
            id="zoom-class"
            name="class_id"
            value={formData.class_id}
            onChange={handleChange}
            required
            disabled={loadingClasses}
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          >
            <option value="">
              {loadingClasses
                ? "Loading classes..."
                : !classesFailed && classDays.length === 0
                  ? "No upcoming classes right now"
                  : "Select your class"}
            </option>
            {classDays.map(({ day, classes: dayClasses }) => (
              <optgroup key={day} label={day}>
                {dayClasses.map((c) => (
                  <option key={c._id} value={c._id}>
                    {classLabel(c)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <label
            htmlFor="zoom-name"
            className="block text-sm font-semibold text-brand-blue mb-1.5"
          >
            Full name
          </label>
          <input
            id="zoom-name"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="As you registered it"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <p className="text-sm font-semibold text-brand-blue mb-1.5">
            WhatsApp number
          </p>
          <PhoneInput
            value={formData.phone_number}
            onChange={(v) => setFormData({ ...formData, phone_number: v })}
            required
            hint="Enter the WhatsApp number you registered with."
          />

          {error && (
            <p role="alert" className="text-red-500 text-sm">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="text-brand-blue text-sm">
              {message}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loading || loadingClasses}
          >
            {loading ? "Connecting..." : "Join Class"}
          </Button>
        </form>
      </Card>
    </section>
  );
};

export default ZoomAccess;
