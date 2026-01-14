
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Video, Users, MousePointer2, CheckCircle2, Layout, Calendar, MessageSquare, Briefcase } from 'lucide-react';

const Academy: React.FC = () => {
  const tools = [
    "Google Workspace", "Canva", "Notion", "Trello", "Calendars", "Email Systems", "Slack & Zoom", "CRM Tools"
  ];

  const modules = [
    { title: "VA Fundamentals", desc: "Understanding the remote landscape and the role of a VA." },
    { title: "Digital Tools Mastery", desc: "Hands-on training with industry-standard management tools." },
    { title: "Administrative Support", desc: "Calendar management, email handling, and research." },
    { title: "Client Acquisition", desc: "How to package your services and land your first client." }
  ];

  return (
    <div className="bg-white">
      {/* Academy Hero */}
      <section className="bg-slate-50 py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-extrabold text-navy leading-tight">
                Master the Art of <span className="text-gold">Virtual Assistance</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                A structured, beginner-friendly program designed to transform you into a world-class digital professional. Learn the skills, master the tools, and join the global remote workforce.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact?type=enroll" className="bg-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
                  Enroll in Next Cohort
                </Link>
                <div className="flex items-center space-x-2 text-navy font-semibold px-4">
                  <Calendar size={20} className="text-gold" />
                  <span>Cohort starts soon</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://picsum.photos/600/400?learning" className="rounded-2xl shadow-xl" alt="VA Academy Training" />
            </div>
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy mb-4">How It Works</h2>
            <p className="text-slate-600">Our hybrid learning format ensures you get the best of both worlds.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
              <div className="bg-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="text-gold" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Live Online Classes</h3>
              <p className="text-slate-600 text-sm">Interactive real-time sessions where you can ask questions and get instant feedback.</p>
            </div>
            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
              <div className="bg-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-gold" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Recorded Sessions</h3>
              <p className="text-slate-600 text-sm">Access to class recordings so you never miss a lesson, even with a busy schedule.</p>
            </div>
            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
              <div className="bg-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Layout className="text-gold" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">Google Classroom</h3>
              <p className="text-slate-600 text-sm">Central hub for assignments, resources, and structured curriculum access.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Structure */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8">Comprehensive <span className="text-gold">Course Structure</span></h2>
              <div className="space-y-6">
                {modules.map((m, idx) => (
                  <div key={idx} className="flex space-x-4 border-l-2 border-gold/30 pl-6 py-2">
                    <div className="flex-shrink-0 bg-gold text-navy w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{m.title}</h4>
                      <p className="text-slate-400 text-sm">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/50 p-10 rounded-2xl border border-slate-700">
              <h3 className="text-2xl font-bold mb-6">Tools You'll Master</h3>
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool, i) => (
                  <div key={i} className="flex items-center space-x-2 text-slate-300">
                    <CheckCircle2 size={18} className="text-gold" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-slate-900 rounded-xl border border-slate-700">
                <h4 className="font-bold mb-2">Who is this for?</h4>
                <ul className="text-sm text-slate-400 space-y-2">
                  <li className="flex items-center space-x-2"><MousePointer2 size={14} /> <span>Beginners seeking a digital start</span></li>
                  <li className="flex items-center space-x-2"><MousePointer2 size={14} /> <span>Career switchers</span></li>
                  <li className="flex items-center space-x-2"><MousePointer2 size={14} /> <span>Professionals upgrading skills</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/Enrollment CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white p-12 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-3xl font-bold text-navy mb-4">Invest in Your Future</h2>
          <p className="text-slate-600 mb-8">Get lifetime access to our community and mentorship for a one-time enrollment fee.</p>
          <div className="mb-8">
            <span className="text-slate-400 line-through text-lg">₦50,000</span>
            <div className="text-5xl font-extrabold text-navy">₦35,000</div>
            <p className="text-gold font-semibold mt-2">Early Bird Offer - Limited Slots!</p>
          </div>
          <Link to="/contact?type=enroll" className="inline-block bg-navy text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 shadow-lg shadow-navy/20 transition-all">
            Secure Your Seat Now
          </Link>
          <p className="mt-6 text-xs text-slate-400 italic">Installment payment options available upon request.</p>
        </div>
      </section>
    </div>
  );
};

export default Academy;
