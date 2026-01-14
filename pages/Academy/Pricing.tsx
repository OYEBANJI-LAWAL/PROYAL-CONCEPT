
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Info } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Early Bird",
      price: "35,000",
      original: "50,000",
      desc: "Perfect for students planning ahead.",
      features: [
        "Full 6-week intensive",
        "Weekly Live Zoom sessions",
        "Google Classroom access",
        "Recorded class replay",
        "Private community access",
        "Digital Certificate"
      ],
      popular: false,
      cta: "Grab the Offer"
    },
    {
      name: "Standard Access",
      price: "50,000",
      original: null,
      desc: "Our standard cohort enrollment plan.",
      features: [
        "Everything in Early Bird",
        "Direct Mentor access",
        "CV & Portfolio Review",
        "LinkedIn Optimization",
        "Access to Talent Pool",
        "Physical Certificate (Optional)"
      ],
      popular: true,
      cta: "Enroll Standard"
    },
    {
      name: "Premium Mentorship",
      price: "85,000",
      original: null,
      desc: "1-on-1 guidance for faster success.",
      features: [
        "Everything in Standard",
        "Two 1-on-1 strategy sessions",
        "Mock Interview session",
        "International client pitch deck",
        "VIP support for 3 months",
        "Job placement assistance"
      ],
      popular: false,
      cta: "Join as Premium"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-navy mb-4">Investment <span className="text-gold">Plans</span></h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your career goals. Each enrollment contributes to your transformation as a digital professional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <div key={i} className={`bg-white rounded-[2rem] p-8 lg:p-10 shadow-xl border-2 transition-all hover:-translate-y-2 ${plan.popular ? 'border-gold' : 'border-slate-100'}`}>
              {plan.popular && (
                <div className="bg-gold text-navy text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-navy mb-2">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-6">{plan.desc}</p>
              
              <div className="mb-8">
                {plan.original && (
                  <span className="text-slate-400 line-through text-sm">₦{plan.original}</span>
                )}
                <div className="flex items-baseline">
                  <span className="text-3xl font-bold text-navy">₦</span>
                  <span className="text-5xl font-black text-navy">{plan.price}</span>
                  <span className="text-slate-400 ml-1 text-sm font-medium">/Cohort</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start text-sm font-medium text-slate-600">
                    <div className="bg-gold/10 p-1 rounded-full mr-3 mt-0.5">
                      <Check size={14} className="text-gold" />
                    </div>
                    {f}
                  </div>
                ))}
              </div>

              <Link 
                to="/academy/enroll" 
                className={`block w-full text-center py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-gold text-navy shadow-lg shadow-gold/20 hover:bg-opacity-90' : 'bg-slate-100 text-navy hover:bg-slate-200'}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-navy text-white p-8 lg:p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-10">
          <div className="bg-gold/20 p-6 rounded-3xl">
            <Info className="text-gold w-12 h-12" />
          </div>
          <div className="flex-grow">
            <h4 className="text-2xl font-bold mb-3">Group & Corporate Enrollments</h4>
            <p className="text-slate-400 max-w-xl">
              Are you an organization looking to train your team or a faith-based institution seeking digital transformation? We offer custom pricing for group enrollments.
            </p>
          </div>
          <Link to="/contact" className="bg-white text-navy px-10 py-4 rounded-xl font-bold whitespace-nowrap hover:bg-slate-100 transition-colors">
            Get Group Quote
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
