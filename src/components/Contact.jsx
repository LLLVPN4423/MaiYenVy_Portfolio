import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Feather } from 'lucide-react'
import { RoyalSectionHeading, RoyalLetter, RoyalButton, CardOrnament, SparkleField, NightBackdrop } from './decor/Ornaments'

const Contact = () => {
  const reduceMotion = useReducedMotion()

  // Primary channels only — area-level location (no full street on the page)
  const config = {
    email: 'vymai7336@gmail.com',
    phone: '(+84) 766 976 223',
    phoneHref: 'tel:+84766976223',
    area: 'Dĩ An, Bình Dương',
  }

  const channels = [
    { icon: Mail, label: 'Email', value: config.email, href: `mailto:${config.email}` },
    { icon: Phone, label: 'Điện thoại', value: config.phone, href: config.phoneHref },
    { icon: MapPin, label: 'Khu vực', value: config.area, href: null },
  ]

  return (
    <section id="contact" className="relative py-28 sm:py-32 bg-midnight overflow-hidden">
      <NightBackdrop castle glass />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <RoyalSectionHeading
          eyebrow="chương cuối"
          title="Lời mời"
          subtitle="Hãy cùng viết tiếp câu chuyện"
        />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <RoyalLetter className="shadow-princess-lg text-left">
            <div className="relative px-7 py-9 sm:px-12 sm:py-11 overflow-hidden">
              <SparkleField count={4} className="opacity-20" tone="#A98242" />

              <div className="flex items-center gap-3 mb-5">
                <span className="p-2 rounded-full bg-pink/20 border border-champagne/40 text-bronze">
                  <Feather size={15} strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-2xl font-semibold text-ink">Một lá thư nhỏ</h3>
              </div>

              <p className="font-script text-3xl sm:text-4xl text-rose/85 mb-3">
                rất vui được kết nối
              </p>
              <p className="text-ink/75 leading-relaxed mb-8 max-w-lg text-[15px]">
                Dù là một dự án mới, một câu chuyện cần kể, hay đơn giản là một cuộc trò chuyện —
                tôi luôn sẵn lòng lắng nghe.
              </p>

              <ul className="space-y-0 border-t border-champagne/25">
                {channels.map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <Icon size={16} className="text-bronze mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                      <span className="min-w-0">
                        <span className="block text-[10px] tracking-[0.24em] uppercase text-rose/60 mb-1">
                          {label}
                        </span>
                        <span className="block text-ink/90 text-sm sm:text-[15px] leading-relaxed break-words">
                          {value}
                        </span>
                      </span>
                    </>
                  )
                  const rowClass =
                    'flex items-start gap-3.5 py-4 border-b border-champagne/20 transition-colors'
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          className={`${rowClass} hover:text-bronze focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/40 rounded-sm`}
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className={rowClass}>{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>

              <CardOrnament className="mt-8" />
            </div>
          </RoyalLetter>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-11"
        >
          <RoyalButton variant="gold" href={`mailto:${config.email}`} className="group">
            <Send size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            Gửi lời nhắn
          </RoyalButton>
          <p className="mt-4 text-night/40 text-xs tracking-wide">
            Email sẽ mở ứng dụng thư của bạn.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
