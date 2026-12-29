import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toPng } from "html-to-image";
import toast from "react-hot-toast";
import {
  Download,
  Footprints,
  Droplet,
  Lock,
  Check,
  UtensilsCrossed,
  Bell,
  BellRing,
  ArrowRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import LoadError from "../../components/common/LoadError";
import Button from "../../components/common/Button";
import FormImageActions from "../../components/client/FormImageActions";
import ReviewCard from "../../components/client/ReviewCard";
import DashboardQuickLinks from "../../components/client/DashboardQuickLinks";
import ClassTime from "../../components/common/ClassTime";
import TimeZonePicker from "../../components/common/TimeZonePicker";
import { useTimeZone } from "../../context/TimeZoneContext";
import { dateKeyIn } from "../../utils/timezones";
import Modal from "../../components/admin/Modal";
import { useSettings } from "../../context/SettingsContext";
import { getErrorMessage } from "../../utils/errors";
import {
  getPushStatus,
  subscribeToPush,
  unsubscribeFromPush,
} from "../../utils/push";
import YouTubeFacade from "../../components/common/YouTubeFacade";
import ProgressChart from "../../components/client/ProgressChart";
import FirstWeekChecklist from "../../components/client/FirstWeekChecklist";
import InstallAppCard from "../../components/client/InstallAppCard";
import CalculatorCard from "../../components/client/CalculatorCard";

// A class's start as Pakistan-time "HH:MM" — the key for "Remind me".
const pktTimeKey = (datetime) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Karachi",
  }).format(new Date(datetime));

const statusColors = {
  active: "bg-green-100 text-green-700",
  paused: "bg-yellow-100 text-yellow-700",
  expired: "bg-red-100 text-red-700",
};

const emptyDietForm = {
  name: "",
  age: "",
  weight: "",
  height: "",
  goal: "",
  dietary_notes: "",
};

const emptyProgressForm = {
  starting_weight: "",
  current_weight: "",
  inch_loss: "",
  cloth_fit_note: "",
  sleep_hours: "",
  sleep_quality: "",
  water_intake: "",
  energy_feedback: "",
};

const emptyOnboardingForm = {
  starting_date: "",
  full_name: "",
  country: "",
  preferred_language: "",
  current_weight: "",
  age: "",
  height: "",
  dietary_preference: "",
  medical_issues: "",
  food_allergies: "",
  smoking_habit: "",
  disability: "",
  marital_status: "",
  occupation: "",
  kids: "",
  measurement_shoulders: "",
  measurement_chest: "",
  measurement_arms: "",
  measurement_waist: "",
  measurement_abdomen: "",
  measurement_hips: "",
  measurement_thighs: "",
  previous_diet: "",
};

