import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import { contact } from '../content/portfolio'

/**
 * Thin HUD sheet for in-world discoveries (Mythos info panel analogue).
 * Not a remount of full classic section components.
 */
export default function InWorldDetail({ detail, onClose }) {
  return (
    <AnimatePresence>
      {detail && (
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-auto absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[min(100%,28rem)] z-20 rounded-softer border border-champagne/40 bg-[#0E101C]/94 shadow-princess-lg backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label={detail.title || 'Chi tiết'}
        >
          <header className="flex items-start justify-between gap-3 px-4 py-3 border-b border-champagne/25">
            <div className="min-w-0">
              {detail.eyebrow && (
                <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-champagne/55 mb-1">
                  {detail.eyebrow}
                </p>
              )}
              <h2 className="font-display text-xl text-champagne leading-snug truncate">
                {detail.title}
              </h2>
              {detail.subtitle && (
                <p className="text-night/60 text-sm mt-0.5">{detail.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full border border-champagne/30 text-champagne/80 hover:bg-royal/60"
              aria-label="Đóng"
            >
              <X size={16} />
            </button>
          </header>

          <div className="px-4 py-3 max-h-[48vh] overflow-y-auto text-sm text-night/80 leading-relaxed space-y-3">
            {detail.image && (
              <img
                src={detail.image}
                alt={detail.title || ''}
                className="w-full h-40 object-cover rounded-royal border border-champagne/20"
              />
            )}
            {detail.body?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {detail.list && (
              <ul className="space-y-2 list-disc pl-4">
                {detail.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
            {detail.tags && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {detail.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full border border-champagne/30 text-[10px] tracking-wide text-champagne/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            {(detail.kind === 'contact' || detail.eyebrow === 'Email' || detail.eyebrow === 'Điện thoại') && (
              <ul className="space-y-2 pt-1 border-t border-champagne/20">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-champagne hover:underline"
                  >
                    <Mail size={14} /> {contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-2 text-champagne hover:underline"
                  >
                    <Phone size={14} /> {contact.phone}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-night/70">
                  <MapPin size={14} /> {contact.area}
                </li>
              </ul>
            )}
            {detail.href && (
              <a
                href={detail.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-champagne text-xs tracking-[0.14em] uppercase"
              >
                <ExternalLink size={12} /> Mở liên kết
              </a>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
