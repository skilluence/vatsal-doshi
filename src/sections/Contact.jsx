import React from 'react';
import { Mail, Linkedin, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-[#09090b] text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[10px] font-mono text-zinc-500 font-bold mb-16 uppercase tracking-[0.3em]">Get In Touch</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-5xl font-black tracking-tighter mb-8 italic">
              LET'S BUILD <br/>
              <span className="text-zinc-600">SOMETHING.</span>
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
              Currently open to Data Analyst and Data Engineering opportunities in the US. 
              Let's discuss how my experience with Snowflake, ETL, and SQL can drive value for your team.
            </p>
          </div>

          <div className="space-y-8">
            <a href="mailto:vatsald33@gmail.com" className="group flex items-center gap-6 p-6 border border-zinc-800 hover:border-white transition-all">
              <div className="p-3 bg-zinc-900 group-hover:bg-white group-hover:text-black transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Email</p>
                <p className="text-xl font-bold">vatsald33@gmail.com</p>
              </div>
            </a>

            <a href="https://linkedin.com/in/vatsaldoshi" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-6 border border-zinc-800 hover:border-white transition-all">
              <div className="p-3 bg-zinc-900 group-hover:bg-white group-hover:text-black transition-colors">
                <Linkedin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">LinkedIn</p>
                <p className="text-xl font-bold">vatsaldoshi</p>
              </div>
            </a>

            <div className="flex items-center gap-6 p-6 border border-zinc-800">
              <div className="p-3 bg-zinc-900 text-zinc-400">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Location</p>
                <p className="text-xl font-bold">College Park, MD</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;