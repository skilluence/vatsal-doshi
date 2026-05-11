import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import SkillGroup from './components/SkillGroup';
import { Terminal, Cpu, BarChart3 } from 'lucide-react';
import { resumeData } from './data/resumeData';

function App() {
  return (
    <div className="bg-[#020306] text-gray-100 min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />

        <section id="skills" className="py-24 px-6 bg-[#05080d]">
          <div className="max-w-6xl mx-auto">
            <div className="mb-14">
              <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">Technical Arsenal</p>
              <h2 className="mt-4 text-4xl font-bold text-white">Capabilities that power modern data systems</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <SkillGroup icon={<Terminal size={20} />} title="Programming" skills={resumeData.skills.analysis} />
              <SkillGroup icon={<Cpu size={20} />} title="Engineering" skills={resumeData.skills.engineering} />
              <SkillGroup icon={<BarChart3 size={20} />} title="Visualization" skills={resumeData.skills.visualization} />
            </div>
          </div>
        </section>

        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="bg-black text-white py-20 px-6 text-center">
        <p className="text-gray-500 font-mono text-xs tracking-widest uppercase">
          Precision Data Architecture • Vatsal Doshi • 2026
        </p>
      </footer>
    </div>
  );
}

export default App;
