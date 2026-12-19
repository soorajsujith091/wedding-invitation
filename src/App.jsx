import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, Share2, Music, Clock } from "lucide-react";
import { invitation as i, format, title } from "./data/invitation";
import Hero from "./components/Hero";
import Countdown, { InvitationMessage } from "./components/Countdown";
import EventCard from "./components/EventCard";
import { Gallery, PhotoBreak } from "./components/Gallery";
import { Lotus, image } from "./components/Decor";
function Reveal({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={reduce ? false : "hidden"}
      animate={reduce ? "shown" : "hidden"}
      whileInView="shown"
      viewport={{ amount: "some" }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 32, transition: { duration: 0 } },
          shown: {
            opacity: 1,
            y: 0,
            transition: {
              duration: reduce ? 0 : 1.6,
              ease: [0.22, 0.8, 0.28, 1],
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
function Timeline() {
  return i.timeline.map((item) => (
    <div key={item.time + item.label} className="my-8">
      <Clock className="mx-auto text-gold" />
      {item.icon} {item.time}
      <br />
      {item.label}
    </div>
  ));
}
function Rsvp({ t }) {
  const { whatsapp, phone } = i.contact;
  return (
    <div className="grid justify-items-center gap-4 px-6">
      <Lotus />
      <h2>{t.gift}</h2>
      <a
        className="pill"
        aria-disabled={!whatsapp}
        href={
          whatsapp
            ? "https://wa.me/" +
              whatsapp.replace(/\D/g, "") +
              "?text=" +
              encodeURIComponent(t.reply)
            : undefined
        }
      >
        <MessageCircle />
        {t.rsvp}
      </a>
      <a
        className="pill"
        aria-disabled={!phone}
        href={phone ? "tel:" + phone : undefined}
      >
        <Phone />
        {t.call}
      </a>
      {(!phone || !whatsapp) && <small>{t.missing}</small>}
    </div>
  );
}
function Footer() {
  return (
    <footer className="py-14">
      <Lotus />
      <p className="text-maroon font-script text-[8cqw] my-4">
        {i.groom} {i.join} {i.bride}
      </p>
      {i.shortNames} · {format({ year: "numeric" })}
    </footer>
  );
}
function MusicToggle({ t }) {
  const a = useRef(),
    [on, set] = useState(false);
  return (
    <>
      <audio
        ref={a}
        src={i.music}
        loop
        preload="none"
        onPlaying={() => set(true)}
        onPause={() => set(false)}
      />
      <button
        className="music"
        aria-label={t.music}
        aria-pressed={on}
        onClick={() => (on ? a.current.pause() : a.current.play())}
      >
        <Music />
      </button>
    </>
  );
}
async function share() {
  if (navigator.share)
    try {
      return await navigator.share({ title, url: location.href });
    } catch (e) {
      if (e.name === "AbortError") return;
    }
  window.open(
    "https://wa.me/?text=" + encodeURIComponent(title + " " + location.href),
    "_blank",
    "noopener",
  );
}
export default function App() {
  const [lang, set] = useState("en"),
    t = i.text[lang];
  return (
    <>
      <div
        className="back"
        style={{ backgroundImage: "url(" + image(i.images.hero) + ")" }}
      />
      <main
        lang={lang}
        className="relative max-w-[480px] mx-auto text-center font-serif text-ink bg-cream shadow-2xl"
      >
        <nav>
          <button onClick={() => set(lang === "en" ? "ml" : "en")}>
            {t.lang}
          </button>
          <button aria-label={t.share} onClick={share}>
            <Share2 size={18} />
          </button>
        </nav>
        {__MUSIC__ && <MusicToggle t={t} />}
        <Hero {...{ t, lang }} />
        <Reveal>
          <Countdown t={t} />
        </Reveal>
        <Reveal>
          <InvitationMessage {...{ t, lang }} />
        </Reveal>
        {i.events.map((event) => (
          <Reveal key={event.id}>
            <EventCard {...{ event, t, lang }} />
          </Reveal>
        ))}
        <Reveal>
          <PhotoBreak />
        </Reveal>
        {i.timeline.length > 0 && (
          <Reveal>
            <Timeline />
          </Reveal>
        )}
        <Reveal>
          <Gallery t={t} />
        </Reveal>
        <Reveal>
          <Rsvp t={t} />
        </Reveal>
        <Reveal>
          <Footer />
        </Reveal>
      </main>
    </>
  );
}
