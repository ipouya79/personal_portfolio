import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

interface SkillCardProps {
  category: string
  items: string[]
  index: number
}

export function SkillCard({ category, items, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <Card className="p-4 sm:p-6 h-full hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/20 transition-all duration-300 group">
        <h3 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-purple-400 mb-3 sm:mb-4 group-hover:text-purple-300 transition-colors">
          {category}
        </h3>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: index * 0.05 + i * 0.03 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center rounded-lg bg-secondary/80 border border-border/50 px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-sm font-medium text-foreground/80 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-200 cursor-default"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}
