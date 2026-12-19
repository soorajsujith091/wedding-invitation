import useCountdown from "../hooks/useCountdown";
import { date, wedding, format } from "../data/invitation";
import { Lotus } from "./Decor";
export default function Countdown({ t }) {
  const nums = useCountdown(date);
  return (
    <div id="count" className="pt-12 px-4">
      <h2>{nums ? t.count : t.married}</h2>
      {nums && (
        <div className="grid grid-cols-4 text-olive my-6">
          {nums.map((n, j) => (
            <div key={j}>
              <strong className="block text-[10cqw] leading-tight tabular-nums">
                {String(n).padStart(2, "0")}
              </strong>
              {t.units[j]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export function InvitationMessage({ t, lang }) {
  return (
    <div className="pb-12 px-4">
      <Lotus />
      <p className="mx-auto my-7 max-w-[17em]">{t.message}</p>
      <div className="day">
        <span>
          {lang === "en" ? wedding.weekday : format({ weekday: "long" }, lang)}
        </span>
        {format({ day: "numeric" })}
        <span>{format({ month: "long" }, lang)}</span>
      </div>
    </div>
  );
}
