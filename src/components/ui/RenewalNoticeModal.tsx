import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CalendarClock,
  Globe,
  Server,
  Phone,
  MessageCircle,
  Copy,
  Check,
  ShieldAlert,
} from 'lucide-react';
import { BUDDHIST_ARTWORK, LotusBlossomIcon } from './BuddhistIcons';
import {
  RENEWAL_CONFIG,
  buildRenewalWhatsAppUrl,
  formatRenewalDate,
} from '../../utils/renewalNotice';

interface RenewalNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Premium theme-matched domain & hosting renewal reminder modal.
 * Schedule date, delay, domain, and management contact are driven by VITE_RENEWAL_* env variables.
 */
export const RenewalNoticeModal: React.FC<RenewalNoticeModalProps> = ({
  open,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const formattedDate = formatRenewalDate(RENEWAL_CONFIG.noticeDate);
  const whatsappUrl = buildRenewalWhatsAppUrl(RENEWAL_CONFIG);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RENEWAL_CONFIG.contactPhoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="renewal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-primary-deep/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="renewal-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="renewal-card"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] max-h-[92vh] flex flex-col bg-ivory rounded-[20px] sm:rounded-[24px] overflow-hidden border border-gold/65 shadow-[0_34px_96px_rgba(4,40,44,0.72)]"
          >
            {/* Header */}
            <header className="relative shrink-0 overflow-hidden bg-gradient-to-br from-primary-deep via-primary-dark to-primary border-b-2 border-gold/60 text-ivory">
              <img
                src={BUDDHIST_ARTWORK.lotusGold}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-4 -bottom-2 w-[170px] sm:w-[210px] h-auto opacity-[0.14] illus-fade-wide"
              />
              <div className="relative z-10 px-5 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gold/15 border border-gold/65 inline-flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(235,195,75,0.28)]">
                    <CalendarClock className="w-5 h-5 sm:w-6 sm:h-6 text-gold" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                      Management Renewal Notice
                    </p>
                    <h2
                      id="renewal-modal-title"
                      className="font-display text-[19px] sm:text-[22px] font-bold uppercase tracking-[0.02em] text-ivory leading-tight"
                    >
                      Domain &amp; Hosting Renewal
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close renewal notice"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-deep/75 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Alert Notice */}
              <div className="bg-white rounded-[16px] border border-gold/45 shadow-card p-4 sm:p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-gold/18 border border-gold/50 inline-flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldAlert className="w-4 h-4 text-primary-dark" aria-hidden="true" />
                  </span>
                  <p className="text-[13.5px] sm:text-[14.5px] text-ink/90 leading-relaxed">
                    Your website domain and hosting renewal is due. Please renew your plan or connect with our management team to keep{' '}
                    <strong className="text-primary-dark">{RENEWAL_CONFIG.domain}</strong>{' '}
                    live without any service interruption.
                  </p>
                </div>

                {/* Domain & Due Date Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-[12px] bg-sky-soft/75 border border-line px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
                    <Globe className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-heading text-[9.5px] font-bold uppercase tracking-[0.1em] text-muted">
                        Domain
                      </p>
                      <p className="text-[13px] font-bold text-primary-deep truncate">
                        {RENEWAL_CONFIG.domain}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-sky-soft/75 border border-line px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
                    <Server className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-heading text-[9.5px] font-bold uppercase tracking-[0.1em] text-muted">
                        Renewal Date
                      </p>
                      <p className="text-[13px] font-bold text-primary-deep truncate">
                        {formattedDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Management Contact Card */}
              <div className="rounded-[16px] bg-gradient-to-r from-primary-deep to-primary-dark border border-gold/55 p-4 text-ivory flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-gold text-primary-deep font-display font-bold text-[15px] inline-flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(235,195,75,0.28)]">
                    {RENEWAL_CONFIG.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-[9.5px] font-bold uppercase tracking-[0.12em] text-gold">
                      Management Team
                    </p>
                    <p className="font-display text-[16px] sm:text-[17px] font-bold text-ivory truncate leading-snug">
                      {RENEWAL_CONFIG.contactName}
                    </p>
                    <a
                      href={RENEWAL_CONFIG.contactPhoneTel}
                      className="text-[13px] font-semibold text-gold-light hover:text-gold tabular-nums tracking-wide transition-colors"
                    >
                      {RENEWAL_CONFIG.contactPhoneDisplay}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary-deep/75 border border-gold/50 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[10px] font-bold uppercase tracking-[0.06em] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <footer className="shrink-0 bg-primary-deep border-t-2 border-gold/55 px-4 sm:px-6 py-3.5 sm:py-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="hidden sm:flex items-center gap-2 text-gold-light">
                  <LotusBlossomIcon className="w-4 h-4 text-gold shrink-0" />
                  <span className="font-script italic text-[14.5px]">
                    Quick support
                  </span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
                  <a
                    href={RENEWAL_CONFIG.contactPhoneTel}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-primary-deep/80 text-gold-light border-[1.5px] border-gold hover:bg-gold hover:text-primary-deep font-heading text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.04em] transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gold text-primary-deep hover:bg-gold-light font-heading text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.04em] shadow-[0_8px_22px_rgba(235,195,75,0.30)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span className="min-[400px]:hidden truncate">WhatsApp</span>
                    <span className="hidden min-[400px]:inline">Connect on WhatsApp</span>
                  </a>
                </div>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
