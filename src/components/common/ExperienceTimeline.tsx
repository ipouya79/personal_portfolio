import { motion } from 'framer-motion'
import { Calendar, Briefcase, Award } from 'lucide-react'
import type { Experience } from '@/types/portfolio'

interface ExperienceTimelineProps {
  experiences: Experience[]
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/40 via-purple-500/20 to-transparent hidden sm:block" />
      <div className="space-y-6 sm:space-y-8 md:space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative pl-0 sm:pl-16 md:pl-20"
          >
            <div className="absolute left-[18px] md:left-6 top-6 hidden sm:flex items-center justify-center w-[18px] md:w-5 h-[18px] md:h-5">
              <div className="w-[18px] md:w-5 h-[18px] md:h-5 rounded-full bg-purple-500 ring-[4px] sm:ring-[6px] ring-background shadow-lg shadow-purple-500/20" />
            </div>

            <div className="group relative rounded-2xl border border-border/50 bg-card p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/20 transition-all duration-500">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center border border-purple-500/10 shrink-0">
                      <Briefcase className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold truncate">{exp.company}</h3>
                      <p className="text-xs sm:text-sm font-medium text-purple-400">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground bg-secondary rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 w-fit">
                    <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {exp.period}
                  </div>
                </div>

                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="mb-3 sm:mb-4 space-y-1.5 sm:space-y-2">
                    {exp.achievements.map((achievement) => (
                      <div key={achievement} className="flex items-start gap-2 text-xs sm:text-sm">
                        <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-foreground/90 font-medium">{achievement}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-border/50 pt-3 sm:pt-4">
                  <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-3">
                    Key Responsibilities
                  </p>
                  <ul className="space-y-1.5 sm:space-y-2.5">
                    {exp.responsibilities.map((resp) => (
                      <li key={resp} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2 sm:gap-3">
                        <span className="mt-1.5 sm:mt-2 h-1 sm:h-1.5 w-1 sm:w-1.5 shrink-0 rounded-full bg-purple-400/60" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
