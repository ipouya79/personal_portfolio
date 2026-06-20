import { type ComponentPropsWithoutRef, type ElementType } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/25 relative overflow-hidden group',
  secondary:
    'bg-secondary text-secondary-foreground hover:bg-secondary-2',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  outline:
    'border border-border bg-transparent hover:bg-accent hover:text-accent-foreground',
} as const

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-10 w-10',
} as const

type ButtonProps<T extends ElementType = 'button'> = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  as?: T
  magnetic?: boolean
} & ComponentPropsWithoutRef<T>

export function Button<T extends ElementType = 'button'>({
  className,
  variant = 'primary',
  size = 'md',
  as,
  magnetic,
  ...props
}: ButtonProps<T>) {
  const Component = as || 'button'

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic) return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic) return
    e.currentTarget.style.transform = 'translate(0, 0)'
  }

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        variants[variant],
        sizes[size],
        className,
      )}
      onMouseMove={magnetic ? handleMouseMove : undefined}
      onMouseLeave={magnetic ? handleMouseLeave : undefined}
      {...props}
    >
      {variant === 'primary' && (
        <span className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 animate-shine transition-opacity" />
      )}
      <span className="relative z-10">{props.children}</span>
    </Component>
  )
}
