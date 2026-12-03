import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';
import { FloralCorner, GoldCross } from './Ornaments';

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
      className="relative bg-white overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 lg:py-20"
    >
      {/* Minimal Floral Corner Illustrations */}
      <FloralCorner className="pointer-events-none absolute top-3 left-3 w-16 h-16 sm:w-24 sm:h-24 opacity-65" />
      <FloralCorner
        flip="x"
        className="pointer-events-none absolute top-3 right-3 w-16 h-16 sm:w-24 sm:h-24 opacity-65"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 lg:gap-y-6 items-center">
          {/* Block 1: Headings & Children's Names (Top on Mobile, Top-Left on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm tracking-[0.28em] uppercase text-[#C5A46D] font-semibold mb-3">
              You Are Invited
            </p>

            <div className="flex justify-center lg:justify-start mb-4">
              <GoldCross className="w-5 h-7" />
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[0.14em] uppercase text-[#493A2A] mb-6">
              A Special Celebration
            </h1>

            {/* Decorative Matte Gold Line */}
            <div className="w-16 h-[1px] bg-[#C5A46D] mx-auto lg:mx-0 mb-6" aria-hidden="true" />

            {/* Children's Names */}
            <div className="space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.06em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.first}
              </p>
              <p className="font-script text-3xl sm:text-4xl text-[#C5A46D] leading-none py-0.5">
                &amp;
              </p>
              <p className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[0.06em] uppercase text-[#493A2A] leading-tight">
                {EVENT_DETAILS.childrenNames.second}
              </p>
            </div>
          </motion.div>

          {/* Block 2: Original Photograph (Middle on Mobile, Right Column on Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[440px] bg-white p-2.5 sm:p-3.5 border border-[#C5A46D] luxury-frame-shadow">
              {/* Inner thin matte gold hairline */}
              <div className="border border-[#D8C49D]/70 p-1.5 bg-white">
                <img
                  src={EVENT_DETAILS.heroPhoto}
                  alt="Ryan Lee Sebastian and Eshan Sebastian"
                  className="w-full h-auto max-h-[540px] object-contain mx-auto block"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          {/* Block 3: Invitation Message & CTA (Bottom on Mobile, Bottom-Left on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start text-center lg:text-left"
          >
            <p className="text-[#493A2A]/85 text-base sm:text-[1.05rem] leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 font-normal">
              &ldquo;With grateful hearts and joyful spirits, we invite you to join us as we
              celebrate a special day in the lives of our beloved children.&rdquo;
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group inline-flex items-center justify-center gap-3 rounded-sm border border-[#C5A46D] bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:border-[#493A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer"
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
