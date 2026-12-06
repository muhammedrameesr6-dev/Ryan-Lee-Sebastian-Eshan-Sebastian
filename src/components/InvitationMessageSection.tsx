import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_DETAILS } from '../data/eventDetails';
import {
  BotanicalGarland,
  CornerBracket,
  GoldDivider,
  HolySpiritDove,
  MonogramCrest,
} from './Ornaments';

export const InvitationMessageSection: React.FC = () => {
  return (
    <section
      id="invitation-message"
      className="relative bg-white py-16 sm:py-24 lg:py-28 px-4 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative max-w-3xl mx-auto border border-[#D8C49D]/80 bg-white px-6 py-12 sm:px-14 sm:py-16 text-center luxury-card-shadow overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-2.5 border border-[#C5A46D]/35"
          aria-hidden="true"
        />
        <CornerBracket position="tl" className="pointer-events-none absolute top-2.5 left-2.5 w-5 h-5" />
        <CornerBracket position="tr" className="pointer-events-none absolute top-2.5 right-2.5 w-5 h-5" />
        <CornerBracket position="bl" className="pointer-events-none absolute bottom-2.5 left-2.5 w-5 h-5" />
        <CornerBracket position="br" className="pointer-events-none absolute bottom-2.5 right-2.5 w-5 h-5" />

        <BotanicalGarland className="pointer-events-none absolute top-2 left-2 w-20 h-20 sm:w-28 sm:h-28 opacity-55" />
        <BotanicalGarland
          flip="x"
          className="pointer-events-none absolute top-2 right-2 w-20 h-20 sm:w-28 sm:h-28 opacity-55"
        />
        <BotanicalGarland
          flip="y"
          className="pointer-events-none absolute bottom-2 left-2 w-20 h-20 sm:w-28 sm:h-28 opacity-55"
        />
        <BotanicalGarland
          flip="xy"
          className="pointer-events-none absolute bottom-2 right-2 w-20 h-20 sm:w-28 sm:h-28 opacity-55"
        />

        <div className="relative z-10">
          <div className="flex flex-col items-center gap-2 mb-4">
            <HolySpiritDove className="w-16 h-14" />
            <MonogramCrest className="w-20 h-20" />
          </div>

          <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] mb-2">
            With Grateful Hearts
          </p>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[0.08em] text-[#493A2A] mb-6">
            Together With Our Family
          </h2>

          <GoldDivider className="mb-9" />

          <div className="space-y-6 text-[#493A2A]/85 text-base sm:text-lg leading-relaxed font-normal max-w-2xl mx-auto">
            <p>
              With grateful hearts and joyful spirits, we invite you to join us as we celebrate the
              Holy Communion of our beloved children,{' '}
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

          <div className="mt-10 pt-8 border-t border-[#D8C49D]/50 max-w-md mx-auto">
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#C5A46D] font-semibold mb-2">
              Hosted By Parents
            </p>
            <p className="font-heading text-2xl sm:text-[1.7rem] font-semibold tracking-[0.05em] text-[#493A2A]">
              {EVENT_DETAILS.parentsNames}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
