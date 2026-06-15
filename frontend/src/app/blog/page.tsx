"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { fetchBlogs } from '@/lib/api';
import { BlogPost } from '@/types/blog';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

export default function BlogIndexPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    async function getBlogsData() {
      setLoading(true);
      const data = await fetchBlogs();
      setBlogs(data);
      setLoading(false);
    }
    getBlogsData();
  }, []);

  const categories = [
    { slug: 'all', name: 'All Articles' },
    { slug: 'buying-guide', name: 'Buying Guides' },
    { slug: 'market-update', name: 'Market Updates' },
    { slug: 'trends', name: 'Market Trends' },
  ];

  const filteredBlogs = activeCategory === 'all'
    ? blogs
    : blogs.filter(b => b.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Banner */}
        <section className="bg-navy text-white py-20 text-center relative overflow-hidden border-b border-gold/10">
          <div className="absolute inset-0 bg-hero-gradient opacity-90 z-0" />
          <div className="relative z-10 max-w-[1360px] mx-auto px-6">
            <span className="text-xs font-accent font-bold uppercase tracking-[0.2em] text-gold mb-3 block">
              Market Intelligence
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
              Property Insights & Market Updates
            </h1>
            <p className="font-body text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Read editorial guidelines, RERA policy news, and investment briefs from our Noida consulting office.
            </p>
          </div>
        </section>

        {/* Content catalog */}
        <section className="max-w-[1360px] mx-auto px-6 py-16">
          
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => setActiveCategory(c.slug)}
                className={`px-4 py-2 text-xs font-accent font-bold uppercase tracking-wider rounded-[4px] border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeCategory === c.slug
                    ? 'bg-gold border-gold text-white shadow-md'
                    : 'bg-white dark:bg-navy-card border-border-default dark:border-border-default/50 text-text-secondary hover:border-gold hover:text-gold'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Grid listing */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[350px]">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white dark:bg-navy-card rounded-[12px] h-[340px] animate-pulse border border-border-default/20" />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-16 border border-dashed border-border-default/60 rounded-[12px] min-h-[250px]">
              <BookOpen className="w-12 h-12 text-text-muted mb-4" />
              <h3 className="font-display font-bold text-xl text-navy dark:text-warm mb-1">
                No Articles Found
              </h3>
              <p className="text-sm text-text-muted">
                No blog articles are currently available in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-navy-card rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden group"
                >
                  {/* Cover Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-parchment dark:bg-navy-surface">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <Badge variant="gold" className="bg-navy/85 border border-gold/30 text-[10px] py-0.5 px-2.5 backdrop-blur-sm">
                        {post.category === 'buying-guide' ? 'Buying Guide' : post.category === 'market-update' ? 'Market Update' : 'Market Trends'}
                      </Badge>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-1 gap-3">
                    <div className="flex gap-4 text-[11px] font-accent font-bold uppercase tracking-wider text-text-muted">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-navy dark:text-warm group-hover:text-gold transition-colors duration-200 line-clamp-2 leading-snug">
                      <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                        {post.title}
                      </Link>
                    </h3>

                    <p className="font-body text-xs md:text-sm text-text-secondary dark:text-text-secondary leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-auto pt-3 border-t border-border-default/45 dark:border-border-default/10 flex items-center gap-1 text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary hover:text-gold transition-colors group/link"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        </section>

      </main>
      <Footer />
    </>
  );
}
