import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Feather } from 'lucide-react'
import { RoyalSectionHeading, RoyalLetter, RoyalButton, CardOrnament, SparkleField, NightBackdrop } from './decor/Ornaments'

const Contact = () => {
  const reduceMotion = useReducedMotion()

  const config = {
    email: 'vymai7336@gmail.com',
    phone: '(+84) 766 976 223',
    phoneHref: 'tel:+84766976223',
    address: '62/37 Ngô Gia Tự, An Bình, Dĩ An, Bình Dương',
  }

  const channels = [
    { icon: Mail, label: 'Email', value: config.email, href: `mailto:${config.email}` },
    { icon: Phone, label: 'Điện thoại', value: config.phone, href: config.phoneHref },
    { icon: MapPin, label: 'Địa chỉ', value: config.address, href: null },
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
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <RoyalLetter className="shadow-royal-lg text-left">
            <div className="relative px-7 py-9 sm:px-12 sm:py-11 overflow-hidden">
              <SparkleField count={5} className="opacity-25" tone="#A98242" />

              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-royal bg-pink/20 border border-gold/40 text-bronze">
                  <Feather size={16} strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-2xl font-semibold text-ink">Một lá thư nhỏ</h3>
              </div>

              <p className="font-script text-3xl sm:text-4xl text-rose/90 mb-4">
                rất vui được kết nối
              </p>
              <p className="text-ink/75 leading-relaxed mb-9 max-w-lg">
                Dù là một dự án mới, một câu chuyện cần kể, hay đơn giản là một cuộc trò chuyện —
                tôi luôn sẵn lòng lắng nghe.
              </p>

              <ul className="space-y-0 border-t border-champagne/30">
                {channels.map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <Icon size={16} className="text-bronze mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                      <span className="min-w-0">
                        <span className="block text-[10px] tracking-[0.28em] uppercase text-rose/65 mb-1">
                          {label}
                        </span>
                        <span className="block text-ink/90 text-sm sm:text-[15px] leading-relaxed break-words">
                          {value}
                        </span>
                      </span>
                    </>
                  )
                  const rowClass =
                    'flex items-start gap-3.5 py-4 border-b border-champagne/25 transition-colors'
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className={`${rowClass} hover:text-bronze group`}>
                          {inner}
                        </a>
                      ) : (
                        <div className={rowClass}>{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>

              <CardOrnament className="mt-9" />
            </div>
          </RoyalLetter>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12"
        >
          <RoyalButton variant="gold" href={`mailto:${config.email}`} className="group">
            <Send size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            Gửi lời nhắn
          </RoyalButton>
          <p className="mt-5 text-night/45 text-xs tracking-wide">
            Email sẽ mở ứng dụng thư của bạn — không có biểu mẫu trung gian.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
