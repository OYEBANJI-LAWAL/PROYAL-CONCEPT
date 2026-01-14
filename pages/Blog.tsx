
import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      title: "Top 5 High-Demand VA Skills to Learn in 2024",
      date: "Oct 12, 2023",
      author: "PROYAL CONCEPT",
      image: "https://picsum.photos/600/400?remote",
      excerpt: "The digital landscape is changing. Here is what international clients are looking for right now."
    },
    {
      title: "How to Build an Effective Remote Workflow",
      date: "Sep 28, 2023",
      author: "PROYAL CONCEPT",
      image: "https://picsum.photos/600/400?laptop",
      excerpt: "Efficiency is key to longevity in the virtual assistance space. Discover our proven framework."
    },
    {
      title: "A Business Owner's Guide to Hiring a VA",
      date: "Sep 15, 2023",
      author: "PROYAL CONCEPT",
      image: "https://picsum.photos/600/400?meeting",
      excerpt: "Everything you need to know before you hire your first remote staff to ensure success."
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h1 className="text-4xl font-bold text-navy mb-4">The PROYAL Blog</h1>
            <p className="text-slate-600">Insights, tips, and updates from the world of remote work.</p>
          </div>
          <div className="flex space-x-2">
            {['All', 'Training', 'Hire Talent', 'Digital Trends'].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-full text-sm font-medium border border-slate-200 hover:bg-gold hover:border-gold transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-6 relative aspect-video">
                <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-xs text-slate-400">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                  <span className="flex items-center"><User size={14} className="mr-1" /> {post.author}</span>
                </div>
                <h3 className="text-xl font-bold text-navy group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{post.excerpt}</p>
                <button className="flex items-center font-bold text-navy text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                  Read More <ArrowRight size={16} className="ml-2 text-gold" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
