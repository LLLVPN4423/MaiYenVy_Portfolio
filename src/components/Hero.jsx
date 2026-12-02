import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import {
  AntiquePhotoFrame, NightBackdrop, DriftingPetals,
  RoyalCrest, CardOrnament, RoyalButton, StorybookPage,
} from './decor/Ornaments'

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}portrait.jpg`

const Hero = ({ introComplete = true }) => {
  const reduceMotion = useReducedMotion()
  const ready = introComplete

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (d = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, delay: d, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <NightBackdrop castle glass>
        <DriftingPetals count={2} className="opacity-20" />
      </NightBackdrop>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 w-full">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] gap-10 lg:gap-14 items-center">
          {/* Portrait — framed for midnight storybook */}
          <motion.div
            initial={reduceMotion || !ready ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[18.5rem] sm:max-w-[20rem]"
          >
            <AntiquePhotoFrame className="shadow-princess-lg">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[0.85rem]">
                <img
                  src={PORTRAIT_SRC}
                  alt="Chân dung Mai Yến Vy"
                  className="w-full h-full object-cover object-[center_20%]"
                  width={480}
                  height={640}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,16,28,0.06) 0%, transparent 40%, rgba(40,28,18,0.28) 100%)',
                    mixBlendMode: 'multiply',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    background: 'linear-gradient(125deg, rgba(232,212,168,0.22), transparent 50%)',
                  }}
                  aria-hidden="true"
                />
              </div>
            </AntiquePhotoFrame>
            <p className="mt-4 text-center font-script text-xl text-champagne/65">
              mở trang đầu tiên
            </p>
          </motion.div>

          {/* Opening parchment */}
          <motion.div
            variants={fadeUp}
            initial={reduceMotion || !ready ? false : 'hidden'}
            animate={ready ? 'show' : 'hidden'}
            custom={0.1}
            className="mx-auto lg:mx-0 w-full max-w-xl"
          >
            <StorybookPage>
              <div className="relative px-7 py-10 sm:px-11 sm:py-12 text-center lg:text-left">
                <RoyalCrest className="mx-auto lg:mx-0 w-8 h-10 mb-5 opacity-75" />

                <motion.p
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.2}
                  className="font-sans text-[11px] tracking-[0.28em] uppercase text-bronze/60 mb-3"
                >
                  Xin chào, tôi là
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.3}
                  className="font-display text-5xl sm:text-6xl font-semibold text-ink leading-[0.98] mb-3"
                >
                  Mai Yến Vy
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.4}
                  className="font-display text-lg text-bronze/80 mb-6"
                >
                  Văn hóa học &amp; Báo chí
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.5}
                >
                  <CardOrnament className="mb-5 max-w-xs mx-auto lg:mx-0" />
                  <blockquote className="max-w-md mx-auto lg:mx-0">
                    <p className="font-display italic text-lg sm:text-xl text-ink/80 leading-relaxed">
                      "Đam mê văn hóa ẩm thực, tỉ mỉ trong từng nguyên liệu"
                    </p>
                  </blockquote>
                  <CardOrnament className="mt-5 max-w-xs mx-auto lg:mx-0" />
                </motion.div>

                <div className="mt-8 flex flex-col sm:flex-row items-center lg:items-start gap-3 justify-center lg:justify-start">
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
      </div>

      {ready && (
        <motion.a
          href="#about"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-champagne/45 hover:text-champagne transition-colors z-10"
          aria-label="Cuộn xuống phần giới thiệu"
        >
          <motion.div
            animate={reduceMotion ? {} : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} strokeWidth={1.5} />
          </motion.div>
        </motion.a>
      )}
    </section>
  )
}

export default Hero
