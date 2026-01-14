
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Users, GraduationCap, ArrowRight, Star, CheckCircle2, Globe, TrendingUp } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-40 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-2/5 h-full bg-slate-50 -z-10 rounded-l-[160px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center space-x-3 bg-navy text-gold px-5 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-xl shadow-gold/10">
                <Zap size={14} />
                <span>African Talent, Global Impact</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-navy leading-[1.1] tracking-tight">
                Building Digital Skills. <span className="text-gold italic">Powering Remote Work.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-xl leading-relaxed font-medium">
                PROYAL CONCEPT equips individuals and organizations with practical digital skills, virtual assistance training, and elite remote support solutions.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/academy/enroll" className="bg-navy text-white px-10 py-5 rounded-2xl font-black hover:bg-slate-800 transition-all text-center shadow-2xl shadow-navy/20 uppercase tracking-widest text-sm">
                  Enroll Now
                </Link>
                <Link to="/hire-talent" className="bg-white border-2 border-navy text-navy px-10 py-5 rounded-2xl font-black hover:bg-slate-50 transition-all text-center uppercase tracking-widest text-sm">
                  Hire Talent
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-slate-400 pt-4 font-bold">
                <div className="flex -space-x-3">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-lg" src={`https://i.pravatar.cc/150?img=${i+10}`} alt="User" />
                  ))}
                </div>
                <p>Trusted by <span className="text-navy font-black">1000+</span> professionals</p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,23,42,0.25)] border-8 border-white">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" alt="Professional African Woman Working" className="w-full h-full object-cover aspect-[4/5]" />
              </div>
              <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white p-8 rounded-3xl shadow-2xl hidden xl:block border border-slate-100 animate-bounce-slow">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gold p-3 rounded-2xl text-navy">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="font-black text-navy text-lg leading-none">95%</p>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Placement Rate</p>
                    </div>
                  </div>
                  <div className="h-px bg-slate-100 w-full"></div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-navy p-3 rounded-2xl text-gold">
                      <Globe size={24} />
                    </div>
                    <div>
                      <p className="font-black text-navy text-lg leading-none">12+</p>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Countries Served</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Statistics */}
      <section className="bg-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-wrap justify-between items-center gap-8 text-white">
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-black text-gold">500+</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400 leading-tight">VAs <br/> Trained</span>
              </div>
              <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-black text-gold">50+</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400 leading-tight">Brand <br/> Partners</span>
              </div>
              <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-black text-gold">24/7</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400 leading-tight">Digital <br/> Support</span>
              </div>
              <div className="w-px h-12 bg-slate-800 hidden md:block"></div>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-black text-gold">100%</span>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400 leading-tight">Practical <br/> Learning</span>
              </div>
           </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-navy mb-4">Our Core Expertise</h2>
              <p className="text-slate-500 font-medium text-lg leading-relaxed">We provide end-to-end digital solutions for growth-oriented individuals and institutions.</p>
            </div>
            <Link to="/services" className="text-navy font-black text-sm uppercase tracking-widest flex items-center group">
              View All Services <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform text-gold" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "VA Academy",
                desc: "Intensive training on high-income virtual assistant skills, from admin to technical support.",
                icon: <GraduationCap className="text-gold" />,
                link: "/academy",
                label: "Certification"
              },
              {
                title: "Hire Remote Talent",
                desc: "Connecting businesses with vetted VAs and specialists who are ready to hit the ground running.",
                icon: <Users className="text-gold" />,
                link: "/hire-talent",
                label: "Outsourcing"
              },
              {
                title: "Creative Studio",
                desc: "Professional content creation, social media management, and branding solutions for your business.",
                icon: <Zap className="text-gold" />,
                link: "/services",
                label: "Digital Growth"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-navy/5 hover:shadow-navy/10 transition-all group flex flex-col justify-between border border-transparent hover:border-gold/30">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <div className="bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:bg-gold/10 transition-colors">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{item.label}</span>
                  </div>
                  <h3 className="text-2xl font-black text-navy mb-4">{item.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed mb-10">{item.desc}</p>
                </div>
                <Link to={item.link} className="bg-slate-100 text-navy py-4 rounded-2xl text-center font-bold text-sm uppercase tracking-widest hover:bg-gold transition-all">
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-navy mb-4">What Our Community Says</h2>
            <div className="flex justify-center text-gold space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: "Blessing Okoro", role: "Graduate, VA Cohort 4", text: "PROYAL didn't just teach me tools; they taught me how to think globally. I'm now working with a US-based agency." },
              { name: "John Mensah", role: "CEO, TechLaunch Africa", text: "The VAs we hired through PROYAL are exceptional. Their attention to detail and tool mastery is a game changer for us." },
              { name: "Sarah Williams", role: "Freelance Creative", text: "Best decision for my career. The mentorship after the training is what really sets this Academy apart." }
            ].map((t, i) => (
              <div key={i} className="bg-slate-50 p-10 rounded-3xl relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <span className="text-8xl font-black text-navy">"</span>
                </div>
                <p className="text-slate-600 font-medium italic mb-8 relative z-10">{t.text}</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center font-black text-navy uppercase">{t.name[0]}</div>
                  <div>
                    <h4 className="font-black text-navy text-sm">{t.name}</h4>
                    <p className="text-xs font-bold text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-gold/10 p-16 lg:p-24 rounded-[4rem] border border-white/10 shadow-3xl">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">Ready to Command the <span className="text-gold italic">Global Market?</span></h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto font-medium">Join 500+ successful professionals who have transformed their lives through PROYAL CONCEPT.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/academy/enroll" className="bg-gold text-navy px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl shadow-gold/10">
              Apply to Academy
            </Link>
            <Link to="/contact" className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 px-12 py-5 rounded-2xl font-black text-lg hover:bg-white/20 transition-all">
              Consult with Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
