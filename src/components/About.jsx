import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Users, MessageCircle, Zap, Mail, BookOpen, GraduationCap } from 'lucide-react'
import {
  RoyalSectionHeading, StorybookPage, RoyalPanel, RoyalBadge,
  CardOrnament, SparkleField, NightBackdrop, DriftingPetals,
} from './decor/Ornaments'

const About = () => {
  const reduceMotion = useReducedMotion()

  const softSkills = [
    { name: 'Làm việc nhóm', icon: Users },
    { name: 'Giao tiếp hiệu quả', icon: MessageCircle },
    { name: 'Chịu áp lực cao', icon: Zap },
  ]

  // Labels only — no invented proficiency bars
  const technicalSkills = [
    'Tiếng Anh (VSTEP B1)',
    'Tiếng Trung (Giao tiếp)',
    'Canva & Photoshop',
    'Video Edit (CapCut, Premiere)',
    'Quay chụp sự kiện',
    'Content đa kênh',
  ]

  const reveal = {
    hidden: { opacity: 0, y: 22 },
    show: (d = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, delay: d, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section id="about" className="relative py-28 sm:py-32 bg-midnight overflow-hidden">
      <NightBackdrop castle glass>
        <DriftingPetals count={2} className="opacity-20" />
      </NightBackdrop>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RoyalSectionHeading eyebrow="chương một" title="Một trang trong cuốn sách" />

        <motion.div
          variants={reveal}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          custom={0.05}
          className="mb-10"
        >
          <StorybookPage className="relative overflow-hidden">
            <SparkleField count={4} className="opacity-25" tone="#A98242" />
            <div className="relative px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
              <div className="flex items-center gap-3.5 mb-6">
                <span className="p-2.5 rounded-full bg-pink/20 border border-champagne/45 text-bronze shadow-inner">
                  <BookOpen size={17} strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-3xl font-semibold text-ink">
                  Câu chuyện của tôi
                </h3>
              </div>

              <div className="grid lg:grid-cols-[1.45fr_0.85fr] gap-8 lg:gap-12 items-start">
                <div className="space-y-5 text-ink/85 leading-[1.85] text-[15px] sm:text-base">
                  <p className="first-letter:font-display first-letter:text-5xl sm:first-letter:text-6xl first-letter:text-bronze first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85]">
                    Là sinh viên ngành Văn hóa học với niềm đam mê sâu sắc dành cho văn hóa ẩm thực
                    và bếp. Am hiểu về sự tinh tế trong việc kết hợp nguyên liệu, mong muốn ứng dụng
                    am hiểu văn hóa và sự tỉ mỉ để học hỏi, phát triển kỹ năng làm bếp trong môi
                    trường F&amp;B chuyên nghiệp.
                  </p>
                  <p>
                    Chịu áp lực cao, nhanh nhẹn, có khả năng làm việc nhóm tốt. Đang theo học song
                    song ngành Báo chí và Văn hóa học tại ĐH KHXH&amp;NV - ĐHQG HCM.
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <RoyalBadge className="!normal-case !tracking-wide !text-xs gap-2">
                      <GraduationCap size={13} strokeWidth={1.5} />
                      Báo chí · GPA 8.45/10
                    </RoyalBadge>
                    <RoyalBadge className="!normal-case !tracking-wide !text-xs gap-2">
                      <GraduationCap size={13} strokeWidth={1.5} />
                      Văn hóa học · GPA 8.36/10
                    </RoyalBadge>
                  </div>
                </div>

                <aside className="lg:border-l lg:border-champagne/30 lg:pl-10 space-y-4 pt-1">
                  <CardOrnament className="!my-0 lg:hidden" />
                  <p className="font-display italic text-2xl sm:text-[1.65rem] text-bronze/90 leading-snug">
                    "Tỉ mỉ trong từng chi tiết, đam mê trong từng công việc"
                  </p>
                  <p className="font-script text-2xl text-gold-dark/75">Mai Yến Vy</p>
                </aside>
              </div>
            </div>
          </StorybookPage>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <motion.div
            variants={reveal}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            custom={0.1}
          >
            <RoyalPanel title="Kỹ năng mềm" className="h-full">
              <ul className="px-6 py-6 sm:px-8 space-y-3.5">
                {softSkills.map((skill, index) => {
                  const Icon = skill.icon
                  return (
                    <motion.li
                      key={skill.name}
                      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.45 }}
                      className="flex items-center gap-3"
                    >
                      <span className="p-2 rounded-full bg-pink/20 border border-champagne/40 text-bronze shadow-inner flex-shrink-0">
                        <Icon size={14} strokeWidth={1.5} />
                      </span>
                      <span className="text-ink/85 text-sm font-medium">{skill.name}</span>
                    </motion.li>
                  )
                })}
              </ul>
            </RoyalPanel>
          </motion.div>

          <motion.div
            variants={reveal}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            custom={0.16}
          >
            <RoyalPanel title="Kỹ năng chuyên môn" className="h-full">
              <div className="px-6 py-6 sm:px-8 flex flex-wrap gap-2.5">
                {technicalSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-champagne/40 bg-ivory/60 text-ink/80 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </RoyalPanel>
          </motion.div>
        </div>

        <motion.p
          variants={reveal}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true }}
          custom={0.2}
          className="mt-8 text-center text-night/45 text-sm"
        >
          <a href="mailto:vymai7336@gmail.com" className="inline-flex items-center gap-2 hover:text-champagne transition-colors">
            <Mail size={14} strokeWidth={1.5} />
            vymai7336@gmail.com
          </a>
        </motion.p>
      </div>
    </section>
  )
}

export default About
