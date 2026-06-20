import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/common/SectionHeader'
import { SkillCard } from '@/components/common/SkillCard'
import { portfolioData } from '@/data/portfolio'

const techIcons: Record<string, string> = {
  'React.js': '⚛️',
  'Next.js': '▲',
  TypeScript: '📘',
  JavaScript: '🟨',
  'Tailwind CSS': '🎨',
  Redux: '🔄',
  'TanStack Query': '🔍',
  'Framer Motion': '🎬',
  Git: '📦',
  Docker: '🐳',
  'REST APIs': '🔗',
  'Node.js': '🟢',
}

export function Skills() {
  const { skills, selectedTechnologies } = portfolioData

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/3 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Skills"
          title="Technical Skills"
          description="Technologies and tools I work with"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.category}
              category={skill.category}
              items={skill.items}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-center text-base sm:text-lg font-semibold text-muted-foreground mb-6 sm:mb-8">
            Selected Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-3xl mx-auto">
            {selectedTechnologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 rounded-xl border border-border/50 bg-card px-3 sm:px-4 py-2 sm:py-3 shadow-sm hover:shadow-lg hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300 cursor-default"
              >
                <span className="text-base sm:text-lg">{techIcons[tech] || '💻'}</span>
                <span className="text-xs sm:text-sm font-medium">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
