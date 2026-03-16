// src/components/common/Clock.tsx
import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format: HH:MM:SS
  const formattedTime = time.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  // Get Yaoundé time (UTC+1)
  const yaoundeTime = new Date(time.toLocaleString("en-US", { timeZone: "Africa/Douala" }));
  const formattedYaounde = yaoundeTime.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="flex flex-col items-end font-display">
      <div className="text-white text-xs font-bold tracking-widest tabular-nums">
        YAOUNDÉ // {formattedYaounde}
      </div>
      <div className="text-white/20 text-[9px] tracking-[0.3em] uppercase mt-1">
        Local Time // {formattedTime}
      </div>
    </div>
  );
}
