import { motion } from 'framer-motion'

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="mb-10 sm:mb-12 md:mb-16 text-center"
    >
      <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-purple-400 mb-2 sm:mb-3 md:mb-4">
        {label}
      </span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight gradient-text px-2 sm:px-0">
        {title}
      </h2>
      {description && (
        <p className="mt-2 sm:mt-3 md:mt-4 text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed px-4 sm:px-0">
          {description}
        </p>
      )}
    </motion.div>
  )
}
