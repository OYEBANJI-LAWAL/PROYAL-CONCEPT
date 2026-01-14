
import React, { useState } from 'react';
import { CheckCircle, ShieldCheck, CreditCard, Mail } from 'lucide-react';

const Enroll: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="bg-navy p-10 lg:p-16 text-white relative">
            <div className="relative z-10">
              <h1 className="text-3xl lg:text-4xl font-black mb-4">Academy <span className="text-gold">Enrollment</span></h1>
              <p className="text-slate-400">Join the next cohort and start your transformation. Your journey to global remote work begins here.</p>
            </div>
            <div className="absolute top-0 right-0 p-12 opacity-5">
              <ShieldCheck size={200} />
            </div>
          </div>

          <div className="p-10 lg:p-16">
            {submitted ? (
              <div className="text-center py-12">
                <div className="bg-gold/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle className="text-gold" size={48} />
                </div>
                <h3 className="text-3xl font-black text-navy mb-4">You're Almost There!</h3>
                <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
                  We've received your application. A coordinator will email you within 24 hours with payment instructions and cohort details.
                </p>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 inline-block">
                  <p className="text-sm font-bold text-navy flex items-center justify-center">
                    <Mail size={16} className="mr-2 text-gold" /> Check your inbox for: <span className="ml-1 text-gold italic">hello@proyalconcept.com</span>
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-navy uppercase tracking-wider">Full Name</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-navy uppercase tracking-wider">Email Address</label>
                    <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all" placeholder="you@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-navy uppercase tracking-wider">Phone Number (WhatsApp)</label>
                    <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all" placeholder="+234..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-navy uppercase tracking-wider">Current Employment Status</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all">
                      <option>Student / Undergraduate</option>
                      <option>Unemployed / Job Seeker</option>
                      <option>Full-time Professional</option>
                      <option>Freelancer</option>
                      <option>Entrepreneur</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-navy uppercase tracking-wider">Choose your Plan</label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {['Early Bird', 'Standard', 'Premium'].map((plan) => (
                      <label key={plan} className="relative cursor-pointer group">
                        <input type="radio" name="plan" className="peer sr-only" defaultChecked={plan === 'Standard'} />
                        <div className="p-4 rounded-2xl border-2 border-slate-100 bg-white text-center peer-checked:border-gold peer-checked:bg-gold/5 transition-all group-hover:border-gold/30">
                          <p className="font-bold text-navy">{plan}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black text-navy uppercase tracking-wider">Why do you want to join the VA Academy?</label>
                  <textarea required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold outline-none transition-all h-32" placeholder="Tell us a bit about your goals..."></textarea>
                </div>

                <div className="flex items-center space-x-4 p-6 bg-gold/5 rounded-2xl border border-gold/10">
                  <CreditCard className="text-gold flex-shrink-0" />
                  <p className="text-xs text-navy/70 leading-relaxed font-medium">
                    Note: After submission, you will receive a confirmation email with multiple payment options including Bank Transfer, Stripe, and Flutterwave.
                  </p>
                </div>

                <button type="submit" className="w-full bg-navy text-white font-black py-5 rounded-2xl text-xl hover:bg-slate-800 shadow-2xl shadow-navy/20 transition-all uppercase tracking-widest">
                  Confirm Enrollment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enroll;
