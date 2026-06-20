import { SectionHeader } from '@/components/common/SectionHeader'
import { ExperienceTimeline } from '@/components/common/ExperienceTimeline'
import { portfolioData } from '@/data/portfolio'

export function Experience() {
  const { experiences } = portfolioData

  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-purple-500/5 rounded-full blur-[50px] sm:blur-[80px]" />
        <div className="absolute bottom-0 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-purple-600/5 rounded-full blur-[50px] sm:blur-[80px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="Experience"
          title="Professional Experience"
          description="My career journey building enterprise-scale applications"
        />

        <div className="max-w-4xl mx-auto px-0 sm:px-2">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </div>
    </section>
  )
}
