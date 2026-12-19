import { useState, useRef } from "react";
import { invitation as i } from "../data/invitation";
import { image, TornEdge } from "./Decor";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
const pics = i.images;
export function PhotoBreak() {
  const ref = useRef(null),
    { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start end", "end start"],
    }),
    progress = useSpring(scrollYProgress, { stiffness: 125, damping: 26 }),
    y = useTransform(progress, [0, 1], ["-6%", "6%"]);
  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.img
        style={{ y: useReducedMotion() ? 0 : y, scale: 1.14 }}
        className="w-full aspect-square object-cover"
        src={image(pics.break)}
        loading="lazy"
        alt={pics.breakAlt}
      />
      <TornEdge top />
      <TornEdge />
    </div>
  );
}
export function Gallery({ t }) {
  const reduced = useReducedMotion();
  const [n, set] = useState(0),
    dialog = useRef(),
    x = useRef(),
    photos = pics.gallery;
  const move = (d) => set((v) => (v + d + photos.length) % photos.length);
  if (!photos.length) return null;
  return (
    <div className="p-7 my-7">
      <h2 className="script">{t.gallery}</h2>
      <div
        className={
          photos.length === 1
            ? "grid max-w-xs mx-auto mt-5"
            : "grid grid-cols-2 gap-4 mt-5"
        }
      >
        {photos.map((file, j) => (
          <motion.button
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0 : 1.25,
              delay: reduced ? 0 : (j % 2) * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            key={j}
            onClick={() => {
              set(j);
              dialog.current.showModal();
            }}
          >
            <img
              className="arch"
              loading="lazy"
              src={image(file)}
              alt={pics.alts[j]}
            />
          </motion.button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={photos.length === 1 ? "single" : ""}
        aria-label={t.gallery}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button aria-label={t.close} onClick={() => dialog.current.close()}>
          <X />
        </button>
        <img
          key={n}
          className="max-h-[75svh] mx-auto"
          loading="lazy"
          src={image(photos[n])}
          alt={pics.alts[n]}
          onTouchStart={(e) => (x.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - x.current;
            if (Math.abs(dx) > 35) move(Math.sign(-dx));
          }}
        />
        <button aria-label={t.prev} onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label={t.next} onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </dialog>
    </div>
  );
}
