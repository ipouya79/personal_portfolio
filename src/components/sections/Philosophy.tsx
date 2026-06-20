import { motion } from 'framer-motion'
import { Code, Layers, TrendingUp, Zap, Heart } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { portfolioData } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  layers: Layers,
  'trending-up': TrendingUp,
  zap: Zap,
  heart: Heart,
}

export function Philosophy() {
  const { philosophy } = portfolioData

  if (!philosophy || philosophy.length === 0) return null

  return (
    <section id="philosophy" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/5 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="Philosophy"
          title="Development Philosophy"
          description="The principles that guide my engineering decisions"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {philosophy.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={cn(
                  'rounded-2xl border border-border/50 bg-card p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/20 transition-all duration-300 group',
                  philosophy.length <= 3 && 'lg:col-span-1',
                )}
              >
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center mb-3 sm:mb-4 border border-purple-500/10 group-hover:from-purple-500/30 group-hover:to-purple-600/20 group-hover:border-purple-500/30 transition-all duration-300">
                  {Icon && <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />}
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-1.5 sm:mb-2 group-hover:text-purple-400 transition-colors">{item.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
