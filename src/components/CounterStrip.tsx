import { useEffect, useState } from 'react';

interface CounterStripProps {
  /** Start date in YYYY-MM-DD format (interpreted in local time at 00:00:00) */
  startDateIso: string;
}

interface ElapsedTime {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

function parseLocalStartDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1, 0, 0, 0, 0);
}

function computeElapsed(start: Date, now: Date): ElapsedTime {
  if (now.getTime() <= start.getTime()) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
  }

  let months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  let anchor = new Date(
    start.getFullYear(),
    start.getMonth() + months,
    start.getDate(),
    start.getHours(),
    start.getMinutes(),
    start.getSeconds()
  );

  // If the anchor overshot `now`, step back one full calendar month
  if (anchor.getTime() > now.getTime()) {
    months -= 1;
    anchor = new Date(
      start.getFullYear(),
      start.getMonth() + months,
      start.getDate(),
      start.getHours(),
      start.getMinutes(),
      start.getSeconds()
    );
  }

  const diffMs = Math.max(0, now.getTime() - anchor.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const totalDays = Math.floor((now.getTime() - start.getTime()) / 86400000);

  return {
    months: Math.max(0, months),
    days,
    hours,
    minutes,
    seconds,
    totalDays,
  };
}

export function CounterStrip({ startDateIso }: CounterStripProps) {
  const [elapsed, setElapsed] = useState<ElapsedTime>(() =>
    computeElapsed(parseLocalStartDate(startDateIso), new Date())
  );

  useEffect(() => {
    const startDate = parseLocalStartDate(startDateIso);
    const update = () => setElapsed(computeElapsed(startDate, new Date()));
    update();
    const timerId = window.setInterval(update, 1000);
    return () => window.clearInterval(timerId);
  }, [startDateIso]);

  const pad = (value: number) => String(value).padStart(2, '0');

  const segments = [
    { label: elapsed.months === 1 ? 'Month' : 'Months', value: String(elapsed.months) },
    { label: elapsed.days === 1 ? 'Day' : 'Days', value: String(elapsed.days) },
    { label: 'Hours', value: pad(elapsed.hours) },
    { label: 'Minutes', value: pad(elapsed.minutes) },
    { label: 'Seconds', value: pad(elapsed.seconds) },
  ];

  return (
    <div className="w-full">
      <div className="bg-[#FFFDF9]/90 border border-[#E5DBD0] rounded-2xl px-4 py-6 sm:px-8 sm:py-7 shadow-[0_14px_34px_-22px_rgba(45,36,32,0.2)]">
        <div
          className="grid grid-cols-5 divide-x divide-[#EAE1D6]"
          aria-live="polite"
          aria-label="Time together counter"
        >
          {segments.map((item) => (
            <div key={item.label} className="flex flex-col items-center justify-center px-1 sm:px-3">
              <span className="font-serif text-[clamp(1.6rem,4.4vw,2.75rem)] leading-none text-[#2D2420] tabular-nums font-medium">
                {item.value}
              </span>
              <span className="mt-2 text-[11px] sm:text-xs text-[#675850] tracking-wide whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 pt-4 border-t border-[#EFE7DC] text-center text-xs sm:text-[13px] text-[#675850]">
          Since October 19, 2026 <span aria-hidden="true" className="mx-1.5 text-[#C8B9AB]">·</span> Every single second with you has been my favorite
        </p>
      </div>
    </div>
  );
}
