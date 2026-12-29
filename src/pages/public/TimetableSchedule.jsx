import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sunrise, Sun, Sunset, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import Card from "../../components/common/Card";
import ClassTime from "../../components/common/ClassTime";
import LoadError from "../../components/common/LoadError";
import TimeZonePicker from "../../components/common/TimeZonePicker";
import { useTimeZone } from "../../context/TimeZoneContext";
import { placeName } from "../../utils/timezones";

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const dayDisplayOrder = [1, 2, 3, 4, 5, 6, 0]; // Monday first, Sunday last

// Slots are grouped by the hour they fall on in the selected timezone, so
// someone in London sees their own mornings and evenings, not Pakistan's.
const periods = [
  { key: "morning", label: "Morning", icon: Sunrise, from: 4, to: 12 },
  { key: "afternoon", label: "Afternoon", icon: Sun, from: 12, to: 17 },
  { key: "evening", label: "Evening", icon: Sunset, from: 17, to: 21 },
  { key: "night", label: "Night", icon: Moon, from: 21, to: 28 }, // 21:00–03:59
];

const periodFor = (hour) => {
  const h = hour < 4 ? hour + 24 : hour;
  return periods.find((p) => h >= p.from && h < p.to);
};

// Slots are entered in admin as Pakistan time (Asia/Karachi, a fixed UTC+5
// with no DST) — this is the real UTC instant for that wall-clock time,
// today. Converting on today's date, not a fixed one, keeps zones with
// daylight saving (UK, US) right all year instead of an hour off in summer.
const PAKISTAN_OFFSET_MS = 5 * 60 * 60 * 1000;
const slotInstant = (hour, minute) => {
  const pkt = new Date(Date.now() + PAKISTAN_OFFSET_MS);
  return new Date(
    Date.UTC(
      pkt.getUTCFullYear(),
      pkt.getUTCMonth(),
      pkt.getUTCDate(),
      hour,
      minute,
    ) - PAKISTAN_OFFSET_MS,
  );
};

