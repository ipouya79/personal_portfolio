import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/common/SectionHeader'
import { AnimatedContainer } from '@/components/common/AnimatedContainer'
import { portfolioData } from '@/data/portfolio'

const strengthIcons = [
  '🏗️', '⚛️', '📘', '⚡', '♻️',
  '🏢', '🔗', '🔄', '📱', '👥',
]

export function About() {
  const { aboutDescription, strengths } = portfolioData

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/5 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="About"
          title="About Me"
          description="Get to know me better"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-start">
          <AnimatedContainer className="lg:col-span-3" direction="right">
            <div className="space-y-4 sm:space-y-5 text-muted-foreground leading-relaxed text-[15px] sm:text-[17px]">
              {aboutDescription.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </AnimatedContainer>

          <AnimatedContainer className="lg:col-span-2" direction="left" delay={0.15}>
            <div className="rounded-2xl border border-border/50 bg-card p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300">
              <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 gradient-text">Key Strengths</h3>
              <div className="space-y-2 sm:space-y-3">
                {strengths.map((strength, index) => (
                  <motion.div
                    key={strength}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-3 px-2 sm:px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <span className="text-base sm:text-lg shrink-0">{strengthIcons[index]}</span>
                    <span className="text-xs sm:text-sm font-medium">{strength}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
