import { invitation as i } from "../data/invitation";
import { MapPin, CalendarPlus, Martini, Landmark } from "lucide-react";
import { Lotus } from "./Decor";
const stamp = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
const escape = (s) => s.replace(/[\\,;]/g, "\\$&").replace(/\r?\n/g, "\\n");
function calendar(e) {
  const start = new Date(e.dateISO);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding//Invite//EN",
    "BEGIN:VEVENT",
    "UID:" + e.id + "-" + stamp(start) + "@invitation.local",
    "DTSTAMP:" + stamp(new Date()),
    "DTSTART:" + stamp(start),
    "SUMMARY:" + escape(i.shortNames + " – " + e.title),
    "LOCATION:" + escape(e.venue + ", " + e.address),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  return (
    "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"))
  );
}
export default function EventCard({ event: e, t, lang }) {
  const Icon = e.id === "wedding" ? Landmark : Martini;
  return (
    <article className="pb-12">
      <Lotus />
      <Icon
        size={44}
        strokeWidth={1.1}
        className="mx-auto text-gold mt-8 mb-4"
      />
      <h2 className="script">{lang === "ml" ? e.ml || e.title : e.title}</h2>
      <p>
        {e.weekday} · {e.dateDisplay}
        <br />
        {e.time}
      </p>
      <p className="my-4">
        <strong className="text-olive text-2xl">{e.venue}</strong>
        <br />
        {e.address}
      </p>
      <a
        className="pill uppercase"
        href={e.mapUrl}
        target="_blank"
        rel="noreferrer"
      >
        <MapPin size={17} />
        {t.map}
      </a>
      <a
        className="flex items-center justify-center gap-2 mt-4 text-olive"
        download={e.id + ".ics"}
        href={calendar(e)}
      >
        <CalendarPlus size={18} />
        {t.calendar}
      </a>
      {e.note && <p className="italic text-maroon mt-6">{e.note}</p>}
    </article>
  );
}
