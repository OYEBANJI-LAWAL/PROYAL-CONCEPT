
import React from 'react';
import { Target, Eye, Heart, Globe, Award, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Intro */}
      <section className="py-20 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-navy mb-6">Who We Are</h1>
            <p className="text-lg text-slate-600 leading-relaxed italic">
              "We are the bridge between untapped potential and global excellence."
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-slate-600 leading-relaxed text-lg">
                PROYAL CONCEPT is a professional digital solutions and training hub. We were born out of a desire to empower individuals across Africa and the globe with the digital skills needed to thrive in a remote-first economy.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                We specialize in Virtual Assistance training, talent management, and digital support services. Whether you are an individual looking to pivot your career or an organization seeking to scale with remote talent, we are your strategic partner.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-gold/10 p-2 rounded-lg"><Award className="text-gold" /></div>
                  <span className="font-bold text-navy text-sm">Quality First</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-gold/10 p-2 rounded-lg"><Globe className="text-gold" /></div>
                  <span className="font-bold text-navy text-sm">Global Standards</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/400/400?team1" className="rounded-2xl shadow-lg" alt="Team" />
              <img src="https://picsum.photos/400/400?team2" className="rounded-2xl shadow-lg mt-8" alt="Workspace" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          <div className="bg-navy p-12 rounded-3xl text-white">
            <div className="bg-gold w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="text-navy" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              To be the leading hub for digital excellence and talent outsourcing in Africa, fostering a world where location is never a barrier to opportunity.
            </p>
          </div>
          <div className="bg-gold p-12 rounded-3xl text-navy">
            <div className="bg-navy w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Target className="text-gold" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-navy/80 leading-relaxed text-lg">
              To equip individuals with practical, high-income digital skills and provide organizations with elite remote support services that drive growth and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy mb-4">Our Core Values</h2>
            <p className="text-slate-500">The principles that guide every interaction and training session.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Integrity", desc: "Honesty and transparency in all our dealings.", icon: <ShieldCheck /> },
              { title: "Excellence", desc: "Setting the gold standard for digital solutions.", icon: <Award /> },
              { title: "Empathy", desc: "A human-first approach to training and support.", icon: <Heart /> },
              { title: "Growth", desc: "Constant learning and evolving with the digital landscape.", icon: <Target /> }
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl text-center border border-slate-100">
                <div className="text-gold mb-4 flex justify-center">{v.icon}</div>
                <h4 className="font-bold text-navy mb-2">{v.title}</h4>
                <p className="text-slate-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-3xl p-8 lg:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full overflow-hidden flex-shrink-0 shadow-xl border-4 border-white">
              <img src="https://picsum.photos/300/300?person" className="w-full h-full object-cover" alt="Founder" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-navy mb-4">A Note from the Founder</h3>
              <p className="text-slate-600 leading-relaxed italic text-lg mb-6">
                "The future of work is remote, and the future of remote work is professional. We created PROYAL CONCEPT to ensure that African talent is not just present in this future, but leading it. Our goal is to give you the keys to global doors."
              </p>
              <p className="font-bold text-navy">The Visionary Lead,</p>
              <p className="text-gold font-medium">PROYAL CONCEPT Team</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
