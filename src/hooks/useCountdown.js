import { useEffect, useState } from "react";
export default function useCountdown(date) {
  const remaining = () => Math.max(0, Math.ceil((date - Date.now()) / 1000));
  const [s, set] = useState(remaining);
  useEffect(() => {
    const tick = setInterval(() => {
      const n = remaining();
      set(n);
      if (!n) clearInterval(tick);
    }, 1000);
    return () => clearInterval(tick);
  }, [date]);
  return s
    ? [
        Math.floor(s / 86400),
        Math.floor(s / 3600) % 24,
        Math.floor(s / 60) % 60,
        s % 60,
      ]
    : null;
}
