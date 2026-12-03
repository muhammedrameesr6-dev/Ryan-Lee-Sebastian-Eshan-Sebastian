import React from 'react';
import { motion } from 'framer-motion';
import { EVENT_DETAILS } from '../data/eventDetails';
import { FloralCorner, GoldDivider } from './Ornaments';

export const InvitationMessageSection: React.FC = () => {
  return (
    <section
      id="invitation-message"
      className="relative bg-white py-20 sm:py-24 lg:py-28 border-t border-[#FAFAFA]"
    >
      <FloralCorner
        flip="y"
        className="pointer-events-none absolute bottom-4 left-4 w-14 h-14 sm:w-20 sm:h-20 opacity-45"
      />
      <FloralCorner
        flip="xy"
        className="pointer-events-none absolute bottom-4 right-4 w-14 h-14 sm:w-20 sm:h-20 opacity-45"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="max-w-3xl mx-auto px-6 sm:px-8 text-center"
      >
        <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] mb-2">
          With Grateful Hearts
        </p>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[0.08em] text-[#493A2A] mb-6">
          Together With Our Family
        </h2>

        <GoldDivider className="mb-10" />

        <div className="space-y-6 text-[#493A2A]/85 text-base sm:text-lg leading-relaxed font-normal">
          <p>
            With grateful hearts and joyful spirits, we invite you to join us as we celebrate a
            special day in the lives of our beloved children,{' '}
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

        <div className="mt-12 pt-8 border-t border-[#D8C49D]/40 max-w-md mx-auto">
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#C5A46D] font-semibold mb-2">
            Hosted By Parents
          </p>
          <p className="font-heading text-2xl sm:text-[1.65rem] font-semibold tracking-[0.05em] text-[#493A2A]">
            {EVENT_DETAILS.parentsNames}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
