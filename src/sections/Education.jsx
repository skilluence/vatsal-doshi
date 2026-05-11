import React from 'react';

const Education = () => (
  <section className="py-24 px-6 bg-[#061014] border-t border-gray-800">
    <div className="max-w-6xl mx-auto">
      <div className="mb-14">
        <p className="text-sm uppercase tracking-[0.32em] text-zinc-400">Education</p>
        <h2 className="mt-4 text-4xl font-bold text-white">Academic foundation for technical delivery</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-[32px] border border-gray-800 bg-[#0c1118] p-10 shadow-lg shadow-black/30">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Masters</span>
            <span className="rounded-full bg-zinc-800/60 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-300">3.5 GPA</span>
          </div>
          <h3 className="text-2xl font-semibold text-white">MS in Information Systems</h3>
          <p className="mt-3 text-sm text-gray-400">University of Maryland</p>
          <p className="mt-6 text-gray-300 leading-relaxed">Focused on information systems strategy, data governance, and analytics delivery for enterprise use cases.</p>
        </div>
        <div className="rounded-[32px] border border-gray-800 bg-[#0c1118] p-10 shadow-lg shadow-black/30">
          <div className="flex items-center justify-between gap-4 mb-6">
            <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Bachelor</span>
            <span className="rounded-full bg-slate-700/80 px-3 py-1 text-xs uppercase tracking-[0.25em] text-gray-300">3.78 GPA</span>
          </div>
          <h3 className="text-2xl font-semibold text-white">B.Tech in Computer Science</h3>
          <p className="mt-3 text-sm text-gray-400">Gujarat Technological University</p>
          <p className="mt-6 text-gray-300 leading-relaxed">Built a strong technical foundation in software engineering, databases, and systems architecture.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Education;
