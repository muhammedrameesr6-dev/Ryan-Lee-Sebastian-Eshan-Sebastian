import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CalendarPlus, Clock } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { ChurchLineIcon, GoldDivider } from './Ornaments';

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent('First Holy Communion — Ryan Lee Sebastian & Eshan Sebastian')}` +
  '&dates=20261226T110000Z/20261226T150000Z' +
  `&location=${encodeURIComponent('Little Flower Church, Kammana')}` +
  `&details=${encodeURIComponent('Church Ceremony at 4:30 PM at Little Flower Church, Kammana, followed by Reception at 6:00 PM.')}`;

export const CountdownSection: React.FC = () => {
  return (
    <section
      id="event-details"
      className="bg-[#FAFAFA] py-12 sm:py-16 border-y border-[#D8C49D]/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-4xl mx-auto px-5 sm:px-8 text-center"
      >
        <p className="font-script text-3xl text-[#C5A46D] mb-1">Save the Date</p>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.12em] text-[#493A2A] mb-1.5">
          {EVENT_DETAILS.dateDisplay}
        </h2>
        <p className="text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase text-[#777777] mb-6">
          {EVENT_DETAILS.dayDisplay}
        </p>

        <GoldDivider className="mb-8" />

        {/* Event Date, Time & Venue Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto mb-8">
          <div className="bg-white rounded-2xl border border-[#D8C49D]/60 px-5 py-5 flex flex-col items-center luxury-card-shadow">
            <div className="w-11 h-11 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3">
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

          <div className="bg-white rounded-2xl border border-[#D8C49D]/60 px-5 py-5 flex flex-col items-center luxury-card-shadow">
            <div className="w-11 h-11 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3">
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

          <div className="bg-white rounded-2xl border border-[#D8C49D]/60 px-5 py-5 flex flex-col items-center luxury-card-shadow">
            <div className="w-11 h-11 rounded-full border border-[#D8C49D] flex items-center justify-center mb-3">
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

        <a
          href={GOOGLE_CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C5A46D] bg-white px-7 py-3 min-h-[48px] text-xs font-semibold tracking-[0.2em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-white hover:border-[#493A2A] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <CalendarPlus className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          <span>Add to Calendar</span>
        </a>
      </motion.div>
    </section>
  );
};
