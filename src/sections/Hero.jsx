import React from 'react';
import { motion } from "framer-motion";
import { ArrowRight, Database } from "lucide-react";
import { resumeData } from '../data/resumeData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Hero = () => (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="flex min-h-[500px] flex-col items-center justify-center px-6 py-16 text-center md:py-24"
  >
    {/* Badge */}
    <motion.div variants={itemVariants} className="mb-6">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 sm:px-4 sm:tracking-[0.25em]">
        <Database className="h-3 w-3 shrink-0" />
        <span className="sm:hidden">Open to New Roles</span>
        <span className="hidden sm:inline">Open to Data Analyst &amp; Engineering Roles</span>
      </span>
    </motion.div>

    {/* Heading */}
    <motion.h1
      variants={itemVariants}
      className="mb-6 text-4xl font-black tracking-tight sm:text-5xl md:text-7xl"
    >
      Vatsal Doshi
      <br />
      <span className="bg-gradient-to-r from-white to-white/30 bg-clip-text text-transparent">
        Data Analyst
      </span>
    </motion.h1>

    {/* Description */}
    <motion.p
      variants={itemVariants}
      className="mb-10 max-w-md text-sm leading-relaxed text-zinc-500 sm:max-w-xl sm:text-base"
    >
      Transforming 1M+ record datasets into high-velocity business intelligence
      with 99.9% accuracy. Specializing in ETL pipelines, Snowflake, SQL, and
      enterprise analytics.
    </motion.p>

    {/* CTAs */}
    <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3">
      <a
        href="mailto:vatsald33@gmail.com"
        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-black transition hover:bg-zinc-200 sm:px-6 sm:py-3"
      >
        Get In Touch
        <ArrowRight className="h-3 w-3" />
      </a>
      <a
        href="#work"
        className="inline-flex items-center rounded-full border border-zinc-800 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-300 transition hover:border-zinc-500 hover:text-white sm:px-6 sm:py-3"
      >
        View Work
      </a>
    </motion.div>

    {/* Stats — 2×2 grid on mobile, single row on sm+ */}
    <motion.div
      variants={itemVariants}
      className="mt-14 grid grid-cols-2 gap-x-10 gap-y-8 text-xs text-zinc-600 sm:flex sm:items-center sm:justify-center sm:gap-14"
    >
      {resumeData.stats.map((stat, i) => (
        <div key={i}>
          <div className="text-2xl font-black text-white">{stat.value}</div>
          <div className="mt-1 uppercase tracking-[0.2em]">{stat.label}</div>
        </div>
      ))}
    </motion.div>
  </motion.div>
);

export default Hero;
