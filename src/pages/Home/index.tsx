import { SEO } from '@/components/common/SEO'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { Education } from '@/components/sections/Education'
import { Philosophy } from '@/components/sections/Philosophy'
import { CurrentlyExploring } from '@/components/sections/CurrentlyExploring'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Philosophy />
      <CurrentlyExploring />
      <Contact />
    </>
  )
}
