import React from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Enterprise Data Migration Pipeline',
      tech: 'Snowflake / SQL / Python / Airflow',
      desc: 'Built an automated migration workflow that reduced manual handoffs and improved data delivery speed by 45%.',
    },
    {
      title: 'Clinical Data Analysis System',
      tech: 'SAS / SQL / Python / PL/SQL',
      desc: 'Delivered clinical reporting automation with enhanced validation checks and faster stakeholder review cycles.',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-[#050708] border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">Featured Systems</p>
          <h2 className="mt-4 text-4xl font-bold text-white">Selected delivery highlights</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={i} className="group flex flex-col justify-between rounded-[32px] border border-gray-800 bg-[#0b1118] p-10 shadow-2xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-zinc-600">
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-semibold text-white">{p.title}</h3>
                  <ExternalLink size={18} className="text-gray-500 transition group-hover:text-zinc-300" />
                </div>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-500 mb-6">{p.tech}</p>
                <p className="text-gray-300 leading-relaxed">{p.desc}</p>
              </div>
              <div className="mt-10 inline-flex rounded-full border border-gray-800 bg-gray-950/80 px-4 py-2 text-sm text-zinc-400">System design + delivery</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
