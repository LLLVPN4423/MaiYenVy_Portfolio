import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import {
  NightBackdrop, DriftingPetals, RoyalCrest, CardOrnament, RoyalButton, StorybookPage,
} from './decor/Ornaments'

const Hero = ({ introComplete = true }) => {
  const reduceMotion = useReducedMotion()
  const ready = introComplete

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: (d = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <NightBackdrop castle glass>
        <DriftingPetals count={2} className="opacity-25" />
      </NightBackdrop>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-28 w-full">
        <motion.div
          variants={fadeUp}
          initial={reduceMotion || !ready ? false : 'hidden'}
          animate={ready ? 'show' : 'hidden'}
          custom={0.08}
          className="mx-auto w-full"
        >
          <StorybookPage>
            <div className="relative px-7 py-12 sm:px-14 sm:py-16 text-center">
              <RoyalCrest className="mx-auto w-9 h-11 mb-7 opacity-80" />

              <motion.p
                variants={fadeUp}
                initial={reduceMotion || !ready ? false : 'hidden'}
                animate={ready ? 'show' : 'hidden'}
                custom={0.18}
                className="font-sans text-[11px] tracking-[0.32em] uppercase text-bronze/65 mb-5"
              >
                Xin chào, tôi là
              </motion.p>

              <motion.h1
                variants={fadeUp}
                initial={reduceMotion || !ready ? false : 'hidden'}
                animate={ready ? 'show' : 'hidden'}
                custom={0.28}
                className="font-display text-[3.25rem] sm:text-6xl lg:text-7xl font-semibold text-ink leading-[0.95] mb-4"
              >
                Mai Yến Vy
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial={reduceMotion || !ready ? false : 'hidden'}
                animate={ready ? 'show' : 'hidden'}
                custom={0.38}
                className="font-display text-lg sm:text-xl text-bronze/85 mb-8"
              >
                Văn hóa học &amp; Báo chí
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial={reduceMotion || !ready ? false : 'hidden'}
                animate={ready ? 'show' : 'hidden'}
                custom={0.48}
              >
                <CardOrnament className="mb-6" />
                <blockquote className="max-w-md mx-auto">
                  <p className="font-display italic text-lg sm:text-xl text-ink/80 leading-relaxed">
                    "Đam mê văn hóa ẩm thực, tỉ mỉ trong từng nguyên liệu"
                  </p>
                </blockquote>
                <CardOrnament className="mt-6" />
              </motion.div>

              <div className="mt-10 flex flex-col sm:flex-row items-center gap-3.5 justify-center">
                <RoyalButton variant="gold" href="#portfolio">
                  Xem dự án
                  <ArrowDown size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </RoyalButton>
                <RoyalButton variant="parchment" href="#contact">
                  Liên hệ
                </RoyalButton>
              </div>
            </div>
          </StorybookPage>
        </motion.div>
      </div>

      {ready && (
        <motion.a
          href="#about"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-champagne/50 hover:text-champagne transition-colors z-10"
          aria-label="Cuộn xuống phần giới thiệu"
        >
          <motion.div
            animate={reduceMotion ? {} : { y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
          >
            <ArrowDown size={20} strokeWidth={1.5} />
          </motion.div>
        </motion.a>
      )}
    </section>
  )
}

export default Hero
