import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Home, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  BotanicalGarland,
  ChurchLineIcon,
  GoldDivider,
  GoldenChaliceOrnament,
  IhsMonstranceOrnament,
} from './Ornaments';

interface LocationCardProps {
  id: string;
  eyebrow: string;
  heading: string;
  time: string;
  venue: string;
  mapsUrl: string;
  icon: React.ReactNode;
  sacredAccents?: boolean;
}

const LocationCard: React.FC<LocationCardProps> = ({
  id,
  eyebrow,
  heading,
  time,
  venue,
  mapsUrl,
  icon,
  sacredAccents = false,
}) => {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className="relative bg-white border border-[#C5A46D]/75 rounded-t-[130px] sm:rounded-t-[180px] rounded-b-3xl pt-12 pb-9 px-5 sm:pt-14 sm:pb-10 sm:px-8 text-center luxury-card-shadow overflow-hidden flex flex-col justify-between"
    >
      <div
        className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-t-[122px] sm:rounded-t-[172px] rounded-b-2xl border border-[#D8C49D]/55"
        aria-hidden="true"
      />

      {sacredAccents ? (
        <>
          <GoldenChaliceOrnament className="pointer-events-none absolute bottom-1.5 left-1.5 w-14 h-16 sm:w-18 sm:h-22 opacity-75" />
          <IhsMonstranceOrnament className="pointer-events-none absolute bottom-1.5 right-1.5 w-14 h-16 sm:w-18 sm:h-22 opacity-75" />
        </>
      ) : (
        <>
          <BotanicalGarland
            flip="y"
            className="pointer-events-none absolute bottom-1.5 left-1.5 w-16 h-16 sm:w-20 sm:h-20 opacity-50"
          />
          <BotanicalGarland
            flip="xy"
            className="pointer-events-none absolute bottom-1.5 right-1.5 w-16 h-16 sm:w-20 sm:h-20 opacity-50"
          />
        </>
      )}

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full border border-[#C5A46D] bg-white flex items-center justify-center mb-4 shadow-xs">
          {icon}
        </div>

        <p className="font-script text-2xl sm:text-3xl text-[#C5A46D] mb-1">
          {eyebrow}
        </p>

        <h2 className="font-heading text-3xl font-semibold tracking-[0.06em] text-[#493A2A] mb-4">
          {heading}
        </h2>

        <GoldDivider className="mb-6" />

        <div className="space-y-2.5 mb-7">
          <div className="flex items-center justify-center gap-2 text-[#493A2A]">
            <Clock className="w-4 h-4 text-[#C5A46D] stroke-[1.8]" aria-hidden="true" />
            <span className="text-base sm:text-lg tracking-[0.08em] font-semibold">
              {time}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#777777]">
            <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 stroke-[1.8]" aria-hidden="true" />
            <span className="text-base sm:text-lg font-medium text-[#493A2A]">{venue}</span>
          </div>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C5A46D] bg-white px-7 py-3 min-h-[44px] text-xs font-semibold tracking-[0.2em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
};

export const EventLocationsSection: React.FC = () => (
  <section className="bg-white py-12 sm:py-16">
    <div className="max-w-5xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
      <LocationCard
        id="church-ceremony"
        eyebrow="Sacred Blessing"
        heading={EVENT_DETAILS.church.heading}
        time={EVENT_DETAILS.church.time}
        venue={EVENT_DETAILS.church.venueFull}
        mapsUrl={EVENT_DETAILS.church.mapsUrl}
        icon={<ChurchLineIcon className="w-7 h-7" />}
        sacredAccents
      />
      <LocationCard
        id="reception"
        eyebrow="Joyful Gathering"
        heading={EVENT_DETAILS.reception.heading}
        time={EVENT_DETAILS.reception.time}
        venue={EVENT_DETAILS.reception.venueFull}
        mapsUrl={EVENT_DETAILS.reception.mapsUrl}
        icon={<Home className="w-6 h-6 text-[#C5A46D] stroke-[1.7]" aria-hidden="true" />}
      />
    </div>
  </section>
);
