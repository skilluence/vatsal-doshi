import React from 'react';

const StatCard = ({ label, value }) => (
  <div className="rounded-[20px] border border-gray-800 bg-[#0b1016] p-6 flex flex-col justify-center items-center text-center shadow-lg shadow-black/20 hover:border-zinc-600 transition-colors">
    <span className="text-3xl font-bold text-white">{value}</span>
    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mt-2">{label}</span>
  </div>
);

export default StatCard;