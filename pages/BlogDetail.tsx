
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

const BlogDetail: React.FC = () => {
  const { id } = useParams();

  // Simulated content
  const post = {
    title: "Top 5 High-Demand VA Skills to Learn in 2024",
    date: "Oct 12, 2023",
    author: "PROYAL CONCEPT",
    image: "https://picsum.photos/1200/600?remote",
    content: `
      <p className="mb-6">The digital landscape is changing at an unprecedented pace. For virtual assistants looking to stay relevant and command higher rates, specialized skills are no longer optional—they are mandatory.</p>
      
      <h2 className="text-2xl font-bold text-navy mt-10 mb-4">1. Project Management & Notion Mastery</h2>
      <p className="mb-6">Clients today aren't just looking for someone to check boxes; they want someone who can organize their chaos. Tools like Notion, Trello, and Asana are the backbones of successful remote teams. Mastering these workflows makes you indispensable.</p>
      
      <h2 className="text-2xl font-bold text-navy mt-10 mb-4">2. AI-Assisted Content Creation</h2>
      <p className="mb-6">Artificial Intelligence isn't here to replace you—it's here to empower you. VAs who know how to prompt ChatGPT, Claude, and Midjourney to produce high-quality drafts and designs will work twice as fast as their peers.</p>
      
      <h2 className="text-2xl font-bold text-navy mt-10 mb-4">3. Specialized Technical Support</h2>
      <p className="mb-6">From setting up automated email funnels in Mailchimp to managing e-commerce backend operations on Shopify, technical specialization is where the premium rates are found.</p>
      
      <blockquote className="border-l-4 border-gold bg-slate-50 p-6 italic text-navy font-medium my-10 rounded-r-2xl">
        "Your niche is your wealth. The more specific your skill set, the more valuable you become to global clients."
      </blockquote>
      
      <p className="mb-6">In the PROYAL Virtual Assistance Academy, we don't just teach the basics. We dive deep into these high-income skills to ensure our graduates lead the industry.</p>
    `
  };

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-gold font-bold mb-10 transition-colors">
          <ArrowLeft size={18} className="mr-2" /> Back to Blog
        </Link>

        <article>
          <div className="space-y-6 mb-12">
            <div className="flex items-center space-x-4 text-sm text-slate-400 font-medium">
              <span className="flex items-center bg-slate-100 px-3 py-1 rounded-full"><Calendar size={14} className="mr-2" /> {post.date}</span>
              <span className="flex items-center bg-slate-100 px-3 py-1 rounded-full"><User size={14} className="mr-2" /> {post.author}</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-navy leading-tight">{post.title}</h1>
          </div>

          <div className="rounded-3xl overflow-hidden mb-12 shadow-2xl">
            <img src={post.image} alt={post.title} className="w-full h-auto" />
          </div>

          <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }}>
          </div>

          <div className="mt-20 border-t border-slate-100 pt-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <p className="font-black text-navy uppercase text-sm tracking-widest">Share this post:</p>
                <div className="flex space-x-3">
                  <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-gold hover:text-navy transition-all"><Facebook size={18} /></a>
                  <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-gold hover:text-navy transition-all"><Twitter size={18} /></a>
                  <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-gold hover:text-navy transition-all"><Linkedin size={18} /></a>
                </div>
              </div>
              <Link to="/academy/enroll" className="bg-gold text-navy px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all">
                Join the Academy
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetail;
