import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  BotanicalGarland,
  GoldDivider,
  HolySpiritDove,
  MonogramCrest,
  PrayingHandsRosary,
} from './Ornaments';

export const InvitationMessageSection: React.FC = () => {
  return (
    <section
      id="invitation-message"
      className="relative bg-white py-14 sm:py-24 lg:py-28 px-5 sm:px-8 overflow-hidden border-t border-[#FAFAFA]"
    >
      <BotanicalGarland className="pointer-events-none absolute top-3 left-2 w-16 h-16 sm:w-32 sm:h-32 opacity-35 sm:opacity-45" />
      <BotanicalGarland
        flip="x"
        className="pointer-events-none absolute top-3 right-2 w-16 h-16 sm:w-32 sm:h-32 opacity-35 sm:opacity-45"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <div className="flex items-center justify-center gap-4 mb-5">
          <HolySpiritDove className="w-14 h-12" />
          <MonogramCrest className="w-20 h-20" />
          <PrayingHandsRosary className="w-16 h-16" />
        </div>

        <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] mb-2">
          With Grateful Hearts
        </p>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[0.08em] text-[#493A2A] mb-6">
          Together With Our Family
        </h2>

        <GoldDivider className="mb-9" />

        <div className="space-y-6 text-[#493A2A]/85 text-base sm:text-lg leading-relaxed font-normal">
          <p>
            With grateful hearts and joyful spirits, we invite you to join us as we celebrate the
            First Holy Communion of our beloved children,{' '}
            <span className="text-[#493A2A] font-semibold">
              {EVENT_DETAILS.childrenNames.first}
            </span>{' '}
            and{' '}
            <span className="text-[#493A2A] font-semibold">
              {EVENT_DETAILS.childrenNames.second}
            </span>
            .
          </p>
          <p>
            Your presence, love and blessings will make this occasion even more memorable.
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-[#D8C49D]/45 max-w-md mx-auto">
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#C5A46D] font-semibold mb-2">
            Hosted By Parents
          </p>
          <p className="font-heading text-2xl sm:text-[1.7rem] font-semibold tracking-[0.05em] text-[#493A2A]">
            {EVENT_DETAILS.parentsNames}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
