"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { fetchBlogs } from '@/lib/api';
import { BlogPost } from '@/types/blog';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';

export const BlogPreview: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getLatestBlogs() {
      const data = await fetchBlogs();
      setBlogs(data.slice(0, 3));
      setLoading(false);
    }
    getLatestBlogs();
  }, []);

  return (
    <section className="py-16 bg-warm dark:bg-navy-dark border-b border-border-default/30 dark:border-border-default/10">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Title row */}
        <div className="flex justify-between items-end mb-12">
          <SectionHeading
            title="Latest Insights & Real Estate News"
            subtitle="Market Intelligence"
            className="mb-0"
          />
          <Link href="/blog" className="group flex items-center gap-1.5 font-accent font-bold text-xs uppercase tracking-wider text-navy dark:text-warm hover:text-gold transition-colors">
            All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* 3 Columns Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white dark:bg-navy-card rounded-[12px] h-[340px] animate-pulse border border-border-default/20" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((post) => (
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

                {/* Body Details */}
                <div className="p-6 flex flex-col flex-1 gap-3">
                  {/* Meta items */}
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

                  {/* Title heading */}
                  <h3 className="font-display font-bold text-lg text-navy dark:text-warm group-hover:text-gold transition-colors duration-200 line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                      {post.title}
                    </Link>
                  </h3>

                  {/* Excerpt string */}
                  <p className="font-body text-xs md:text-sm text-text-secondary dark:text-text-secondary leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More Link */}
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

      </div>
    </section>
  );
};
