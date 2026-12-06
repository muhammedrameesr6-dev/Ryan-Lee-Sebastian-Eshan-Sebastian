import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  GoldDivider,
  GoldenChaliceOrnament,
  GoldOutlinedCrossCluster,
  IhsMonstranceOrnament,
} from './Ornaments';
import { ShareButton } from './ShareButton';

export const ClosingSection: React.FC = () => {
  return (
    <footer className="relative bg-white py-20 sm:py-24 border-t border-[#D8C49D]/45 overflow-hidden">
      <GoldenChaliceOrnament className="pointer-events-none absolute bottom-3 left-3 w-20 h-24 sm:w-28 sm:h-32 opacity-75" />
      <IhsMonstranceOrnament className="pointer-events-none absolute bottom-3 right-3 w-20 h-24 sm:w-28 sm:h-32 opacity-75" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto px-6 sm:px-8 text-center"
      >
        <div className="flex justify-center mb-4">
          <GoldOutlinedCrossCluster className="w-28 h-24" />
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[0.06em] text-[#493A2A] mb-4">
          Your Presence Is Our Greatest Blessing
        </h2>

        <p className="text-[#493A2A]/85 text-base sm:text-lg font-normal mb-8">
          We look forward to celebrating this special day with you.
        </p>

        <GoldDivider className="mb-8" />

        <div className="mb-10">
          <p className="font-script text-3xl text-[#C5A46D] mb-1">With Love,</p>
          <p className="font-heading text-2xl sm:text-[1.7rem] font-semibold tracking-[0.05em] text-[#493A2A]">
            {EVENT_DETAILS.parentsNames}
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <ShareButton variant="outline" />
        </div>

        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#777777] px-10">
          {EVENT_DETAILS.childrenNames.combined} &bull; Holy Communion &bull; 26 December 2026
        </p>
      </motion.div>
    </footer>
  );
};
