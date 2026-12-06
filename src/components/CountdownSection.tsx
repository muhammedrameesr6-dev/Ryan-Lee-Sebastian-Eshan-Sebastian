import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CalendarPlus, Clock } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { ChurchLineIcon, CornerBracket, GoldDivider } from './Ornaments';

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

// Google Calendar deep link for 26 Dec 2026, 4:30 PM - 8:30 PM IST (11:00Z - 15:00Z)
const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent('Holy Communion — Ryan Lee Sebastian & Eshan Sebastian')}` +
  '&dates=20261226T110000Z/20261226T150000Z' +
  `&location=${encodeURIComponent('Little Flower Church, Kammana')}` +
  `&details=${encodeURIComponent('Church Ceremony at 4:30 PM at Little Flower Church, Kammana, followed by Reception at 6:00 PM.')}`;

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
      className="bg-[#FAFAFA] py-20 sm:py-24 border-y border-[#D8C49D]/40"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
      >
        <p className="font-script text-3xl text-[#C5A46D] mb-1">Save the Date</p>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.12em] text-[#493A2A] mb-2">
          {EVENT_DETAILS.dateDisplay}
        </h2>
        <p className="text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-[#777777] mb-8">
          {EVENT_DETAILS.dayDisplay}
        </p>

        <GoldDivider className="mb-10" />

        {/* Key Event Highlights with Matte Gold Icons & Luxury Card Framing */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
          <div className="relative bg-white border border-[#C5A46D]/60 px-5 py-7 flex flex-col items-center luxury-card-shadow">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-[#C5A46D]" />
            <div className="w-12 h-12 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3.5">
              <Calendar className="w-5 h-5 text-[#C5A46D] stroke-[1.7]" aria-hidden="true" />
            </div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-semibold mb-1">
              Date
            </p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em]">
              26 December 2026
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">Saturday</p>
          </div>

          <div className="relative bg-white border border-[#C5A46D]/60 px-5 py-7 flex flex-col items-center luxury-card-shadow">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-[#C5A46D]" />
            <div className="w-12 h-12 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3.5">
              <Clock className="w-5 h-5 text-[#C5A46D] stroke-[1.7]" aria-hidden="true" />
            </div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-semibold mb-1">
              Time
            </p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em]">
              {EVENT_DETAILS.church.time}
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">IST</p>
          </div>

          <div className="relative bg-white border border-[#C5A46D]/60 px-5 py-7 flex flex-col items-center luxury-card-shadow">
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-[#C5A46D]" />
            <div className="w-12 h-12 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3.5">
              <ChurchLineIcon className="w-6 h-6" />
            </div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#777777] font-semibold mb-1">
              Venue
            </p>
            <p className="font-heading text-xl font-semibold text-[#493A2A] tracking-[0.04em] uppercase">
              {EVENT_DETAILS.church.venueName}
            </p>
            <p className="text-xs font-medium text-[#777777] mt-0.5">
              {EVENT_DETAILS.church.venueLocation}
            </p>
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
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto mb-10"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative bg-white border border-[#C5A46D]/70 p-1.5 luxury-card-shadow transition-transform duration-300 hover:-translate-y-0.5"
              >
                <CornerBracket position="tl" className="pointer-events-none absolute top-1 left-1 w-3 h-3" />
                <CornerBracket position="br" className="pointer-events-none absolute bottom-1 right-1 w-3 h-3" />
                <div className="border border-[#D8C49D]/45 py-4 px-2">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#493A2A] tabular-nums mb-1">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C5A46D]">
                    {unit.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <a
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#C5A46D] bg-white px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-white hover:border-[#493A2A] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <CalendarPlus className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          <span>Add to Calendar</span>
        </a>
      </motion.div>
    </section>
  );
};
