import React, { useMemo } from 'react';
import { getAllBlogs } from '@data/blogService';
import BlogCard from '@components/BlogCard';

export default function RelatedStrip({ currentSlug }) {
  const related = useMemo(() => {
    const all = getAllBlogs();
    return all.filter(p => String(p.id) !== String(currentSlug)).slice(0, 3);
  }, [currentSlug]);

  return (
    <section className="section-padding bg-[var(--theme-bg)] border-t border-[var(--theme-border)]">
      <div className="container-global">
        <h2 className="text-2xl font-black uppercase text-[var(--theme-text)] mb-6 tracking-wide">
          More From GzoneSphere
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map(p => (
            <BlogCard
              key={p.id}
              id={p.id}
              image={p.image}
              title={p.title}
              description={p.description}
              likes={p.likes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
