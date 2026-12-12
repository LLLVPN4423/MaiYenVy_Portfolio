import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  RoyalSectionHeading, RoyalPanel, RoyalBadge, SparkleField,
  NightBackdrop, EnchantedBeanstalk,
} from './decor/Ornaments'
import { experiences } from '../content/portfolio'

const Experience = () => {
  const reduceMotion = useReducedMotion()

  return (
    <section id="experience" className="relative py-28 sm:py-32 bg-midnight overflow-hidden">
      <NightBackdrop castle glass />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoyalSectionHeading
          eyebrow="chương hai"
          title="Kinh nghiệm"
          subtitle="Leo theo cây đậu thần — mỗi nấc là một chương đã sống"
        />

        <div className="relative">
          {/* Growing tree / beanstalk — preserve as the spine */}
          <div
            className={`absolute left-[6px] sm:left-1/2 top-0 bottom-0 w-[4.5rem] sm:w-24 -translate-x-1/2 z-0 ${
              reduceMotion ? '' : 'animate-vine-sway'
            }`}
            aria-hidden="true"
          >
            <EnchantedBeanstalk
              nodes={experiences.length}
              className="h-full w-full drop-shadow-[0_0_14px_rgba(139,196,122,0.28)]"
            />
          </div>

          <div className="relative z-[1] space-y-14 sm:space-y-16">
            {experiences.map((exp, index) => {
              const leftSide = index % 2 === 0
              return (
                <motion.div
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.65, delay: reduceMotion ? 0 : index * 0.04 }}
                  className={`relative pl-14 sm:pl-0 sm:w-[calc(50%-3rem)] ${
                    leftSide ? 'sm:mr-auto' : 'sm:ml-auto'
                  }`}
                >
                  {/* Soft branch from vine to card */}
                  <span
                    className={`pointer-events-none absolute top-10 hidden sm:block h-px w-11 ${
                      leftSide
                        ? 'right-0 translate-x-[calc(100%+0.15rem)] bg-gradient-to-r from-champagne/55 to-transparent'
                        : 'left-0 -translate-x-[calc(100%+0.15rem)] bg-gradient-to-l from-champagne/55 to-transparent'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Golden node on the vine */}
                  <span
                    className={`absolute top-8 left-[2px] sm:left-auto flex h-6 w-6 items-center justify-center ${
                      leftSide ? 'sm:-right-[3.15rem]' : 'sm:-left-[3.15rem]'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="absolute inset-0 rounded-full bg-champagne/25 blur-[5px]" />
                    <span className="relative h-3.5 w-3.5 rounded-full border border-champagne/75 bg-gradient-to-br from-champagne via-gold to-gold-dark shadow-[0_0_0_3px_rgba(10,11,20,0.9),0_0_12px_rgba(232,212,168,0.5)]" />
                  </span>

                  <div className={`mb-3 ${leftSide ? 'sm:text-right' : ''}`}>
                    <RoyalBadge night>{exp.period}</RoyalBadge>
                  </div>

                  <RoyalPanel className="hover:shadow-princess-lg transition-shadow duration-500">
                    <div className="relative px-6 py-6 sm:px-7 overflow-hidden">
                      <SparkleField count={3} className="opacity-20" tone="#A98242" />
                      <h3 className="font-display text-xl font-semibold text-ink leading-snug mb-1">
                        {exp.company}
                      </h3>
                      {exp.organization && (
                        <p className="text-bronze/70 text-xs tracking-wide mb-2">{exp.organization}</p>
                      )}
                      <p className="font-script text-lg text-rose/90 mb-4">{exp.role}</p>
                      <ul className="space-y-2.5">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2.5 text-ink/80 text-sm leading-relaxed">
                            <svg width="8" height="8" viewBox="0 0 8 8" className="mt-[6px] flex-shrink-0" aria-hidden="true">
                              <ellipse cx="4" cy="4" rx="3" ry="2.4" fill="#C6A15B" opacity="0.8" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </RoyalPanel>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
