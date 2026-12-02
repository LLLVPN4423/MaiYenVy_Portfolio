import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import {
  AntiquePhotoFrame, NightBackdrop,
  DriftingPetals, RoyalCrest, CardOrnament, RoyalButton, StorybookPage,
} from './decor/Ornaments'

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}portrait.jpg`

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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-28 w-full">
        <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] gap-12 lg:gap-16 items-center">
          {/* Portrait — warm-toned into midnight */}
          <motion.div
            initial={reduceMotion || !ready ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[20rem]"
          >
            <AntiquePhotoFrame className="shadow-princess-lg">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[0.85rem]">
                <img
                  src={PORTRAIT_SRC}
                  alt="Chân dung Mai Yến Vy"
                  className="w-full h-full object-cover scale-[1.02]"
                />
                {/* Tone blue ID backdrop toward warm midnight parchment */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,16,28,0.08) 0%, transparent 35%, rgba(40,28,18,0.22) 100%), radial-gradient(80% 70% at 50% 30%, transparent 40%, rgba(10,11,20,0.25) 100%)',
                    mixBlendMode: 'multiply',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    background: 'linear-gradient(125deg, rgba(232,212,168,0.18), transparent 45%)',
                  }}
                  aria-hidden="true"
                />
              </div>
            </AntiquePhotoFrame>
            <p className="mt-5 text-center font-script text-xl text-champagne/70 tracking-wide">
              mở trang đầu tiên
            </p>
          </motion.div>

          {/* Opening manuscript — brand-first */}
          <motion.div
            variants={fadeUp}
            initial={reduceMotion || !ready ? false : 'hidden'}
            animate={ready ? 'show' : 'hidden'}
            custom={0.12}
            className="mx-auto lg:mx-0 w-full max-w-xl"
          >
            <StorybookPage>
              <div className="relative px-7 py-11 sm:px-12 sm:py-14 text-center">
                <RoyalCrest className="mx-auto w-9 h-11 mb-7 opacity-80" />

                <motion.p
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.22}
                  className="font-sans text-[11px] tracking-[0.32em] uppercase text-bronze/65 mb-5"
                >
                  Xin chào, tôi là
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.32}
                  className="font-display text-[3.25rem] sm:text-6xl lg:text-7xl font-semibold text-ink leading-[0.95] mb-4"
                >
                  Mai Yến Vy
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.42}
                  className="font-display text-lg sm:text-xl text-bronze/85 mb-8"
                >
                  Văn hóa học &amp; Báo chí
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial={reduceMotion || !ready ? false : 'hidden'}
                  animate={ready ? 'show' : 'hidden'}
                  custom={0.52}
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
