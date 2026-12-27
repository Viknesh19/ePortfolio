import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Skills } from '../components/sections/Skills'
import { Projects } from '../components/sections/Projects'
import { Company } from '../components/sections/Company'
import { Experience } from '../components/sections/Experience'
import { Systems } from '../components/sections/Systems'
import { CodeLab } from '../components/sections/CodeLab'
import { Mobile } from '../components/sections/Mobile'
import { Education } from '../components/sections/Education'
import { Contact } from '../components/sections/Contact'

// The scroll journey through VK//OS. The 3D particles re-form for each section, in this order
// (components/three/shapes.ts).
export function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Company />
      <Experience />
      <Systems />
      <CodeLab />
      <Mobile />
      <Education />
      <Contact />
    </main>
  )
}
