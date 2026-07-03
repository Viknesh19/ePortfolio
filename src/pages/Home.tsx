import { Hero } from '../components/sections/Hero'
import { Marquee } from '../components/sections/Marquee'
import { Statement } from '../components/sections/Statement'
import { About } from '../components/sections/About'
import { Focus } from '../components/sections/Focus'
import { Skills } from '../components/sections/Skills'
import { Experience } from '../components/sections/Experience'
import { Projects } from '../components/sections/Projects'
import { Education } from '../components/sections/Education'
import { Contact } from '../components/sections/Contact'

export function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Statement />
      <About />
      <Focus />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
  )
}
