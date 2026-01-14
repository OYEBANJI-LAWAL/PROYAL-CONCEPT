
import React, { useState } from 'react';
import { CheckCircle, Users, Clock, Globe, Shield } from 'lucide-react';

const HireTalent: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-navy text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Scale Your Business with <span className="text-gold">Vetted Remote Talent</span></h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              We connect forward-thinking organizations with trained, reliable, and professional Virtual Assistants who ready to hit the ground running.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <Globe size={400} />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
          
          {/* Why Hire from us */}
          <div>
            <h2 className="text-3xl font-bold text-navy mb-8">The PROYAL Advantage</h2>
            <div className="space-y-8">
              {[
                { title: "Vetted & Trained", desc: "Every talent we recommend has gone through our rigorous Virtual Assistance Academy training and evaluation.", icon: <Shield className="text-gold" /> },
                { title: "Ready-to-Deploy", desc: "No long onboarding. Our assistants come equipped with knowledge of global remote working tools.", icon: <Users className="text-gold" /> },
                { title: "Flexible Engagements", desc: "Whether you need temporary support for a project or long-term remote staff, we have options.", icon: <Clock className="text-gold" /> },
                { title: "Ongoing Support", desc: "We don't just place talent; we provide ongoing quality checks to ensure your business needs are met.", icon: <CheckCircle className="text-gold" /> }
              ].map((item, i) => (
                <div key={i} className="flex items-start bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                  <div className="mr-4 mt-1">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-navy mb-1">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hire Form */}
          <div id="hire-form" className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Request Received!</h3>
                <p className="text-slate-600">Our talent coordinator will contact you within 24 hours to discuss your requirements.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-gold font-bold underline">Send another request</button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-navy mb-6">Request a Virtual Assistant</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                      <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="Enter name" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="Org / Business" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none" placeholder="email@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Type of Support Needed</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none">
                      <option>Administrative & Executive Support</option>
                      <option>Social Media & Content Management</option>
                      <option>Customer Support & CRM</option>
                      <option>Research & Data Management</option>
                      <option>Full Digital Suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Anticipated Duration</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none">
                      <option>Short Term (1-3 months)</option>
                      <option>Long Term (6+ months)</option>
                      <option>Permanent Remote Placement</option>
                      <option>Project-Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Notes / Job Description</label>
                    <textarea className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gold outline-none h-32" placeholder="Tell us more about the specific tasks..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-gold text-navy font-bold py-4 rounded-xl hover:bg-opacity-90 shadow-lg shadow-gold/20 transition-all uppercase tracking-wider">
                    Submit Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HireTalent;
