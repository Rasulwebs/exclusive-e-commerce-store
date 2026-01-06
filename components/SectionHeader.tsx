import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  label: string;
  title: string;
  hasTimer?: boolean;
  hasArrows?: boolean;
  targetDate?: string; // ISO date string format: "2026-12-31T23:59:59"
}

interface CountdownTimerProps {
  targetDate: string;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // Dastlabki hisoblash
    updateTimer();

    // Har soniyada yangilash
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const formatTime = (value: number): string => {
    return value.toString().padStart(2, "0");
  };

  return (
    <div className='flex gap-4 md:gap-8 items-center ml-0 md:ml-12 mt-4 md:mt-0'>
      {[
        { label: "Days", val: formatTime(timeLeft.days) },
        { label: "Hours", val: formatTime(timeLeft.hours) },
        { label: "Minutes", val: formatTime(timeLeft.minutes) },
        { label: "Seconds", val: formatTime(timeLeft.seconds) },
      ].map((item, idx, arr) => (
        <React.Fragment key={item.label}>
          <div className='flex flex-col'>
            <span className='text-xs font-semibold dark:text-zinc-400'>
              {item.label}
            </span>
            <span className='text-2xl md:text-3xl font-bold dark:text-white'>
              {item.val}
            </span>
          </div>
          {idx !== arr.length - 1 && (
            <span className='text-red-400 text-3xl font-bold mt-4'>:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  hasTimer,
  hasArrows = true,
  targetDate = "2026-12-31T23:59:59", // Default: 2026 yil 31 dekabr
}) => {
  return (
    <div className='mb-10'>
      <div className='flex items-center gap-4 mb-4'>
        <div className='w-5 h-10 bg-red-500 rounded' />
        <span className='text-red-500 font-semibold'>{label}</span>
      </div>
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-6'>
        <div className='flex flex-col md:flex-row md:items-end'>
          <h2 className='text-3xl md:text-4xl font-semibold tracking-wide dark:text-white'>
            {title}
          </h2>
          {hasTimer && <CountdownTimer targetDate={targetDate} />}
        </div>
        {hasArrows && (
          <div className='flex gap-2'>
            <button className='p-2 bg-zinc-100 dark:bg-zinc-900 dark:text-white rounded-full hover:bg-zinc-200 transition-colors'>
              <ArrowLeft className='w-5 h-5' />
            </button>
            <button className='p-2 bg-zinc-100 dark:bg-zinc-900 dark:text-white rounded-full hover:bg-zinc-200 transition-colors'>
              <ArrowRight className='w-5 h-5' />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;
