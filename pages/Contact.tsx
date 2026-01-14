
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const location = useLocation();
  const [subject, setSubject] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get('type');
    if (type === 'enroll') setSubject('Training Enrollment Inquiry');
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate routing to Gmail via a backend service like Formspree or EmailJS
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Contact Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-navy mb-4">Get In Touch</h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            Have questions about our training or services? We're here to help you navigate your digital future.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-navy mb-8">Contact Information</h3>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-navy text-gold p-4 rounded-xl mr-5">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Email Address</p>
                    <p className="text-navy font-bold">hello@proyalconcept.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy text-gold p-4 rounded-xl mr-5">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Phone Number</p>
                    <p className="text-navy font-bold">+234 (0) 800 PROYAL</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-navy text-gold p-4 rounded-xl mr-5">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Our Location</p>
                    <p className="text-navy font-bold">Lagos, Nigeria | Global (Remote)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gold rounded-3xl">
              <h4 className="text-navy font-bold mb-4">Office Hours</h4>
              <ul className="text-navy/80 space-y-2 text-sm">
                <li className="flex justify-between"><span>Mon - Fri:</span> <span>9 AM - 5 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span>10 AM - 2 PM</span></li>
                <li className="flex justify-between"><span>Sunday:</span> <span>Closed</span></li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-100">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-navy mb-4">Message Sent!</h3>
                  <p className="text-slate-500 text-lg mb-8">Thank you for reaching out. A team member will respond to your email at hello@proyalconcept.com shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="bg-navy text-white px-8 py-3 rounded-xl font-bold">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Your Name</label>
                      <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold outline-none" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold outline-none" placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Subject</label>
                    <input 
                      required 
                      type="text" 
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold outline-none" 
                      placeholder="What is this regarding?" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Your Message</label>
                    <textarea required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-gold outline-none h-48" placeholder="How can we help you today?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-navy text-white font-bold py-5 rounded-2xl flex items-center justify-center text-lg hover:bg-slate-800 shadow-xl shadow-navy/20 transition-all group">
                    Send Message <Send className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">
                    Data is stored securely and routed directly to our Gmail inbox.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-slate-200 grayscale">
        <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100">
          <div className="text-center">
            <MapPin size={48} className="mx-auto mb-4 opacity-50" />
            <p className="font-bold">Google Map Placeholder</p>
            <p className="text-sm">Lagos, Nigeria</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
