import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { ChurchLineIcon, GoldDivider } from './Ornaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const TARGET_MS = new Date(EVENT_DETAILS.targetIsoIST).getTime();

function calculateTimeLeft(): TimeLeft {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="event-countdown"
      className="bg-[#FAFAFA] py-20 sm:py-24 border-y border-[#D8C49D]/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
      >
        <p className="text-xs tracking-[0.28em] uppercase text-[#C5A46D] font-semibold mb-3">
          Save The Date
        </p>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.12em] text-[#493A2A] mb-2">
          {EVENT_DETAILS.dateDisplay}
        </h2>
        <p className="text-xs sm:text-sm font-medium tracking-[0.32em] uppercase text-[#777777] mb-8">
          {EVENT_DETAILS.dayDisplay}
        </p>

        <GoldDivider className="mb-10" />

        {/* Key Event Highlights with Matte Gold Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-14">
          <div className="bg-white border border-[#D8C49D]/60 px-5 py-6 flex flex-col items-center">
            <Calendar className="w-6 h-6 text-[#C5A46D] mb-3 stroke-[1.6]" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-medium mb-1">Date</p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em]">
              26 December 2026
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">Saturday</p>
          </div>

          <div className="bg-white border border-[#D8C49D]/60 px-5 py-6 flex flex-col items-center">
            <Clock className="w-6 h-6 text-[#C5A46D] mb-3 stroke-[1.6]" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-medium mb-1">Time</p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em]">
              {EVENT_DETAILS.church.time}
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">IST</p>
          </div>

          <div className="bg-white border border-[#D8C49D]/60 px-5 py-6 flex flex-col items-center">
            <ChurchLineIcon className="w-7 h-7 mb-2.5" />
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-medium mb-1">Venue</p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em] uppercase">
              {EVENT_DETAILS.church.venueName}
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">{EVENT_DETAILS.church.venueLocation}</p>
          </div>
        </div>

        {/* Live Countdown Timer */}
        {timeLeft.isPast ? (
          <div className="inline-block bg-white border border-[#C5A46D] px-10 py-6 luxury-card-shadow">
            <p className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.08em] text-[#493A2A]">
              Today We Celebrate!
            </p>
          </div>
        ) : (
          <div
            aria-label="Countdown to celebration"
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="bg-white border border-[#C5A46D]/55 py-5 px-3 luxury-card-shadow transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#493A2A] tabular-nums mb-1">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A46D]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
