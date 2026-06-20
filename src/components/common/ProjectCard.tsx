import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star } from 'lucide-react'
import type { Project } from '@/types/portfolio'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
  featured?: boolean
}

export function ProjectCard({ project, index, featured }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={cn(featured && 'lg:col-span-2 lg:row-span-1')}
    >
      <Card
        className={cn(
          'h-full group cursor-default transition-all duration-500 relative overflow-hidden',
          featured ? 'gradient-border' : 'hover:border-purple-500/20 hover:shadow-xl hover:shadow-purple-500/5',
        )}
        hover
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {featured && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
            <div className="flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2 sm:px-3 py-0.5 sm:py-1">
              <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-amber-500 fill-amber-500" />
              <span className="text-[10px] sm:text-xs font-semibold text-amber-500">Featured</span>
            </div>
          </div>
        )}

        <CardContent className={cn('p-4 sm:p-6', featured && 'sm:p-8 lg:p-10')}>
          <div className="space-y-3 sm:space-y-4">
            <div>
              <Badge variant="purple" className="mb-2 sm:mb-3 text-[10px] sm:text-xs">
                {project.category}
              </Badge>
              <h3 className={cn('font-bold group-hover:text-purple-400 transition-colors', featured ? 'text-lg sm:text-xl lg:text-2xl' : 'text-sm sm:text-base lg:text-lg')}>
                {project.title}
              </h3>
            </div>

            <p className={cn('text-muted-foreground leading-relaxed', featured ? 'text-sm sm:text-base' : 'text-xs sm:text-sm')}>
              {project.description}
            </p>

            {project.responsibilities && (
              <ul className="space-y-1 sm:space-y-2">
                {project.responsibilities.map((resp) => (
                  <li key={resp} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-1.5 sm:gap-2">
                    <span className="mt-1.5 sm:mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-400" />
                    {resp}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="outline" className="text-[10px] sm:text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
