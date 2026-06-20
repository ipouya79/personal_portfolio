import { lazy, Suspense } from 'react'
import { SEO } from '@/components/common/SEO'
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton'

const Hero = lazy(() => import('@/components/sections/Hero').then(m => ({ default: m.Hero })))
const About = lazy(() => import('@/components/sections/About').then(m => ({ default: m.About })))
const Skills = lazy(() => import('@/components/sections/Skills').then(m => ({ default: m.Skills })))
const Experience = lazy(() => import('@/components/sections/Experience').then(m => ({ default: m.Experience })))
const Projects = lazy(() => import('@/components/sections/Projects').then(m => ({ default: m.Projects })))
const Education = lazy(() => import('@/components/sections/Education').then(m => ({ default: m.Education })))
const Philosophy = lazy(() => import('@/components/sections/Philosophy').then(m => ({ default: m.Philosophy })))
const CurrentlyExploring = lazy(() => import('@/components/sections/CurrentlyExploring').then(m => ({ default: m.CurrentlyExploring })))
const Contact = lazy(() => import('@/components/sections/Contact').then(m => ({ default: m.Contact })))

export default function Home() {
  return (
    <>
      <SEO />
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <About />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Education />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Philosophy />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <CurrentlyExploring />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton count={3} />}>
        <Contact />
      </Suspense>
    </>
  )
}
