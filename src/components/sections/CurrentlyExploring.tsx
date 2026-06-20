import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { portfolioData } from '@/data/portfolio'

const exploringIcons = ['🧠', '🏗️', '⚡', '🤖']

export function CurrentlyExploring() {
  const { currentlyExploring } = portfolioData

  if (!currentlyExploring || currentlyExploring.length === 0) return null

  return (
    <section id="exploring" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/3 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="Exploring"
          title="Currently Exploring"
          description="Technologies and concepts I'm diving into"
        />

        <div className="flex flex-wrap justify-center gap-3 sm:gap-6 max-w-3xl mx-auto px-2 sm:px-0">
          {currentlyExploring.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex items-center gap-2 sm:gap-3 rounded-2xl border border-purple-500/10 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent px-4 sm:px-6 py-3 sm:py-4 shadow-sm hover:shadow-lg hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300 cursor-default"
            >
              <span className="text-xl sm:text-2xl">{exploringIcons[index] || '🚀'}</span>
              <span className="text-sm sm:text-base font-medium">{item}</span>
              <Sparkles className="h-3 sm:h-4 w-3 sm:w-4 text-purple-400/60 ml-0.5 sm:ml-1 shrink-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
