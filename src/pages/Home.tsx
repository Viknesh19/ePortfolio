import { Hero } from '../components/sections/Hero'
import { Marquee } from '../components/sections/Marquee'
import { About } from '../components/sections/About'
import { Skills } from '../components/sections/Skills'
import { Projects } from '../components/sections/Projects'
import { Experience } from '../components/sections/Experience'
import { Systems } from '../components/sections/Systems'
import { CodeLab } from '../components/sections/CodeLab'
import { Mobile } from '../components/sections/Mobile'
import { Education } from '../components/sections/Education'
import { Contact } from '../components/sections/Contact'

// The scroll journey through VK//OS — each section is a "module" the camera
// travels toward inside the persistent 3D world.
export function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Systems />
      <CodeLab />
      <Mobile />
      <Education />
      <Contact />
    </main>
  )
}
