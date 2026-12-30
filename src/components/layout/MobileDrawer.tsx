import React, { useEffect } from 'react';
import { X, ChevronDown, Phone } from 'lucide-react';
import { NAV_LINKS, TOP_BAR_INFO } from '../../data/navLinks';
import { PageId } from '../../data/pages';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

interface MobileDrawerProps {
  open: boolean;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onClose: () => void;
  expandedId: string | null;
  onToggleExpand: (id: string) => void;
  onOpenAdvice: () => void;
  onSelectTourId: (tourId: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  open,
  activePage,
  onNavigate,
  onClose,
  expandedId,
  onToggleExpand,
  onOpenAdvice,
  onSelectTourId,
}) => {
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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 bg-primary-deep/65 transition-opacity"
      />

      <aside className="absolute right-0 top-0 bottom-0 w-[min(320px,86vw)] bg-primary-dark text-ivory border-l border-gold/25 shadow-2xl flex flex-col">
        <div className="h-[72px] px-5 flex items-center justify-between border-b border-gold/20 bg-primary-deep">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Home"
          >
            <Logo compact />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-ivory hover:bg-gold/15 hover:text-gold transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-4" aria-label="Mobile primary">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const hasDropdown = Boolean(link.dropdown?.length);
              const isExpanded = expandedId === link.id;
              const isActive = activePage === link.page;

              if (!hasDropdown) {
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      className={`w-full text-left block px-3 py-3 rounded-[10px] font-heading text-[12.5px] font-bold uppercase tracking-[0.04em] transition-colors ${
                        isActive
                          ? 'bg-gold/15 text-gold'
                          : 'text-ivory/90 hover:bg-primary hover:text-gold-light'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              }

              return (
                <li key={link.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => onToggleExpand(link.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-[10px] font-heading text-[12.5px] font-bold uppercase tracking-[0.04em] transition-colors ${
                      isActive
                        ? 'bg-gold/15 text-gold'
                        : 'text-ivory/90 hover:bg-primary hover:text-gold-light'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-gold' : 'text-gold-light/70'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <ul className="mt-1 ml-3 pl-3 border-l border-gold/30 space-y-1">
                      {link.dropdown?.map((item) => (
                        <li key={item.label}>
                          <button
                            type="button"
                            onClick={() => {
                              if (item.tourId) {
                                onSelectTourId(item.tourId);
                              } else if (item.page) {
                                onNavigate(item.page);
                              }
                              onClose();
                            }}
                            className="w-full text-left block py-2 px-2 text-[13.5px] font-medium text-ivory/80 hover:text-gold-light transition-colors"
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-5 border-t border-gold/20 space-y-3 bg-primary-deep">
          <a
            href={TOP_BAR_INFO.hotlineHref}
            className="flex items-center gap-2 text-[13px] font-medium text-ivory/90"
          >
            <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>
              Desk:{' '}
              <strong className="font-heading font-bold text-gold-light tabular-nums">
                {TOP_BAR_INFO.hotlineNumber}
              </strong>
            </span>
          </a>
          <Button
            variant="gold"
            className="w-full py-3"
            onClick={() => {
              onClose();
              onOpenAdvice();
            }}
          >
            BOOK / ENQUIRE
          </Button>
        </div>
      </aside>
    </div>
  );
};
