import lotus from "../assets/decor/lotus.svg";
export const image = (file) =>
  new URL(`../assets/images/${file}`, import.meta.url).href;
export const Lotus = () => <img className="lotus" src={lotus} alt="" />;
const edge = Array.from(
  { length: 241 },
  (_, j) =>
    j * 2 +
    "," +
    (18 +
      7 * Math.sin(j / 16) +
      4 * Math.sin(j / 4) +
      3 * Math.cos(j * 21) +
      2 * Math.sin(j * 4)),
).join(" ");
export function TornEdge({ top }) {
  return (
    <svg
      className={"edge " + (top ? "top" : "")}
      viewBox="0 0 480 40"
      preserveAspectRatio="none"
      aria-hidden
    >
      <polygon points={edge + " 480,40 0,40"} />
    </svg>
  );
}
