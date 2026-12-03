import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Home, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { ChurchLineIcon, FloralCorner, GoldDivider } from './Ornaments';

interface LocationCardProps {
  id: string;
  eyebrow: string;
  heading: string;
  time: string;
  venue: string;
  mapsUrl: string;
  icon: React.ReactNode;
  bgClass?: string;
}

const LocationCard: React.FC<LocationCardProps> = ({
  id,
  eyebrow,
  heading,
  time,
  venue,
  mapsUrl,
  icon,
  bgClass = 'bg-white',
}) => {
  return (
    <section id={id} className={`relative ${bgClass} py-16 sm:py-20`}>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-2xl mx-auto px-5 sm:px-8"
      >
        <div className="relative bg-white border border-[#C5A46D] p-8 sm:p-12 text-center luxury-card-shadow">
          {/* Subtle inner border */}
          <div
            className="pointer-events-none absolute inset-2.5 border border-[#D8C49D]/45"
            aria-hidden="true"
          />
          <FloralCorner className="pointer-events-none absolute top-3 left-3 w-12 h-12 opacity-45" />
          <FloralCorner
            flip="xy"
            className="pointer-events-none absolute bottom-3 right-3 w-12 h-12 opacity-45"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full border border-[#D8C49D]/70 bg-white flex items-center justify-center mb-5">
              {icon}
            </div>

            <p className="text-[11px] tracking-[0.26em] uppercase text-[#C5A46D] font-semibold mb-2">
              {eyebrow}
            </p>

            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.06em] text-[#493A2A] mb-5">
              {heading}
            </h2>

            <GoldDivider className="mb-7" />

            <div className="space-y-3 mb-8">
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
              className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#C5A46D] bg-white px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const ChurchCeremonySection: React.FC = () => (
  <LocationCard
    id="church-ceremony"
    eyebrow="Sacred Blessing"
    heading={EVENT_DETAILS.church.heading}
    time={EVENT_DETAILS.church.time}
    venue={EVENT_DETAILS.church.venueFull}
    mapsUrl={EVENT_DETAILS.church.mapsUrl}
    icon={<ChurchLineIcon className="w-7 h-7" />}
    bgClass="bg-white"
  />
);

export const ReceptionSection: React.FC = () => (
  <LocationCard
    id="reception"
    eyebrow="Joyful Gathering"
    heading={EVENT_DETAILS.reception.heading}
    time={EVENT_DETAILS.reception.time}
    venue={EVENT_DETAILS.reception.venueFull}
    mapsUrl={EVENT_DETAILS.reception.mapsUrl}
    icon={<Home className="w-6 h-6 text-[#C5A46D] stroke-[1.5]" aria-hidden="true" />}
    bgClass="bg-[#FAFAFA] border-y border-[#D8C49D]/25"
  />
);
