import { Mail, MapPin, SendHorizonal } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { ContactForm } from '@/components/common/ContactForm'
import { AnimatedContainer } from '@/components/common/AnimatedContainer'
import { portfolioData } from '@/data/portfolio'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.127.087.776.047 1.196-.44 4.546-2.364 10.019-3.34 11.641-.413.687-.82.918-1.348.918-.537 0-.93-.397-1.447-.778-.338-.25-.638-.471-.977-.471-.313 0-.59.221-.89.445-.33.248-.627.472-.996.46-.36-.008-.568-.26-.788-.543-.441-.569-2.355-4.784-2.587-5.185a.913.913 0 0 1-.088-.293c-.02-.206.073-.4.25-.508.536-.325 1.216-.4 1.87-.593.277-.082.52-.155.65-.272.16-.143.207-.353.23-.599.043-.468.326-2.165.448-2.972.057-.376.154-.567.294-.715.152-.16.378-.208.607-.208z"/>
    </svg>
  )
}

const contactItems = [
  { icon: Mail, label: 'Email', value: portfolioData.contact.email, href: `mailto:${portfolioData.contact.email}` },
  { icon: TelegramIcon, label: 'Telegram', value: '@ipouya79', href: 'https://t.me/ipouya79' },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/pouya-bakhshi', href: portfolioData.contact.linkedin },
  { icon: GitHubIcon, label: 'GitHub', value: 'github.com/ipouya79', href: portfolioData.contact.github },
  { icon: MapPin, label: 'Location', value: portfolioData.contact.location },
]

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-purple-500/3 rounded-full blur-[80px] sm:blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          description="Have a project in mind or just want to say hi?"
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <AnimatedContainer className="lg:col-span-2 space-y-6 sm:space-y-8" direction="left">
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-lg sm:text-xl font-bold gradient-text">Contact Information</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Feel free to reach out. I'm always open to discussing new projects, innovative ideas, and exciting opportunities.
              </p>
            </div>
            <div className="space-y-3 sm:space-y-5">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-3 sm:gap-4 group">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center shrink-0 border border-purple-500/10 group-hover:border-purple-500/30 group-hover:from-purple-500/30 group-hover:to-purple-600/20 transition-all duration-300">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      <p className="text-xs sm:text-sm font-medium text-foreground/90 truncate">{item.value}</p>
                    </div>
                  </div>
                )
                return item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="block">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                )
              })}
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground border border-border/50 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 bg-secondary/30">
              <SendHorizonal className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-purple-400 shrink-0" />
              <span>Response time: within 24 hours</span>
            </div>
          </AnimatedContainer>

          <AnimatedContainer className="lg:col-span-3" direction="right" delay={0.1}>
            <div className="rounded-2xl border border-border/50 bg-card p-5 sm:p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300">
              <ContactForm />
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
