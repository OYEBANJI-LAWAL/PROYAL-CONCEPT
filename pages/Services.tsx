
import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, PenTool, Layout, Database, Search, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';

const Services: React.FC = () => {
  const serviceCategories = [
    {
      title: "Virtual Assistance Services",
      icon: <Briefcase className="w-10 h-10 text-gold" />,
      items: [
        { name: "Administrative & Executive Support", desc: "Managing your schedule, emails, and daily administrative burdens." },
        { name: "Social Media & Content Support", desc: "Handling your online presence with professional posting and engagement." },
        { name: "Customer Support & CRM", desc: "Keeping your clients happy with responsive communication and data management." }
      ]
    },
    {
      title: "Digital & Creative Support",
      icon: <PenTool className="w-10 h-10 text-gold" />,
      items: [
        { name: "Graphic Design & Branding", desc: "Visual storytelling that makes your brand stand out." },
        { name: "Copywriting & Content Strategy", desc: "Words that convert and a plan that keeps you visible." },
        { name: "Media Management", desc: "Podcasting, video edits, and multimedia assets." }
      ]
    },
    {
      title: "Corporate & Special Services",
      icon: <ShieldCheck className="w-10 h-10 text-gold" />,
      items: [
        { name: "Research & Documentation", desc: "Thorough market research and professional reporting." },
        { name: "Project Management", desc: "Leading your initiatives from concept to completion." },
        { name: "Faith-Based Org Support", desc: "Specialized digital support for churches and religious institutions." }
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Services Hero */}
      <section className="bg-navy py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Professional <span className="text-gold">Digital Solutions</span></h1>
          <p className="text-slate-400 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Tailored remote support services designed to give you back your time and accelerate your organization's growth.
          </p>
        </div>
      </section>

      {/* Service List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {serviceCategories.map((category, idx) => (
              <div key={idx}>
                <div className="flex flex-col md:flex-row items-center mb-12 gap-6">
                  <div className="bg-slate-50 p-6 rounded-3xl">{category.icon}</div>
                  <h2 className="text-3xl font-extrabold text-navy">{category.title}</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {category.items.map((item, i) => (
                    <div key={i} className="group p-8 border border-slate-100 rounded-3xl hover:border-gold/50 transition-all hover:shadow-xl bg-white flex flex-col justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-navy mb-4">{item.name}</h4>
                        <p className="text-slate-500 text-sm leading-relaxed mb-8">{item.desc}</p>
                      </div>
                      <Link to="/contact" className="inline-flex items-center text-navy font-bold text-sm hover:text-gold transition-colors">
                        Request This Service <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white p-12 lg:p-16 rounded-[40px] shadow-sm border border-slate-100">
            <h2 className="text-3xl font-bold text-navy mb-6">Need a custom digital package?</h2>
            <p className="text-slate-600 mb-10 max-w-2xl mx-auto">
              We understand that every organization is unique. Talk to us about your specific needs, and we'll design a bespoke remote support solution for you.
            </p>
            <Link to="/contact" className="bg-gold text-navy px-12 py-5 rounded-2xl font-bold text-lg hover:bg-opacity-90 shadow-lg shadow-gold/20 transition-all inline-block">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
