import React from 'react';
import { resumeData } from '../data/resumeData';

const Experience = () => (
  <section id="work" className="py-24 px-6 bg-[#06080c] border-t border-gray-800">
    <div className="max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">Work Experience</p>
        <h2 className="mt-4 text-4xl font-bold text-white">Impact-driven roles in data operations</h2>
      </div>
      <div className="space-y-10">
        {resumeData.experience.map((job, index) => (
          <div key={index} className="relative overflow-hidden rounded-[32px] border border-gray-800 bg-[#0c1118] p-8 shadow-xl shadow-black/20">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-700 via-slate-500 to-zinc-400" />
            <div className="grid gap-8 md:grid-cols-[250px_minmax(0,1fr)] mt-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-500 mb-3">{job.period}</p>
                <h3 className="text-3xl font-semibold text-white">{job.company}</h3>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">{job.role}</p>
              </div>
              <div className="space-y-4 text-gray-300">
                <ul className="space-y-3 list-none">
                  {job.highlights.map((point, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-zinc-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