const TimetableSchedule = () => {
  const [dayPlans, setDayPlans] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [pickedDay, setPickedDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // "Try again" loads once more
  // Shared with the client dashboard (TimeZoneContext): the device's zone
  // unless the visitor picked another.
  const { timeZone } = useTimeZone();
  const selectedZone = { timeZone, label: placeName(timeZone) };

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const [dayPlansRes, timeSlotsRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/day-plans/public`),
          axios.get(`${import.meta.env.VITE_API_URL}/time-slots/public`),
        ]);
        setDayPlans(dayPlansRes.data);
        setTimeSlots(timeSlotsRes.data);
      } catch (err) {
        console.error(err);
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, [attempt]);

  const retryLoad = () => {
    setLoading(true);
    setLoadFailed(false);
    setAttempt((n) => n + 1);
  };

  // Wall-clock hour/minute of a slot in the selected timezone.
  const localParts = (hour, minute) => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: selectedZone.timeZone,
    }).formatToParts(slotInstant(hour, minute));
    const get = (type) => Number(parts.find((p) => p.type === type)?.value);
    return { hour: get("hour"), minute: get("minute") };
  };

  const formatSlotTime = (hour, minute) =>
    slotInstant(hour, minute).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: selectedZone.timeZone,
    });

  const todayIndex = (() => {
    try {
      const weekday = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: selectedZone.timeZone,
      }).format(new Date());
      return dayNames.indexOf(weekday);
    } catch {
      return new Date().getDay();
    }
  })();

  // Classes differ by day (Sundays only have one or two), so the list
  // shows one day at a time — today unless the visitor picks another.
  const shownDay = pickedDay ?? todayIndex;
  const runsOn = (slot, day) =>
    (slot.days?.length ? slot.days : [0, 1, 2, 3, 4, 5, 6]).includes(day);
  const daySlots = timeSlots.filter((slot) => runsOn(slot, shownDay));

  // Ordered by the visitor's own clock (a slot can cross midnight once
  // converted), then bucketed into parts of their day.
  const slotsByPeriod = periods
    .map((period) => ({
      ...period,
      slots: daySlots
        .map((slot) => {
          const local = localParts(slot.hour, slot.minute);
          return {
            ...slot,
            local,
            sortKey: ((local.hour + 20) % 24) * 60 + local.minute,
          };
        })
        .filter((slot) => periodFor(slot.local.hour) === period)
        .sort((a, b) => a.sortKey - b.sortKey),
    }))
    .filter((period) => period.slots.length > 0);

  const recordedCount = daySlots.filter((s) => s.class_type === "recorded").length;
  const liveCount = daySlots.length - recordedCount;
  const plural = (n, word) => `${n} ${word} class${n === 1 ? "" : "es"}`;

  const weekPlans = dayDisplayOrder
    .map((dayIndex) => ({
      dayIndex,
      plan: dayPlans.find((p) => p.day_of_week === dayIndex),
    }))
    .filter((d) => d.plan);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-12 md:py-20">
      <motion.h1
        className="font-display text-3xl md:text-4xl text-brand-blue text-center mb-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        TIME SLOTS
      </motion.h1>
      <p className="text-brand-blue/70 text-center text-sm md:text-base mb-4">
        Live online workout classes for women, led by female trainers
        {timeSlots.some((s) => s.class_type === "recorded")
          ? ", plus recorded classes through the day"
          : ""}
        . The same classes run Monday to Saturday, with fewer on Sunday — join
        from your Profile once active.{" "}
        <Link
          to="/online-workout-classes"
          className="font-semibold text-brand-blue-light hover:text-brand-orange rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
        >
          About the classes
        </Link>
      </p>

      <TimeZonePicker className="mb-6 md:mb-8" />

      {loading ? (
        <p className="text-center text-brand-blue/70">Loading schedule...</p>
      ) : loadFailed ? (
        <LoadError what="the class times" onRetry={retryLoad} />
      ) : (
        <>
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <h2 className="font-display text-sm text-brand-orange tracking-wide">
              CLASS TIMES
            </h2>
            <p className="text-xs text-brand-blue/50">
              {selectedZone.label} time
            </p>
          </div>
          <div
            className="flex gap-1.5 overflow-x-auto no-scrollbar mb-3 -mx-1 px-1"
            role="tablist"
            aria-label="Day of the week"
          >
            {dayDisplayOrder.map((d) => {
              const count = timeSlots.filter((slot) => runsOn(slot, d)).length;
              const active = d === shownDay;
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPickedDay(d)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    active
                      ? "bg-brand-blue text-white border-brand-blue"
                      : "bg-white text-brand-blue border-brand-blue-pale hover:border-brand-blue"
                  }`}
                >
                  {d === todayIndex ? "Today" : dayNames[d].slice(0, 3)}
                  <span className={active ? "text-white/70" : "text-brand-blue/50"}>
                    {" "}· {count}
                  </span>
                </button>
              );
            })}
          </div>
          <Card padding="p-3.5 sm:p-5" className="mb-8 md:mb-10">
            {recordedCount > 0 && (
              <p className="text-xs text-brand-blue/70 mb-3">
                {liveCount > 0 && (
                  <span className="font-semibold text-red-600">
                    {plural(liveCount, "live")}
                  </span>
                )}
                {liveCount > 0 && " · "}
                {plural(recordedCount, "recorded")}
              </p>
            )}
            {slotsByPeriod.length === 0 ? (
              <p className="text-brand-blue/50 text-sm py-2">
                {timeSlots.length === 0
                  ? "No time slots scheduled yet."
                  : `No classes on ${dayNames[shownDay]}.`}
              </p>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {slotsByPeriod.map((period) => (
                  <div key={period.key}>
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue/60 mb-1.5">
                      <period.icon size={13} className="text-brand-orange" />
                      {period.label}
                    </p>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                      {period.slots.map((slot) => (
                        <li
                          key={slot._id}
                          className={`rounded-xl border px-2 py-2 text-center ${
                            slot.class_type === "live"
                              ? "bg-white border-red-200"
                              : "bg-brand-blue-pale/50 border-brand-blue-pale"
                          }`}
                        >
                          <p className="font-display text-sm text-brand-blue">
                            <ClassTime
                              className="justify-center"
                              time={formatSlotTime(slot.hour, slot.minute)}
                              type={slot.class_type}
                            />
                          </p>
                          <p className="text-xs text-brand-blue/70 break-words mt-0.5">
                            {slot.trainer_ref?.name ||
                              (slot.class_type === "recorded" ? "Class recording" : "—")}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <h2 className="font-display text-sm text-brand-orange tracking-wide mb-3">
            WEEKLY PLAN
          </h2>
          <Card padding="p-3 sm:p-4">
            {weekPlans.length === 0 ? (
              <p className="text-brand-blue/50 text-sm py-2 px-1">
                No weekly plan set yet.
              </p>
            ) : (
              <ul className="grid grid-cols-2 md:grid-cols-7 gap-2">
                {weekPlans.map(({ dayIndex, plan }, i) => {
                  const isToday = dayIndex === todayIndex;
                  // An odd last tile spans the row on phones instead of
                  // sitting alone next to a gap.
                  const spanLast =
                    i === weekPlans.length - 1 && weekPlans.length % 2 === 1;
                  return (
                    <li
                      key={dayIndex}
                      className={`rounded-xl px-3 py-2.5 md:px-2 md:py-3 md:text-center border ${
                        isToday
                          ? "bg-brand-blue border-brand-blue text-white"
                          : "bg-white border-brand-blue-pale text-brand-blue"
                      } ${spanLast ? "col-span-2 md:col-span-1" : ""}`}
                    >
                      <p
                        className={`flex items-center md:justify-center gap-1.5 font-display text-xs tracking-wide ${
                          isToday ? "text-brand-orange" : "text-brand-blue"
                        }`}
                      >
                        {dayNames[dayIndex].slice(0, 3).toUpperCase()}
                        {isToday && (
                          <span className="text-[9px] font-bold bg-brand-orange text-white rounded-full px-1.5 py-px">
                            TODAY
                          </span>
                        )}
                      </p>
                      <p
                        className={`text-xs leading-snug mt-0.5 ${
                          isToday ? "text-white/85" : "text-brand-blue/70"
                        }`}
                      >
                        {plan.type}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </>
      )}
    </section>
  );
};

export default TimetableSchedule;
