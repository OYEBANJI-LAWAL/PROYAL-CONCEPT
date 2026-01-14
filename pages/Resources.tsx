
import React from 'react';
import { FileText, Download, Lock, Mail, Star, ExternalLink } from 'lucide-react';

const Resources: React.FC = () => {
  const resources = [
    { title: "VA Tool Stack 2024", type: "PDF Guide", desc: "The ultimate list of 50+ free tools for remote workers.", category: "Guides" },
    { title: "Service Proposal Template", type: "Docx", desc: "A ready-to-use template for your first client pitch.", category: "Templates" },
    { title: "Productivity Workbook", type: "Interactive PDF", desc: "Organize your workflow and master your time.", category: "Workbook" }
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-navy mb-4">Free Resources</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Kickstart your digital journey with our curated guides, templates, and workbooks designed for the modern professional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {resources.map((res, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <FileText size={80} />
              </div>
              <div className="text-xs font-bold text-gold uppercase tracking-widest mb-4">{res.category}</div>
              <h3 className="text-xl font-bold text-navy mb-2">{res.title}</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">{res.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{res.type}</span>
                <button className="bg-navy text-white p-3 rounded-lg hover:bg-gold hover:text-navy transition-all">
                  <Download size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Enrollment / Google Classroom Link */}
        <div className="bg-navy rounded-3xl p-8 lg:p-12 text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-8 md:mb-0 max-w-lg">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <Star className="text-gold mr-3" />
              Student Portal Access
            </h2>
            <p className="text-slate-400">Enrolled in our Academy? Log in to your Google Classroom dashboard to access your curriculum and community.</p>
          </div>
          <a 
            href="https://classroom.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-navy font-bold px-10 py-4 rounded-xl flex items-center hover:bg-slate-100 transition-all"
          >
            Go to Classroom <ExternalLink size={18} className="ml-2" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resources;