const Profile = () => {
  const [client, setClient] = useState(null);
  const [allUpcomingClasses, setAllUpcomingClasses] = useState([]);
  const [ebooks, setEbooks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [recordedGallery, setRecordedGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const { settings } = useSettings();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const [dietForm, setDietForm] = useState(emptyDietForm);
  const [imageGenerated, setImageGenerated] = useState(false);
  const cardRef = useRef(null);

  const [progressForm, setProgressForm] = useState(emptyProgressForm);
  const [progressPhoto, setProgressPhoto] = useState(null);
  const [progressPhotoPreview, setProgressPhotoPreview] = useState(null);
  const [progressImageGenerated, setProgressImageGenerated] = useState(false);
  const progressCardRef = useRef(null);

  const [onboardingForm, setOnboardingForm] = useState(emptyOnboardingForm);
  const [onboardingImageGenerated, setOnboardingImageGenerated] =
    useState(false);
  const onboardingCardRef = useRef(null);

  const [dailySteps, setDailySteps] = useState("");
  const [dailyWater, setDailyWater] = useState("");
  // Today's log saved (not just typed) — ticks the first-week checklist.
  const [logSavedToday, setLogSavedToday] = useState(false);
  const [dailyLogMessage, setDailyLogMessage] = useState("");

  const [pushStatus, setPushStatus] = useState("unsupported");
  const [pushBusy, setPushBusy] = useState(false);

  const [pendingManualPayments, setPendingManualPayments] = useState([]);
  const { timeZone } = useTimeZone();

  useEffect(() => {
    setPushStatus(getPushStatus());
  }, []);

  // Shows "still waiting on verification" for a manual (bank/JazzCash/
  // Easypaisa) payment claim — otherwise a client who submitted one has no
  // way to tell it wasn't lost, short of messaging to ask.
  useEffect(() => {
    api
      .get("/payments/manual/mine")
      .then((res) => setPendingManualPayments(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleEnableNotifications = async () => {
    setPushBusy(true);
    try {
      const clientId = localStorage.getItem("client_id");
      const result = await subscribeToPush(clientId);
      setPushStatus(result);
      if (result === "granted") toast.success("Notifications enabled");
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't enable notifications"));
    } finally {
      setPushBusy(false);
    }
  };

  // "Remind me" on a class card: a notification ~10 minutes before that
  // class time every day. Needs notifications on, so it asks first.
  const [alertBusy, setAlertBusy] = useState(null);
  const toggleClassAlert = async (cls) => {
    const key = pktTimeKey(cls.datetime);
    const current = client?.class_alert_times || [];
    const turningOn = !current.includes(key);
    setAlertBusy(key);
    try {
      if (turningOn && pushStatus !== "granted") {
        const clientId = localStorage.getItem("client_id");
        const result = await subscribeToPush(clientId);
        setPushStatus(result);
        if (result !== "granted") {
          toast.error(
            result === "denied"
              ? "Notifications are blocked — allow them in your browser settings to get class reminders."
              : "Allow notifications to get class reminders.",
          );
          return;
        }
      }
      const times = turningOn ? [...current, key] : current.filter((t) => t !== key);
      const clientId = localStorage.getItem("client_id");
      const res = await api.put(`/clients/${clientId}/class-alerts`, { times });
      setClient((prev) => ({ ...prev, class_alert_times: res.data.class_alert_times }));
      toast.success(
        turningOn
          ? "We'll remind you about 10 minutes before this class, every day."
          : "Reminder off for this class.",
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't change the reminder"));
    } finally {
      setAlertBusy(null);
    }
  };

  const handleDisableNotifications = async () => {
    setPushBusy(true);
    try {
      const clientId = localStorage.getItem("client_id");
      await unsubscribeFromPush(clientId);
      setPushStatus("default");
      toast.success("Notifications turned off");
    } catch (err) {
      toast.error(getErrorMessage(err, "Couldn't turn off notifications"));
    } finally {
      setPushBusy(false);
    }
  };

  // Everything the dashboard needs, requested at once. It used to be a
  // chain of four steps, each waiting for the last — and with the server
  // far from the database each step took most of a second. Parts that
  // fail just stay empty; only the client profile itself is required.
  const fetchData = async () => {
    const clientId = localStorage.getItem("client_id");
    const settle = (promise) => promise.then((res) => res.data).catch((err) => {
      console.error(err);
      return null;
    });
    try {
      const [clientData, classes, allEbooks, clientCourses, gallery, todayLog] =
        await Promise.all([
          api.get(`/clients/${clientId}`).then((res) => res.data),
          settle(api.get("/classes/public?scope=today")),
          settle(api.get("/ebooks/public")),
          settle(api.get(`/courses/client/${clientId}`)),
          settle(api.get(`/recorded-gallery/client/${clientId}`)),
          settle(api.get("/daily-logs/today")),
        ]);
      setClient(clientData);

      const now = new Date();
      const startOfToday = new Date(now);
      startOfToday.setHours(0, 0, 0, 0);
      const sevenDaysOut = new Date(now);
      sevenDaysOut.setDate(now.getDate() + 7);
      // Includes classes already conducted earlier today (not just ones still
      // upcoming) — renderClassCard marks those "Conducted" rather than
      // hiding them, so today's full schedule always shows all 11 slots.
      const upcoming = (classes || [])
        .filter((c) => {
          const d = new Date(c.datetime);
          return d >= startOfToday && d <= sevenDaysOut;
        })
        .sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
      setAllUpcomingClasses(upcoming);

      const purchasedIds = (clientData.purchased_ebooks || []).map((id) =>
        id.toString(),
      );
      setEbooks((allEbooks || []).filter((e) => purchasedIds.includes(e._id)));
      if (clientCourses) setCourses(clientCourses);
      // Recordings only matter with the workout package.
      if (clientData.has_workout && gallery) setRecordedGallery(gallery);
      if (todayLog) {
        setDailySteps(todayLog.steps || "");
        setDailyWater(todayLog.water_liters || "");
        setLogSavedToday((todayLog.steps || 0) > 0 || (todayLog.water_liters || 0) > 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordError("");
    try {
      const res = await api.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });
      setPasswordMessage(res.data.message);
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setPasswordError(getErrorMessage(err, "Something went wrong"));
    }
  };

  const handleDietChange = (e) => {
    setDietForm({ ...dietForm, [e.target.name]: e.target.value });
  };

  const handleDietSubmit = (e) => {
    e.preventDefault();
    setImageGenerated(true);
  };

  const handleSaveImage = async () => {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `${dietForm.name || "dietician-followup"}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleDietReset = () => {
    setDietForm(emptyDietForm);
    setImageGenerated(false);
  };

  const handleProgressChange = (e) => {
    setProgressForm({ ...progressForm, [e.target.name]: e.target.value });
  };

  const handleProgressPhotoSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProgressPhoto(file);
    setProgressPhotoPreview(URL.createObjectURL(file));
  };

  const handleProgressSubmit = (e) => {
    e.preventDefault();
    setProgressImageGenerated(true);
  };

  // The client has the check-in image (saved, shared or screenshotted).
  const recordProgressCheckin = async () => {
    try {
      const clientId = localStorage.getItem("client_id");
      // Weight and inch loss feed the progress chart; the rest of the form
      // only goes to the dietitian as the image.
      await api.put(`/clients/${clientId}/progress-checkin`, {
        weight_kg: progressForm.current_weight,
        starting_weight_kg: progressForm.starting_weight,
        inch_loss: progressForm.inch_loss,
      });
      setClient((prev) => ({
        ...prev,
        last_progress_checkin: new Date().toISOString(),
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleProgressReset = () => {
    setProgressForm(emptyProgressForm);
    setProgressPhoto(null);
    setProgressPhotoPreview(null);
    setProgressImageGenerated(false);
  };

  const handleOnboardingChange = (e) => {
    setOnboardingForm({ ...onboardingForm, [e.target.name]: e.target.value });
  };

  const handleOnboardingSubmit = (e) => {
    e.preventDefault();
    setOnboardingImageGenerated(true);
  };

  // The client has the onboarding image. Recorded on the server only: the
  // form stays on screen until they leave the page — updating it here hid
  // the whole section, "Send to Dietician" button included, the moment
  // they saved.
  const recordOnboardingDone = async () => {
    try {
      const clientId = localStorage.getItem("client_id");
      await api.put(`/clients/${clientId}/onboarding-complete`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveDailyLog = async (e) => {
    e.preventDefault();
    setDailyLogMessage("");
    try {
      await api.put("/daily-logs/today", {
        steps: Number(dailySteps) || 0,
        water_liters: Number(dailyWater) || 0,
      });
      setDailyLogMessage("Saved! Keep it up.");
      setLogSavedToday(Number(dailySteps) > 0 || Number(dailyWater) > 0);
    } catch (err) {
      setDailyLogMessage("Something went wrong.");
    }
  };

  const handleDismissDietplanNotification = async () => {
    try {
      const clientId = localStorage.getItem("client_id");
      await api.put(`/clients/${clientId}/dismiss-dietplan-notification`);
      setClient((prev) => ({ ...prev, dietplan_notification_pending: false }));
    } catch (err) {
      console.error(err);
    }
  };

  // Fetches the class's Zoom link in the background, then opens Zoom. A
  // dropped connection is retried twice; if it still fails, the client
  // sees a message and can tap Join again — sending the whole tab to the
  // server used to leave them on a browser "connection was reset" page.
  const [joiningClassId, setJoiningClassId] = useState(null);
  const handleJoin = async (classId) => {
    if (joiningClassId) return;
    setJoiningClassId(classId);
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        const res = await api.get(`/join/class/${classId}/link`);
        window.location.href = res.data.join_url;
        // Leave the button busy while the browser opens Zoom.
        setTimeout(() => setJoiningClassId(null), 8000);
        return;
      } catch (err) {
        const status = err.response?.status;
        // A server not yet updated has no /link address (a plain 404 with
        // no message) — use the old direct link instead.
        if (status === 404 && !err.response?.data?.message) {
          const clientId = localStorage.getItem("client_id");
          window.location.href = `${import.meta.env.VITE_API_URL}/join/class/${classId}?client_id=${clientId}`;
          return;
        }
        const retryable = !status || status >= 500 || status === 429;
        if (!retryable || attempt === 3) {
          toast.error(getErrorMessage(err, "Couldn't open the class"));
          setJoiningClassId(null);
          return;
        }
        await new Promise((r) => setTimeout(r, attempt * 1500));
      }
    }
  };

  // Only today's fixed daily classes — "today" in the timezone the client
  // has chosen to see times in (TimeZonePicker), not just the device's.
  const todayKey = dateKeyIn(new Date(), timeZone);
  const todayClasses = allUpcomingClasses.filter(
    (c) => dateKeyIn(new Date(c.datetime), timeZone) === todayKey,
  );

  // Classes run for an hour (matches the Zoom meeting duration) — a class
  // is only "done" once that hour has actually elapsed, not the instant
  // its start time passes, since it's still live and joinable until then.
  const CLASS_DURATION_MS = 60 * 60 * 1000;

  // Only classes still to come (or live now) — a client opening the
  // dashboard on a Sunday saw every weekday time, finished ones included.
  const isFinished = (c) =>
    new Date(c.datetime).getTime() + CLASS_DURATION_MS < Date.now();
  const classesToShow = todayClasses.filter((c) => !isFinished(c));
  const finishedToday = todayClasses.filter(
    (c) => isFinished(c) && c.status !== "cancelled",
  ).length;
  const allClassesDone = todayClasses.length > 0 && classesToShow.length === 0;

  const renderClassCard = (c) => {
    const isCancelled = c.status === "cancelled";
    const startTime = new Date(c.datetime).getTime();
    const hasStarted = !isCancelled && startTime <= Date.now();
    const isConducted =
      !isCancelled && startTime + CLASS_DURATION_MS < Date.now();
    return (
      <Card
        key={c._id}
        className={
          isCancelled
            ? "opacity-70 border-red-200 border-2"
            : isConducted
              ? "opacity-70"
              : ""
        }
      >
        <h3 className="font-display text-brand-blue text-sm mb-1">{c.type}</h3>
        <p className="text-brand-blue/70 text-xs mb-1">
          {c.trainer_ref?.name
            ? `with ${c.trainer_ref.name}`
            : c.class_type === "recorded"
              ? "Class recording"
              : "with Fitness Zone Trainer"}
        </p>
        <p className="text-brand-blue text-sm font-semibold mb-4">
          <ClassTime
            time={new Date(c.datetime).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
              timeZone,
            })}
            type={c.class_type}
          />
        </p>
        {!isCancelled && pushStatus !== "unsupported" && (() => {
          const key = pktTimeKey(c.datetime);
          const on = (client?.class_alert_times || []).includes(key);
          return (
            <button
              type="button"
              onClick={() => toggleClassAlert(c)}
              disabled={alertBusy === key}
              aria-pressed={on}
              className={`mb-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange disabled:opacity-50 ${
                on
                  ? "bg-brand-orange/10 border-brand-orange text-brand-orange"
                  : "border-brand-blue-pale text-brand-blue hover:border-brand-blue"
              }`}
            >
              {on ? <BellRing size={14} aria-hidden="true" /> : <Bell size={14} aria-hidden="true" />}
              {on ? "Reminder on" : "Remind me"}
            </button>
          );
        })()}
        {isCancelled ? (
          <span className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full bg-red-100 text-red-700">
            Cancelled{c.cancel_reason ? ` — ${c.cancel_reason}` : ""}
          </span>
        ) : isConducted ? (
          <Button disabled>Class Done</Button>
        ) : (
          <Button
            onClick={() => handleJoin(c._id)}
            disabled={joiningClassId === c._id}
          >
            {joiningClassId === c._id
              ? "Opening Zoom..."
              : hasStarted
                ? "Join Now"
                : "Join Class"}
          </Button>
        )}
      </Card>
    );
  };

  // A dietplan-only client sees onboarding/check-ins, not live classes; a
  // workout-only client sees classes, not diet forms. A combo client (both
  // flags true) sees everything — nothing here needs a separate branch.
  // Diet features (weekly follow-up, Day 1 form, check-in reminders) are for
  // Dietplan and Workout + Dietplan clients while their plan runs — not
  // workout-only clients, and not once it has expired or is frozen. The
  // flag alone stayed on after expiry, so the follow-up kept showing.
  const boughtDietplan = !!client?.has_dietplan;
  const hasDietplan = boughtDietplan && client?.status === "active";
  const hasWorkout = !!client?.has_workout;
  const dietWhatsappLink = `https://wa.me/${settings.whatsapp_dietician}?text=${encodeURIComponent(
    "Hi! I just saved my check-in image and I'm sending it here.",
  )}`;

  const daysSinceCheckin = client?.last_progress_checkin
    ? Math.floor(
        (new Date() - new Date(client.last_progress_checkin)) /
          (1000 * 60 * 60 * 24),
      )
    : null;
  const checkinDue = daysSinceCheckin === null || daysSinceCheckin >= 7;
  const daysUntilCheckin =
    daysSinceCheckin === null ? 0 : Math.max(0, 7 - daysSinceCheckin);
  const hasLibrary = ebooks.length + courses.length > 0;
  const services = [
    {
      key: "workout",
      label: "DAILY CLASSES",
      subtitle: classesToShow[0]
        ? `Next: ${classesToShow[0].type} today`
        : "No class today",
      active: client?.status === "active" && client?.has_workout,
      upgradeType: "workout",
    },
    {
      key: "followup",
      label: "DIETPLAN",
      subtitle: hasDietplan
        ? checkinDue
          ? daysSinceCheckin === null
            ? "You haven't checked in yet"
            : `Overdue by ${daysSinceCheckin - 7} day(s)`
          : `Days remaining: ${daysUntilCheckin}`
        : boughtDietplan
          ? client?.status === "paused"
            ? "Paused while your account is frozen"
            : "Your dietplan has ended — renew to continue"
          : "Weekly check-in for dietplan clients",
      active: hasDietplan,
      upgradeType: "dietplan",
    },
    {
      key: "ebooks",
      label: "MY E-BOOKS & COURSES",
      subtitle:
        ebooks.length + courses.length > 0
          ? `${ebooks.length} e-book${ebooks.length === 1 ? "" : "s"}, ${courses.length} course${courses.length === 1 ? "" : "s"}`
          : "Nothing purchased yet",
      active: ebooks.length + courses.length > 0,
    },
    {
      key: "dailylog",
      label: "TODAY'S LOG",
      subtitle:
        dailySteps || dailyWater
          ? `${dailySteps || 0} steps, ${dailyWater || 0} L water`
          : "Not logged yet today",
      active: true,
    },
  ];

  return (
    <div>
      {loading ? (
        <Loader />
      ) : !client ? (
        // The profile didn't load. The dashboard below would show every
        // service as locked, as if the package had been lost.
        <LoadError
          what="your dashboard"
          onRetry={() => {
            setLoading(true);
            fetchData();
          }}
        />
      ) : (
        <>
          {pendingManualPayments.length > 0 && (
            <Card className="mb-8 border-brand-orange/40 bg-brand-orange/5">
              <p className="text-brand-blue text-sm font-semibold mb-2">
                Payment{pendingManualPayments.length > 1 ? "s" : ""} pending
                verification
              </p>
              <ul className="space-y-1">
                {pendingManualPayments.map((p) => (
                  <li
                    key={p._id}
                    className="text-brand-blue/70 text-xs leading-relaxed"
                  >
                    {p.item_label} — {p.currency_code}{" "}
                    {p.amount.toLocaleString()} via {p.method_name}
                  </li>
                ))}
              </ul>
              <p className="text-brand-blue/70 text-xs mt-2">
                Your account will be activated as soon as your payment is
                verified.
              </p>
            </Card>
          )}

          {/* Header */}
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-brand-blue to-brand-blue-light rounded-3xl px-6 py-6 mb-8 shadow-md"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <p className="text-white/50 text-xs font-semibold tracking-wide mb-1">
                WELCOME BACK
              </p>
              <h1 className="font-display text-2xl text-white">
                Hi, {client?.name}!
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase ${statusColors[client?.status]}`}
              >
                {client?.status}
              </span>
              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/15 text-white">
                {client?.days_remaining} days left
              </span>
            </div>
          </motion.div>

          {/* Dietplan renewal notification */}
          {hasDietplan && client?.dietplan_notification_pending && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Card className="border-brand-orange border-2 bg-brand-orange/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="inline-flex shrink-0 bg-brand-orange/10 rounded-full p-2.5">
                    <UtensilsCrossed size={20} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="font-display text-brand-blue text-sm mb-1">
                      TIME FOR YOUR NEW DIETPLAN
                    </p>
                    <p className="text-brand-blue/70 text-sm">
                      It's been 15 days — your next diet plan is ready. Our team
                      will reach out to you on WhatsApp shortly.
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={handleDismissDietplanNotification}
                  className="sm:shrink-0"
                >
                  Got it
                </Button>
              </Card>
            </motion.div>
          )}

          <FirstWeekChecklist
            className="mb-6"
            client={client}
            hasDietplan={hasDietplan}
            hasWorkout={hasWorkout && client?.status === "active"}
            loggedToday={logSavedToday}
            pushOn={pushStatus === "granted"}
            onEnablePush={pushStatus === "unsupported" ? null : handleEnableNotifications}
          />
          <div id="install-app" className="scroll-mt-24">
            <InstallAppCard className="mb-6" />
          </div>

          <DashboardQuickLinks
            hasWorkout={hasWorkout}
            hasDietplan={hasDietplan}
            onboardingPending={hasDietplan && !client?.onboarding_completed}
            dietitianWhatsapp={
              hasDietplan && settings.whatsapp_dietician
                ? `https://wa.me/${settings.whatsapp_dietician}`
                : null
            }
          />

          {/* Services — compact tiles, two per row on phones. The whole
              tile is the button: it jumps to that section, or to the
              matching package when the service isn't active. */}
          <h2 className="font-display text-sm text-brand-blue/60 tracking-wide mb-3">
            YOUR SERVICES
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
            {services.map((s) => {
              const overdue = s.key === "followup" && hasDietplan && checkinDue;
              const open = () => {
                if (!s.active) {
                  if (s.key === "ebooks") navigate("/ebooks");
                  else navigate(`/plans?type=${s.upgradeType}`);
                  return;
                }
                const target = {
                  workout: "upcoming-classes",
                  ebooks: "my-ebooks",
                  followup: "weekly-progress",
                  dailylog: "daily-log",
                }[s.key];
                document
                  .getElementById(target)
                  ?.scrollIntoView({ behavior: "smooth" });
              };
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={open}
                  className={`flex flex-col text-left rounded-xl bg-white shadow-sm hover:shadow-md p-3 sm:p-4 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    overdue
                      ? "border-2 border-brand-orange"
                      : "border border-brand-blue-pale"
                  }`}
                >
                  {s.active ? (
                    <span className="self-start inline-flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      <Check size={10} /> ACTIVE
                    </span>
                  ) : (
                    <span className="self-start inline-flex items-center gap-1 text-[10px] font-bold text-brand-blue-light bg-brand-blue-pale px-2 py-0.5 rounded-full">
                      <Lock size={10} /> LOCKED
                    </span>
                  )}
                  <span className="font-display text-brand-blue text-xs sm:text-sm leading-snug mt-2">
                    {s.label}
                  </span>
                  <span className="flex-1 text-brand-blue/70 text-[11px] sm:text-xs leading-snug mt-1">
                    {s.subtitle}
                  </span>
                  <span className="inline-flex items-center gap-1 mt-2.5 text-[11px] sm:text-xs font-semibold text-brand-blue-light">
                    {s.active ? "View" : "Unlock"} <ArrowRight size={12} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Upcoming classes + daily log + weekly recordings — workout clients only */}
          {hasWorkout && (
            <>
              <div id="upcoming-classes" className="mb-1">
                <h2 className="font-display text-lg text-brand-blue">
                  TODAY'S CLASSES
                </h2>
              </div>
              <p className="text-brand-blue/50 text-xs mb-3">
                Monday to Saturday share the same times; Sunday has fewer classes.
                Each class has its own join button.
              </p>
              <TimeZonePicker align="start" className="mb-5" />

              {client?.status !== "active" ? (
                <Card className="mb-12 border-brand-orange border-2 text-center max-w-lg">
                  <p className="text-brand-blue font-semibold mb-4">
                    Your Workout package isn't active — reactivate it to see and
                    join your home workouts.
                  </p>
                  <Button onClick={() => navigate("/plans?type=workout")}>
                    View Packages
                  </Button>
                </Card>
              ) : allClassesDone ? (
                <p className="text-brand-blue/70 mb-12">
                  That's all for today — {finishedToday} class
                  {finishedToday === 1 ? "" : "es"} done. See you tomorrow!
                </p>
              ) : classesToShow.length === 0 ? (
                <p className="text-brand-blue/70 mb-12">
                  No classes scheduled for today.
                </p>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    {classesToShow.map(renderClassCard)}
                  </div>
                  <p className="text-brand-blue/50 text-xs mb-12">
                    {finishedToday > 0
                      ? `${finishedToday} class${finishedToday === 1 ? "" : "es"} already finished earlier today.`
                      : ""}
                  </p>
                </>
              )}

              {/* Weekly session recordings ("Recorded Gallery" in admin),
                  separate from the Recorded Content below */}
              <h2
                id="weekly-recordings"
                className="font-display text-lg text-brand-blue mb-4 scroll-mt-24"
              >
                WEEKLY RECORDINGS
              </h2>
              {recordedGallery.length === 0 ? (
                <p className="text-brand-blue/70 mb-12">
                  No recordings yet — check back after this week's classes.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {recordedGallery.map((item) => (
                    <Card key={item._id}>
                      <div className="aspect-video mb-3 rounded-lg overflow-hidden bg-brand-blue-pale">
                        <YouTubeFacade
                          link={item.youtube_link}
                          title={item.title}
                          className="w-full h-full"
                        />
                      </div>
                      <h3 className="font-display text-brand-blue text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-brand-blue/50 text-xs">
                        Added {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Today's Log — open to every client, active or not, and
              regardless of purchased service (steps/water tracking isn't
              tied to a package). */}
          <h2
            id="daily-log"
            className="font-display text-lg text-brand-blue mb-4"
          >
            TODAY'S LOG
          </h2>
          <Card className="max-w-md mb-12">
            <form onSubmit={handleSaveDailyLog} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1 text-sm text-brand-blue/60 mb-1">
                    <Footprints size={14} /> Steps
                  </label>
                  <input
                    type="number"
                    value={dailySteps}
                    onChange={(e) => setDailySteps(e.target.value)}
                    className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-sm text-brand-blue/60 mb-1">
                    <Droplet size={14} /> Water (liters)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={dailyWater}
                    onChange={(e) => setDailyWater(e.target.value)}
                    className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>
              </div>
              {dailyLogMessage && (
                <p className="text-brand-blue text-sm">{dailyLogMessage}</p>
              )}
              <Button type="submit">Save Today's Log</Button>
            </form>
          </Card>

          {/* Day 1 Onboarding — shown once for new dietplan clients, right
              above the weekly check-in: both go to the dietitian. */}
          {hasDietplan && !client?.onboarding_completed && (
            <>
              <h2
                id="onboarding-form"
                className="font-display text-lg text-brand-blue mb-2 mt-12 scroll-mt-24"
              >
                DAY 1 — ONBOARDING FORM
              </h2>
              <p className="text-brand-blue/70 text-sm mb-6">
                Welcome! Fill this in once to help us personalize your plan —
                nothing here is saved on our servers. Save the image and send it
                to us on WhatsApp.
              </p>

              <AnimatePresence mode="wait">
                {!onboardingImageGenerated ? (
                  <motion.div
                    key="onboarding-form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="max-w-xl mb-12">
                      <form
                        onSubmit={handleOnboardingSubmit}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                          {/* Date fields show no placeholder, so it gets a label. */}
                          <label className="block">
                            <span className="block text-xs text-brand-blue/70 mb-1">
                              Starting date
                            </span>
                            <input
                              type="date"
                              name="starting_date"
                              value={onboardingForm.starting_date}
                              onChange={handleOnboardingChange}
                              required
                              className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                            />
                          </label>
                          <input
                            type="text"
                            name="full_name"
                            placeholder="Full Name"
                            value={onboardingForm.full_name}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="country"
                            placeholder="Country / Location"
                            value={onboardingForm.country}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="preferred_language"
                            placeholder="Preferred Language"
                            value={onboardingForm.preferred_language}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            name="current_weight"
                            placeholder="Weight (kg/lbs)"
                            value={onboardingForm.current_weight}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={onboardingForm.age}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="height"
                            placeholder="Height"
                            value={onboardingForm.height}
                            onChange={handleOnboardingChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <select
                          name="dietary_preference"
                          value={onboardingForm.dietary_preference}
                          onChange={handleOnboardingChange}
                          required
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        >
                          <option value="">Dietary Preference</option>
                          <option value="Veg">Veg</option>
                          <option value="Non-Veg">Non-Veg</option>
                          <option value="Vegan">Vegan</option>
                          <option value="Eggitarian">Eggitarian</option>
                        </select>

                        <input
                          type="text"
                          name="medical_issues"
                          placeholder="Medical Issues (e.g. PCOS)"
                          value={onboardingForm.medical_issues}
                          onChange={handleOnboardingChange}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <input
                          type="text"
                          name="food_allergies"
                          placeholder="Food Allergies / Intolerances"
                          value={onboardingForm.food_allergies}
                          onChange={handleOnboardingChange}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <p className="text-sm text-brand-blue/60 pt-2">
                          Lifestyle Details
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="smoking_habit"
                            placeholder="Smoking Habit"
                            value={onboardingForm.smoking_habit}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="disability"
                            placeholder="Disability (if any)"
                            value={onboardingForm.disability}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="marital_status"
                            placeholder="Marital Status"
                            value={onboardingForm.marital_status}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="occupation"
                            placeholder="Occupation / Daily Routine"
                            value={onboardingForm.occupation}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <input
                          type="text"
                          name="kids"
                          placeholder="Kids (Number/Ages, if applicable)"
                          value={onboardingForm.kids}
                          onChange={handleOnboardingChange}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <p className="text-sm text-brand-blue/60 pt-2">
                          Body Measurements (provide within 1-2 days, in
                          inches/cm)
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="measurement_shoulders"
                            placeholder="Shoulders"
                            value={onboardingForm.measurement_shoulders}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="measurement_chest"
                            placeholder="Chest"
                            value={onboardingForm.measurement_chest}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="measurement_arms"
                            placeholder="Arms / Biceps"
                            value={onboardingForm.measurement_arms}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="measurement_waist"
                            placeholder="Waist (narrowest point)"
                            value={onboardingForm.measurement_waist}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="measurement_abdomen"
                            placeholder="Abdomen (at belly button)"
                            value={onboardingForm.measurement_abdomen}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="measurement_hips"
                            placeholder="Hips (widest point)"
                            value={onboardingForm.measurement_hips}
                            onChange={handleOnboardingChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <input
                          type="text"
                          name="measurement_thighs"
                          placeholder="Thighs"
                          value={onboardingForm.measurement_thighs}
                          onChange={handleOnboardingChange}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <textarea
                          name="previous_diet"
                          placeholder="Currently following any diet plan? (If yes, please share)"
                          value={onboardingForm.previous_diet}
                          onChange={handleOnboardingChange}
                          rows={3}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <Button type="submit" className="w-full">
                          Generate Image
                        </Button>
                      </form>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="onboarding-image"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="mb-12"
                  >
                    <div
                      ref={onboardingCardRef}
                      className="max-w-xl bg-white border-2 border-brand-blue rounded-2xl p-8 max-h-[600px] overflow-y-auto"
                    >
                      <h2 className="font-display text-brand-blue text-lg mb-4">
                        DAY 1 — ONBOARDING
                      </h2>
                      <div className="space-y-2 text-sm">
                        {Object.entries(onboardingForm)
                          .filter(([, value]) => value)
                          .map(([key, value]) => (
                            <p key={key}>
                              <span className="text-brand-blue/60 capitalize">
                                {key.replace(/_/g, " ")}:
                              </span>{" "}
                              <span className="text-brand-blue font-medium">
                                {value}
                              </span>
                            </p>
                          ))}
                      </div>
                      <div className="mt-6 text-xs text-brand-orange font-semibold">
                        FITNESS ZONE • Day 1 Onboarding
                      </div>
                    </div>

                    <FormImageActions
                      cardRef={onboardingCardRef}
                      fileName="day1-onboarding.png"
                      whatsappLink={dietWhatsappLink}
                      shareText="Hi! Here's my Day 1 onboarding form."
                      onSaved={recordOnboardingDone}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Weekly Progress form — dietplan clients only */}
          {hasDietplan && (
            <>
              <h2
                id="weekly-progress"
                className="font-display text-lg text-brand-blue mb-2 mt-12"
              >
                WEEKLY PROGRESS CHECK-IN
              </h2>
              <p className="text-brand-blue/70 text-sm mb-6">
                Fill this in weekly to track your progress. Only your weight
                and inch loss are saved (for your progress chart) — the rest
                stays on your phone. Save the image and send it to us on
                WhatsApp.
              </p>
              <ProgressChart
                className="mb-6 max-w-xl"
                clientId={client?._id}
                refreshKey={client?.last_progress_checkin}
              />

              <AnimatePresence mode="wait">
                {!progressImageGenerated ? (
                  <motion.div
                    key="progress-form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="max-w-xl">
                      <form
                        onSubmit={handleProgressSubmit}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="number"
                            name="starting_weight"
                            placeholder="Starting Weight (kg)"
                            value={progressForm.starting_weight}
                            onChange={handleProgressChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="number"
                            name="current_weight"
                            placeholder="Today's Weight (kg)"
                            value={progressForm.current_weight}
                            onChange={handleProgressChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>
                        <input
                          type="text"
                          name="inch_loss"
                          placeholder="Total Inch Loss This Week (if any)"
                          value={progressForm.inch_loss}
                          onChange={handleProgressChange}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <div>
                          <label className="text-sm text-brand-blue/60 mb-2 block">
                            Progress Photo (optional) or note how your clothes
                            fit
                          </label>
                          <div className="flex items-center gap-4 mb-2">
                            <label className="cursor-pointer text-sm font-semibold text-brand-orange">
                              {progressPhoto ? "Change Photo" : "Upload Photo"}
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleProgressPhotoSelect}
                                className="hidden"
                              />
                            </label>
                            {progressPhotoPreview && (
                              <img
                                src={progressPhotoPreview}
                                alt="Preview"
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                            )}
                          </div>
                          <input
                            type="text"
                            name="cloth_fit_note"
                            placeholder="How do your clothes fit this week?"
                            value={progressForm.cloth_fit_note}
                            onChange={handleProgressChange}
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            name="sleep_hours"
                            placeholder="Hours of Sleep"
                            value={progressForm.sleep_hours}
                            onChange={handleProgressChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                          <input
                            type="text"
                            name="sleep_quality"
                            placeholder="Sleep Quality"
                            value={progressForm.sleep_quality}
                            onChange={handleProgressChange}
                            required
                            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          />
                        </div>

                        <input
                          type="text"
                          name="water_intake"
                          placeholder="Water Intake (liters/day)"
                          value={progressForm.water_intake}
                          onChange={handleProgressChange}
                          required
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <textarea
                          name="energy_feedback"
                          placeholder="Energy levels, feedback, or questions"
                          value={progressForm.energy_feedback}
                          onChange={handleProgressChange}
                          rows={3}
                          className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                        />

                        <Button type="submit" className="w-full">
                          Generate Image
                        </Button>
                      </form>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="progress-image"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div
                      ref={progressCardRef}
                      className="max-w-xl bg-white border-2 border-brand-blue rounded-2xl p-8"
                    >
                      <h2 className="font-display text-brand-blue text-lg mb-4">
                        WEEKLY PROGRESS
                      </h2>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="text-brand-blue/60">
                            Starting Weight:
                          </span>{" "}
                          <span className="text-brand-blue font-medium">
                            {progressForm.starting_weight} kg
                          </span>
                        </p>
                        <p>
                          <span className="text-brand-blue/60">
                            Today's Weight:
                          </span>{" "}
                          <span className="text-brand-blue font-medium">
                            {progressForm.current_weight} kg
                          </span>
                        </p>
                        {progressForm.inch_loss && (
                          <p>
                            <span className="text-brand-blue/60">
                              Inch Loss:
                            </span>{" "}
                            <span className="text-brand-blue font-medium">
                              {progressForm.inch_loss}
                            </span>
                          </p>
                        )}
                        {progressForm.cloth_fit_note && (
                          <p>
                            <span className="text-brand-blue/60">
                              Clothes Fit:
                            </span>{" "}
                            <span className="text-brand-blue font-medium">
                              {progressForm.cloth_fit_note}
                            </span>
                          </p>
                        )}
                        <p>
                          <span className="text-brand-blue/60">Sleep:</span>{" "}
                          <span className="text-brand-blue font-medium">
                            {progressForm.sleep_hours} hrs —{" "}
                            {progressForm.sleep_quality}
                          </span>
                        </p>
                        <p>
                          <span className="text-brand-blue/60">
                            Water Intake:
                          </span>{" "}
                          <span className="text-brand-blue font-medium">
                            {progressForm.water_intake} L/day
                          </span>
                        </p>
                        {progressForm.energy_feedback && (
                          <p>
                            <span className="text-brand-blue/60">
                              Energy & Feedback:
                            </span>{" "}
                            <span className="text-brand-blue font-medium">
                              {progressForm.energy_feedback}
                            </span>
                          </p>
                        )}
                      </div>

                      {progressPhotoPreview && (
                        <img
                          src={progressPhotoPreview}
                          alt="Progress"
                          className="w-full rounded-xl mt-4 max-h-64 object-cover"
                        />
                      )}

                      <div className="mt-6 text-xs text-brand-orange font-semibold">
                        FITNESS ZONE • Weekly Progress
                      </div>
                    </div>

                    <FormImageActions
                      cardRef={progressCardRef}
                      fileName="weekly-progress.png"
                      whatsappLink={dietWhatsappLink}
                      shareText="Hi! Here's my weekly progress check-in."
                      onSaved={recordProgressCheckin}
                    >
                      <button
                        onClick={handleProgressReset}
                        className="text-sm font-semibold text-brand-blue/60 hover:text-brand-blue rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                      >
                        Start Over
                      </button>
                    </FormImageActions>

                    <p className="text-brand-blue/60 text-xs mt-4">
                      Your next check-in reminder will show up in 7 days.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Open to every client, whatever they bought. */}
          <CalculatorCard hasDietplan={hasDietplan} />

          {/* E-books and courses — after the services clients use daily.
              Clients who own none get a single line at the very bottom of
              the page instead (below). */}
          {hasLibrary && (
            <div className="mt-12">
              {/* My E-Books */}
              <h2
                id="my-ebooks"
                className="font-display text-lg text-brand-blue mb-4"
              >
                MY E-BOOKS
              </h2>
              {ebooks.length === 0 ? (
                <p className="text-brand-blue/70 mb-12">
                  No e-books purchased yet — check the E-Books page to browse.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {ebooks.map((ebook) => (
                    <Card key={ebook._id}>
                      <h3 className="font-display text-brand-blue text-sm mb-1">
                        {ebook.title}
                      </h3>
                      <p className="text-brand-blue/70 text-xs mb-4">
                        {ebook.description}
                      </p>
                      <a
                        href={ebook.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                      >
                        <Download size={14} /> Download
                      </a>
                    </Card>
                  ))}
                </div>
              )}

              {/* My Courses — paired with E-Books since the public E-Books &
              Courses page sells them the same way */}
              <h2
                id="my-courses"
                className="font-display text-lg text-brand-blue mb-4"
              >
                MY COURSES
              </h2>
              {courses.length === 0 ? (
                <p className="text-brand-blue/70 mb-12">
                  No courses purchased yet — check the E-Books & Courses page to
                  browse.
                </p>
              ) : (
                <div className="space-y-8 mb-12">
                  {courses.map((course) => (
                    <div key={course._id}>
                      <h3 className="font-display text-brand-blue text-sm mb-1">
                        {course.title}
                      </h3>
                      <p className="text-brand-blue/70 text-xs mb-4">
                        {course.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {course.lessons.map((lesson, i) => (
                          <Card key={i}>
                            <div className="aspect-video mb-3 rounded-lg overflow-hidden bg-brand-blue-pale">
                              <YouTubeFacade
                                link={lesson.youtube_link}
                                title={lesson.title}
                                className="w-full h-full"
                              />
                            </div>
                            <h4 className="font-display text-brand-blue text-sm">
                              {lesson.title}
                            </h4>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {!loading && client && (
        <>
          <h2
            id="your-review"
            className="font-display text-lg text-brand-blue mb-2 mt-12 scroll-mt-24"
          >
            YOUR REVIEW
          </h2>
          <p className="text-brand-blue/70 text-sm mb-4">
            Tell other women how Fitness Zone has helped you — approved
            reviews appear on our Success Stories page.
          </p>
          <ReviewCard client={client} classes={allUpcomingClasses} />
        </>
      )}

      {pushStatus !== "unsupported" && (
        <>
          <h2 className="font-display text-lg text-brand-blue mb-2 mt-12">
            NOTIFICATIONS
          </h2>
          <Card className="max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex shrink-0 bg-brand-blue-pale rounded-full p-2.5">
                <Bell size={18} className="text-brand-blue" />
              </div>
              <div>
                <p className="font-display text-brand-blue text-sm">
                  Class &amp; check-in reminders
                </p>
                <p className="text-brand-blue/60 text-xs">
                  {pushStatus === "granted"
                    ? "Enabled on this device"
                    : pushStatus === "denied"
                      ? "Blocked in your browser settings"
                      : "Get a nudge for today's classes and overdue check-ins"}
                </p>
              </div>
            </div>
            {pushStatus === "denied" ? (
              <p className="text-brand-blue/60 text-xs">
                Notifications are blocked for this site. Re-enable them from
                your browser's site settings, then reload this page.
              </p>
            ) : pushStatus === "granted" ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleDisableNotifications}
                disabled={pushBusy}
              >
                {pushBusy ? "Turning off..." : "Turn Off"}
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={handleEnableNotifications}
                disabled={pushBusy}
              >
                {pushBusy ? "Enabling..." : "Enable Notifications"}
              </Button>
            )}
          </Card>
        </>
      )}

      <h2 className="font-display text-lg text-brand-blue mb-2 mt-12">
        CHANGE PASSWORD
      </h2>
      <Card className="max-w-md">
        <form onSubmit={handleChangePassword} className="space-y-4">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full border border-brand-blue-pale rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          {passwordError && (
            <p className="text-red-500 text-sm">{passwordError}</p>
          )}
          {passwordMessage && (
            <p className="text-brand-blue text-sm">{passwordMessage}</p>
          )}
          <Button type="submit">Update Password</Button>
        </form>
      </Card>

      {!loading && client && !hasLibrary && (
        <>
          <h2
            id="my-ebooks"
            className="font-display text-lg text-brand-blue mb-2 mt-12"
          >
            MY E-BOOKS &amp; COURSES
          </h2>
          <p className="text-brand-blue/70 text-sm">
            Nothing purchased yet —{" "}
            <Link
              to="/ebooks"
              className="font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              browse e-books &amp; courses
            </Link>
            .
          </p>
        </>
      )}
    </div>
  );
};

export default Profile;
