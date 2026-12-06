import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  BotanicalGarland,
  CornerBracket,
  GoldDivider,
  GoldenChaliceOrnament,
  GoldOutlinedCrossCluster,
  IhsMonstranceOrnament,
} from './Ornaments';

export const HeroSection: React.FC = () => {
  const handleOpenInvitation = () => {
    const target = document.getElementById('invitation-message');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-white py-6 sm:py-10 lg:py-12 px-3 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Luxury Letterpress Outer Frame */}
      <div className="relative max-w-6xl mx-auto border border-[#D8C49D]/80 bg-white px-5 py-10 sm:px-12 sm:py-12 lg:px-20 lg:py-14 luxury-card-shadow">
        {/* Inner Hairline Border */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-[#C5A46D]/40"
          aria-hidden="true"
        />

        {/* Architectural Corner Brackets */}
        <CornerBracket
          position="tl"
          className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 w-6 h-6 sm:w-7 sm:h-7"
        />
        <CornerBracket
          position="tr"
          className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7"
        />
        <CornerBracket
          position="bl"
          className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 w-6 h-6 sm:w-7 sm:h-7"
        />
        <CornerBracket
          position="br"
          className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7"
        />

        {/* Botanical White Lily, Rose & Eucalyptus Garlands */}
        <BotanicalGarland className="pointer-events-none absolute top-3 left-3 w-20 h-20 sm:w-28 sm:h-28 opacity-70" />
        <BotanicalGarland
          flip="x"
          className="pointer-events-none absolute top-3 right-3 w-20 h-20 sm:w-28 sm:h-28 opacity-70"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 lg:gap-y-5 items-center">
          {/* Block 1: Top Gold-Outlined Cross Cluster, Headings & Children's Names */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#C5A46D] font-semibold mb-2">
              You Are Invited
            </p>

            {/* Reference-inspired Gold-Outlined White Cross over Floral Cluster */}
            <div className="flex justify-center lg:justify-start mb-1">
              <GoldOutlinedCrossCluster className="w-28 h-24 sm:w-32 sm:h-28" />
            </div>

            <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] leading-none mb-1">
              Celebrating the
            </p>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[0.14em] uppercase text-[#493A2A] mb-4">
              {EVENT_DETAILS.occasionTitle}
            </h1>

            <GoldDivider className="mb-5 lg:mx-0" />

            {/* Children's Names */}
            <div className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[0.06em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.first}
              </p>
              <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] leading-none py-0.5">
                &amp;
              </p>
              <p className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[0.06em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.second}
              </p>
            </div>

            {/* Crisp Date Pill */}
            <div className="mt-5 inline-flex items-center gap-2.5 border border-[#D8C49D] bg-[#FAFAFA] px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#493A2A]">
              <span>26 Dec 2026</span>
              <span className="text-[#C5A46D]">&bull;</span>
              <span>4:30 PM</span>
            </div>
          </motion.div>

          {/* Block 2: Original Photograph flanked at bottom by Golden Chalice & IHS Monstrance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[435px]">
              {/* Subtle Double Matte Gold Arch Crown */}
              <svg
                viewBox="0 0 320 44"
                fill="none"
                className="w-4/5 mx-auto block -mb-[1px]"
                aria-hidden="true"
              >
                <path
                  d="M20 44C45 14 98 4 160 4C222 4 275 14 300 44"
                  stroke="#C5A46D"
                  strokeWidth="1.4"
                />
                <path
                  d="M34 44C57 20 104 11 160 11C216 11 263 20 286 44"
                  stroke="#D8C49D"
                  strokeWidth="1"
                />
                <path d="M160 16V28M154 22H166" stroke="#C5A46D" strokeWidth="1.3" strokeLinecap="round" />
              </svg>

              {/* Triple-layered museum mat rectangular frame */}
              <div className="relative bg-white p-3 sm:p-4 border border-[#C5A46D] luxury-frame-shadow">
                <CornerBracket
                  position="tl"
                  className="pointer-events-none absolute top-1.5 left-1.5 w-4 h-4"
                />
                <CornerBracket
                  position="tr"
                  className="pointer-events-none absolute top-1.5 right-1.5 w-4 h-4"
                />
                <CornerBracket
                  position="bl"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 w-4 h-4"
                />
                <CornerBracket
                  position="br"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 w-4 h-4"
                />

                <div className="border border-[#D8C49D]/80 p-1.5 bg-white">
                  <img
                    src={EVENT_DETAILS.heroPhoto}
                    alt="Ryan Lee Sebastian and Eshan Sebastian"
                    className="w-full h-auto max-h-[540px] object-contain mx-auto block"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Reference-inspired Golden Chalice (bottom-left) & IHS Monstrance (bottom-right) */}
              <GoldenChaliceOrnament className="pointer-events-none absolute -bottom-5 -left-4 sm:-left-9 w-20 h-24 sm:w-24 sm:h-28 drop-shadow-xs" />
              <IhsMonstranceOrnament className="pointer-events-none absolute -bottom-5 -right-4 sm:-right-9 w-20 h-24 sm:w-24 sm:h-28 drop-shadow-xs" />
            </div>
          </motion.div>

          {/* Block 3: Invitation Message & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start text-center lg:text-left pt-2 sm:pt-0"
          >
            <p className="text-[#493A2A]/85 text-base sm:text-[1.05rem] leading-relaxed max-w-lg mx-auto lg:mx-0 mb-7 font-normal">
              &ldquo;With grateful hearts and joyful spirits, we invite you to join us as we
              celebrate a special day in the lives of our beloved children.&rdquo;
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group inline-flex items-center justify-center gap-3 rounded-sm border border-[#C5A46D] bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer"
            >
              <span>Open Invitation</span>
              <ArrowDown
                className="w-3.5 h-3.5 text-[#C5A46D] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
