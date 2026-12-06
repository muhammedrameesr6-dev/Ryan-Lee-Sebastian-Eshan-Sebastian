import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  BibleCandleChaliceCluster,
  GoldDivider,
  GoldOutlinedCrossCluster,
  TopFoliageCanopy,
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
      className="relative bg-white pt-16 pb-12 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24 overflow-hidden"
    >
      {/* Airy Hanging Botanical Canopy & Golden Light Speckles */}
      <TopFoliageCanopy className="pointer-events-none absolute top-0 left-0 w-full h-24 sm:h-40 lg:h-48" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-12 lg:gap-y-5 items-center">
          {/* Block 1: Headings & Children's Names */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left"
          >
            <p className="text-[11px] sm:text-sm tracking-[0.28em] uppercase text-[#C5A46D] font-semibold mb-1.5 sm:mb-2">
              You Are Invited
            </p>

            <div className="flex justify-center lg:justify-start mb-1">
              <GoldOutlinedCrossCluster className="w-24 h-20 sm:w-32 sm:h-28" />
            </div>

            <p className="font-script text-2xl sm:text-4xl text-[#C5A46D] leading-none mb-1">
              Celebrating the
            </p>

            <h1 className="font-heading text-[1.7rem] sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[0.12em] uppercase text-[#493A2A] mb-3.5 sm:mb-4 leading-tight">
              {EVENT_DETAILS.occasionTitle}
            </h1>

            <GoldDivider className="mb-4 sm:mb-5 lg:mx-0" />

            {/* Children's Names */}
            <div className="space-y-0.5 sm:space-y-1">
              <p className="font-display text-[1.55rem] sm:text-4xl lg:text-[2.55rem] font-semibold tracking-[0.05em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.first}
              </p>
              <p className="font-script text-2xl sm:text-4xl text-[#C5A46D] leading-none py-0.5">
                &amp;
              </p>
              <p className="font-display text-[1.55rem] sm:text-4xl lg:text-[2.55rem] font-semibold tracking-[0.05em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.second}
              </p>
            </div>

            <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 rounded-full border border-[#D8C49D]/80 bg-[#FAFAFA] px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#493A2A]">
              <span>26 Dec 2026</span>
              <span className="text-[#C5A46D]">&bull;</span>
              <span>4:30 PM</span>
            </div>
          </motion.div>

          {/* Block 2: Original Photograph with Soft Museum Mat & Bible/Candle/Chalice */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[420px] lg:max-w-[435px]">
              {/* Soft pure-white & thin matte gold museum mat */}
              <div className="bg-white p-2.5 sm:p-4 border border-[#C5A46D]/75 rounded-2xl luxury-frame-shadow">
                <div className="border border-[#D8C49D]/60 p-1 sm:p-1.5 rounded-xl bg-white overflow-hidden">
                  <img
                    src={EVENT_DETAILS.heroPhoto}
                    alt="Ryan Lee Sebastian and Eshan Sebastian"
                    className="w-full h-auto max-h-[410px] sm:max-h-[520px] object-contain mx-auto block rounded-lg"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Sacred Holy Bible, Rosary, Lit Candle & Chalice Cluster resting below frame */}
              <div className="-mt-5 sm:-mt-6 relative z-10 flex justify-center">
                <BibleCandleChaliceCluster className="w-48 h-32 sm:w-64 sm:h-40 drop-shadow-xs" />
              </div>
            </div>
          </motion.div>

          {/* Block 3: Invitation Message & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start text-center lg:text-left"
          >
            <p className="text-[#493A2A]/85 text-[15px] sm:text-[1.05rem] leading-relaxed max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-7 font-normal">
              &ldquo;With grateful hearts and joyful spirits, we invite you to join us as we
              celebrate a special day in the lives of our beloved children.&rdquo;
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 rounded-full border border-[#C5A46D] bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer"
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
