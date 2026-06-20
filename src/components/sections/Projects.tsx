import { SectionHeader } from '@/components/common/SectionHeader'
import { ProjectCard } from '@/components/common/ProjectCard'
import { portfolioData } from '@/data/portfolio'

export function Projects() {
  const { projects } = portfolioData
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/5 rounded-full blur-[60px] sm:blur-[100px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative">
        <SectionHeader
          label="Projects"
          title="Featured Projects"
          description="A selection of projects I've worked on"
        />

        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} featured />
            ))}
          </div>
        )}

        {otherProjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {otherProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={featuredProjects.length + index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
