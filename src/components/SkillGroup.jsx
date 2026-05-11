import React from 'react';

const SkillGroup = ({ icon, title, skills }) => (
  <article className="group rounded-[28px] border border-gray-800 bg-[#0b1016] p-8 transition hover:border-zinc-600/60 hover:bg-slate-900/95">
    <div className="flex items-center gap-4 mb-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-zinc-800/60 text-zinc-300 transition group-hover:bg-zinc-700/60">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-semibold uppercase tracking-[0.18em] text-gray-100">{title}</h3>
        <p className="text-xs uppercase tracking-[0.35em] text-gray-500">Focused capability</p>
      </div>
    </div>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <span key={index} className="rounded-full border border-gray-800 bg-gray-950/80 px-4 py-2 text-sm text-gray-300 shadow-sm shadow-black/10">{skill}</span>
      ))}
    </div>
  </article>
);

export default SkillGroup;
