import { useState, useEffect } from "react";
import type { BgCardConfig } from "../Sidebar.types";

function formatTimeLeft(ms: number): string {
  const seconds = Math.ceil(ms / 1000);
  if (seconds >= 60) {
    const minutes = Math.ceil(seconds / 60);
    return `${minutes} minute${minutes > 1 ? "s" : ""} left`;
  }
  return `${seconds}s left`;
}

export const BgCard = ({
  img,
  isDefault,
  loadingEndDateTime,
}: BgCardConfig) => {
  const [startTime] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());

  const isLoading = loadingEndDateTime > now;

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [isLoading]);

  const duration = loadingEndDateTime - startTime;
  const timeLeft = Math.max(0, loadingEndDateTime - now);
  const percentage = Math.min(
    100,
    Math.round(((now - startTime) / duration) * 100)
  );

  const radius = 30.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percentage / 100);

  return (
    <div
      className={`relative shrink-0 overflow-hidden w-[112px] h-[198px] ${
        isDefault ? "rounded-[16px] border-2 border-black" : "rounded-[12px]"
      }`}
    >
      {isLoading ? (
        <>
          <div className="w-full h-full bg-black" />
          <div className="absolute inset-0">
            <div className="absolute left-[23px] top-[66px] w-[65px] h-[65px]">
              <svg width="65" height="65" viewBox="0 0 65 65">
                <circle
                  cx="32.5"
                  cy="32.5"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="3"
                />
                <circle
                  cx="32.5"
                  cy="32.5"
                  r={radius}
                  fill="none"
                  stroke="#5BF0A5"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 32.5 32.5)"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-white text-[14px] font-medium leading-[1em] translate-x-[1px] translate-y-[4px]">
                {percentage}%
              </span>
            </div>
            <span className="absolute left-[24px] top-[173px] w-[64px] text-white text-[12px] font-semibold leading-[1em] text-center">
              {formatTimeLeft(timeLeft)}
            </span>
          </div>
        </>
      ) : (
        <>
          <img
            src={img}
            alt="background"
            className="w-full h-full object-cover"
          />
          {isDefault && (
            <div className="absolute top-[6px] left-[6px] flex items-center gap-1.5 rounded-[5px] bg-white px-1 py-1 border border-black/5 backdrop-blur-[15px] leading-none">
              <span className="text-[10px] font-bold uppercase leading-[1em] text-[#404040]">
                Default
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
