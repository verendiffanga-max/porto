// Install deps: npm install framer-motion react-icons
// Then: npm run dev

import Loader       from '@/components/Loader'
import CustomCursor from '@/components/CustomCursor'
import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import About        from '@/components/About'
import Skills       from '@/components/Skills'
import Projects     from '@/components/Projects'
import Contact      from '@/components/Contact'
import Footer       from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Loader />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
