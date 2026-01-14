
import React from 'react';
import { CheckCircle2, BookOpen, Clock, Award, ShieldCheck } from 'lucide-react';

const CourseStructure: React.FC = () => {
  const curriculum = [
    {
      week: "Week 1",
      title: "Foundations of Virtual Assistance",
      topics: ["Introduction to the Gig Economy", "Defining your VA Niche", "Remote Work Ethics & Professionalism", "Setting up your Digital Workspace"]
    },
    {
      week: "Week 2",
      title: "The Essential Toolstack",
      topics: ["Mastering Google Workspace (Advanced)", "Communication Hubs: Slack, Zoom, MS Teams", "Project Management with Trello & Notion", "Password Management & Cybersecurity"]
    },
    {
      week: "Week 3",
      title: "Administrative & Business Support",
      topics: ["Email & Inbox Management", "Calendar & Scheduling (Calendly Mastery)", "Data Entry & Cloud Storage", "Basic Research & Documentation"]
    },
    {
      week: "Week 4",
      title: "Content & Creative Assistance",
      topics: ["Design for Non-Designers (Canva Mastery)", "Social Media Management Basics", "Content Scheduling Tools", "Copywriting for VAs"]
    },
    {
      week: "Week 5",
      title: "Client Acquisition & Onboarding",
      topics: ["Building a Winning Portfolio", "Service Packaging & Pricing", "The Art of the Discovery Call", "Client Contracts & Invoicing"]
    },
    {
      week: "Week 6",
      title: "Capstone Project & Graduation",
      topics: ["Real-world simulation project", "Peer reviews & Mentorship session", "Certification awards", "Alumni community onboarding"]
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-navy py-16 lg:py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-6">Our <span className="text-gold">Curriculum</span></h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A 6-week intensive designed to take you from digital beginner to global remote professional.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {curriculum.map((item, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-8 bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100 hover:border-gold/30 transition-all">
              <div className="md:w-1/4">
                <span className="text-gold font-black text-2xl lg:text-3xl block mb-2">{item.week}</span>
                <div className="h-1 w-12 bg-gold/30 rounded-full"></div>
              </div>
              <div className="md:w-3/4">
                <h3 className="text-2xl font-bold text-navy mb-6">{item.title}</h3>
                <ul className="grid md:grid-cols-2 gap-4">
                  {item.topics.map((topic, i) => (
                    <li key={i} className="flex items-start text-slate-600">
                      <CheckCircle2 size={18} className="text-gold mr-3 mt-1 flex-shrink-0" />
                      <span className="text-sm lg:text-base font-medium">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-navy mb-12">Certification & Benefits</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Global Certificate", icon: <Award className="text-gold" /> },
              { title: "Mentorship", icon: <ShieldCheck className="text-gold" /> },
              { title: "Alumni Network", icon: <ShieldCheck className="text-gold" /> },
              { title: "Job Referrals", icon: <ShieldCheck className="text-gold" /> },
            ].map((b, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="flex justify-center mb-4">{b.icon}</div>
                <p className="font-bold text-navy">{b.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseStructure;
