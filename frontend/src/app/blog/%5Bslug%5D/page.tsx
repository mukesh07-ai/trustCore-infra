import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, Clock, ArrowLeft, BookOpen } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { InquiryForm } from '@/components/ui/InquiryForm';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { fetchBlogBySlug, fetchBlogs } from '@/lib/api';
import { Badge } from '@/components/ui/Badge';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const resolvedParams = await params;
  const post = await fetchBlogBySlug(resolvedParams.slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      images: [{ url: post.coverImage }],
    }
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const resolvedParams = await params;
  const post = await fetchBlogBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Fetch recent articles for sidebar
  const allBlogs = await fetchBlogs();
  const recentBlogs = allBlogs
    .filter((b) => b.slug !== post.slug)
    .slice(0, 3);

  const breadcrumbs = [
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` }
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Banner with cover background image */}
        <section className="relative h-[30vh] bg-navy-dark">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/45 to-transparent" />
          
          <div className="absolute bottom-8 left-0 right-0 z-10">
            <div className="max-w-[1360px] mx-auto px-6">
              <Badge variant="gold" className="bg-navy/85 border border-gold/40 mb-3">
                {post.category === 'buying-guide' ? 'Buying Guide' : post.category === 'market-update' ? 'Market Update' : 'Market Trends'}
              </Badge>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white max-w-4xl leading-tight">
                {post.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Content details split */}
        <section className="max-w-[1360px] mx-auto px-6 py-10">
          
          {/* Breadcrumb navigator */}
          <div className="flex justify-between items-center mb-6">
            <BreadcrumbNav items={breadcrumbs} />
            <Link href="/blog" className="flex items-center gap-1 text-xs font-accent font-bold uppercase tracking-wider text-text-muted hover:text-gold transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Blog
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6">
            
            {/* Left Column: Post body content */}
            <article className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Meta information row */}
              <div className="flex flex-wrap gap-4 text-xs font-accent font-bold uppercase tracking-wider text-text-muted border-y border-border-default/45 dark:border-border-default/15 py-3">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gold" />
                  Published: {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-gold" />
                  Author: {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold" />
                  Read Time: {post.readTime}
                </span>
              </div>

              {/* Editorial Body Prose */}
              <div className="font-body text-sm md:text-base text-text-secondary dark:text-text-secondary leading-relaxed flex flex-col gap-6 whitespace-pre-line border-b border-border-default/45 dark:border-border-default/15 pb-12">
                {post.content}
              </div>

            </article>

            {/* Right Column: Sidebar Inquiry & Recent articles */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              
              {/* Lead captures Form */}
              <div className="bg-white dark:bg-navy-card p-6 md:p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-lg">
                <h3 className="font-display font-bold text-lg text-navy dark:text-warm mb-1 leading-snug">
                  Advisory Callback Request
                </h3>
                <p className="font-body text-xs text-text-muted mb-6 leading-relaxed">
                  Have questions about this article or Noida real estate rules? Get a callback from our consultant.
                </p>
                <InquiryForm source="blog" projectSlug={post.slug} />
              </div>

              {/* Recent articles links list */}
              {recentBlogs.length > 0 && (
                <div className="bg-white dark:bg-navy-card p-6 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-md">
                  <h3 className="font-display font-bold text-lg text-navy dark:text-warm mb-4 leading-none border-b border-border-default/30 dark:border-border-default/10 pb-3">
                    Recent Articles
                  </h3>
                  <div className="flex flex-col gap-4">
                    {recentBlogs.map((b) => (
                      <Link
                        key={b.id}
                        href={`/blog/${b.slug}`}
                        className="group flex gap-3 items-center focus:outline-none"
                      >
                        <div className="relative w-16 h-12 rounded-[4px] overflow-hidden bg-parchment dark:bg-navy-surface shrink-0">
                          <Image
                            src={b.coverImage}
                            alt={b.title}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <h4 className="font-display font-semibold text-xs md:text-sm text-navy dark:text-warm group-hover:text-gold transition-colors duration-200 line-clamp-2 leading-tight">
                            {b.title}
                          </h4>
                          <span className="text-[10px] text-text-muted mt-1">{b.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </section>

      </main>
      <Footer />
    </>
  );
}
