import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SocialLinks } from '@/components/common/SocialLinks'
import { portfolioData } from '@/data/portfolio'

export function Hero() {
  const { name, title, heroDescription, socialLinks, contact } = portfolioData
  const sectionRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[300px] sm:w-[500px] lg:w-[600px] h-[300px] sm:h-[500px] lg:h-[600px] rounded-full opacity-20 blur-[60px] sm:blur-[100px] animate-aurora"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(168,85,247,0.1) 50%, transparent 70%)',
            left: `${mousePos.x * 0.3}%`,
            top: `${mousePos.y * 0.3}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />
        <div
          className="absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full opacity-15 blur-[50px] sm:blur-[80px] animate-blob"
          style={{
            background: 'radial-gradient(circle, rgba(192,132,252,0.2) 0%, transparent 60%)',
            right: '5%',
            bottom: '10%',
          }}
        />
        <div className="absolute top-1/3 left-1/2 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full bg-purple-500/5 blur-[40px] sm:blur-[60px] animate-pulse" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 w-full pt-20 sm:pt-24 pb-12 sm:pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-3 sm:px-4 py-1 text-sm text-purple-300 mb-4 sm:mb-6">
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                <span className="text-xs sm:text-sm">Available for opportunities</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                Hi, I'm{' '}
                <span className="gradient-text">{name}</span>
              </h1>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-semibold text-muted-foreground mt-1 sm:mt-2">
                {title}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              {heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              {/* TODO: swap back to a real /resume.pdf download once one is added to public/ */}
              <Button size="lg" as="a" href={contact.linkedin} target="_blank" rel="noopener noreferrer" magnetic>
                View LinkedIn
              </Button>
              <Button variant="outline" size="lg" as="a" href="#contact" magnetic>
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <SocialLinks links={socialLinks} size="lg" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 w-[320px] xl:w-[420px] h-[320px] xl:h-[420px] rounded-full bg-gradient-to-br from-purple-500/40 via-purple-600/20 to-transparent blur-[40px] xl:blur-[60px] animate-pulse-glow" />
              <div className="absolute inset-0 w-[320px] xl:w-[420px] h-[320px] xl:h-[420px] rounded-full bg-gradient-to-br from-purple-400/20 via-transparent to-purple-600/10 animate-spin-slow" />

              <div className="relative h-[280px] w-[280px] xl:h-[360px] xl:w-[360px] rounded-full glass flex items-center justify-center animate-float shadow-2xl shadow-purple-500/10">
                <div className="h-[250px] w-[250px] xl:h-[320px] xl:w-[320px] rounded-full overflow-hidden border-2 border-purple-500/20 shadow-[0_0_40px_rgba(139,92,246,0.15)]">
                  <img
                    src="/profile.jpg"
                    alt={name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.innerHTML = `
                          <div class="h-full w-full rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                            <span class="text-4xl xl:text-5xl font-bold text-white">PB</span>
                          </div>
                        `
                      }
                    }}
                  />
                </div>
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-purple-500/30 via-purple-400/10 to-purple-600/20 -z-10 blur-sm" />
              </div>

              <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-20 sm:w-32 h-20 sm:h-32 bg-purple-500/10 rounded-full blur-xl sm:blur-2xl animate-blob" />
              <div className="absolute -bottom-6 sm:-bottom-8 -left-6 sm:-left-8 w-28 sm:w-40 h-28 sm:h-40 bg-purple-600/10 rounded-full blur-xl sm:blur-2xl animate-blob" style={{ animationDelay: '-3s' }} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
