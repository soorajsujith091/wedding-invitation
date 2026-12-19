import { invitation as i, format } from "../data/invitation";
import { image, Lotus, TornEdge } from "./Decor";
import { ChevronsDown } from "lucide-react";
export default function Hero({ t, lang }) {
  return (
    <header>
      <img className="art" src={image(i.images.stationery)} alt="" />
      <img
        className="portrait"
        src={image(i.images.hero)}
        fetchPriority="high"
        alt={i.images.heroAlt}
      />
      {[5, 91, 15, 85, 61].map((left, j) => (
        <i key={j} style={{ left: left + "%", animationDelay: -j * 3 + "s" }} />
      ))}
      <div className="om">{i.symbol}</div>
      <p className="save">{t.save}</p>
      <p className="tag">{t.tagline || i.tagline}</p>
      <h1 className="font-script text-maroon">
        <span>{i.groom}</span>
        <span className="join">{i.join}</span>
        <span>{i.bride}</span>
      </h1>
      <div className="when">
        <Lotus />
        {format({ day: "numeric", month: "long", year: "numeric" }, lang)}
      </div>
      <a className="down" href="#count" aria-label={t.scroll}>
        <ChevronsDown />
      </a>
      <TornEdge />
    </header>
  );
}
