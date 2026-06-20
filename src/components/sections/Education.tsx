import { motion } from 'framer-motion'
import { GraduationCap, Calendar } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { portfolioData } from '@/data/portfolio'

export function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Education"
          title="Education"
          description="My academic background"
        />

        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
            >
              <div className="rounded-2xl border border-border/50 bg-card p-4 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/20 transition-all duration-300 group">
                <div className="flex items-start gap-3 sm:gap-5">
                  <div className="h-10 w-10 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center shrink-0 border border-purple-500/10">
                    <GraduationCap className="h-5 w-5 sm:h-7 sm:w-7 text-purple-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm sm:text-base md:text-lg font-bold group-hover:text-purple-400 transition-colors break-words">{edu.degree}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-1.5 break-words">{edu.institution}</p>
                    <div className="flex items-center gap-1.5 mt-2 sm:mt-3 text-xs sm:text-sm text-muted-foreground">
                      <Calendar className="h-3 sm:h-3.5 w-3 sm:w-3.5 text-purple-400 shrink-0" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
