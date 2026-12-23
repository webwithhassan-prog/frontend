// "5:30 AM / LIVE" — a class time with whether it's live or recorded.
// `type` comes from the server; without one only the time shows.
const ClassTime = ({ time, type, className = "" }) => (
  <span className={`inline-flex flex-wrap items-baseline gap-x-1 ${className}`}>
    <span className="tabular-nums whitespace-nowrap">{time}</span>
    {type === "live" && (
      <span className="whitespace-nowrap text-red-600">
        / <span className="text-[0.8em] font-bold tracking-wide">LIVE</span>
      </span>
    )}
    {type === "recorded" && (
      <span className="whitespace-nowrap text-brand-blue/60">
        / <span className="text-[0.8em] font-semibold">Recorded</span>
      </span>
    )}
  </span>
);

export default ClassTime;
