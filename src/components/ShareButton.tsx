import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventDetails';

interface ShareButtonProps {
  variant?: 'outline' | 'minimal';
  className?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  variant = 'outline',
  className = '',
}) => {
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleShare = async () => {
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const textWithUrl = `${EVENT_DETAILS.shareMessage}\n\n${currentUrl}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${EVENT_DETAILS.childrenNames.combined} | Special Celebration Invitation`,
          text: EVENT_DETAILS.shareMessage,
          url: currentUrl,
        });
        setSharedFeedback(true);
        setTimeout(() => setSharedFeedback(false), 2500);
        return;
      } catch (err) {
        // If user cancelled native share, do not force WhatsApp popup
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    // WhatsApp sharing fallback
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(textWithUrl)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSharedFeedback(true);
    setTimeout(() => setSharedFeedback(false), 2500);
  };

  if (variant === 'minimal') {
    return (
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share Invitation"
        className={`inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/60 bg-white px-3 py-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#493A2A] transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer ${className}`}
      >
        {sharedFeedback ? (
          <Check className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
        ) : (
          <Share2 className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
        )}
        <span>{sharedFeedback ? 'Shared' : 'Share'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#C5A46D] bg-white px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#493A2A] transition-all duration-300 hover:bg-[#FAFAFA] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer ${className}`}
    >
      {sharedFeedback ? (
        <Check className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
      ) : (
        <Share2 className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
      )}
      <span>{sharedFeedback ? 'Ready to Share' : 'Share Invitation'}</span>
    </button>
  );
};
