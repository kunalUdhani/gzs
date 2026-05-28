import React, { useEffect, useState, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowUpRight, FiHeart, FiShare2 } from 'react-icons/fi';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';

import Navbar from '@components/Navbar';
import Footer from '@components/Footer';
import Breadcrumb from '@components/Breadcrumb';
import { usePageTheme } from '@context/ThemeContext';
import BlogCard from '@components/BlogCard';
import GalleryCard from '@components/GalleryCard';

import { getAllBlogs } from '@data/blogService';
import { galleryImages } from '@data/blogData';
import placeholderWhite from '@assets/images/placeholderWhite.svg';

import ArticleHero from '../../components/blog/ArticleHero';
import ResponsiveGrid from '../../components/common/ResponsiveGrid';
import Sidebar from '../../components/blog/Sidebar';
import EngagementBar from '../../components/blog/EngagementBar';
import Comments from '../../components/blog/Comments';
import RelatedStrip from '../../components/blog/RelatedStrip';
import './blog.css';

import { blogApi } from '@services/api/blogApi';

const BlogPost = () => {
  const { id } = useParams();
  usePageTheme('blog');
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [featured, setFeatured] = useState([]);
  const galleryRef = useRef(null);

  useEffect(() => {
    const fetchPost = async () => {
      let activePost = null;
      let all = [];

      try {
        const data = await blogApi.getBlogDetail(id);
        if (data) {
          activePost = data;
        }
      } catch (err) {
        console.warn('API getBlogDetail failed, falling back to mock:', err);
      }

      if (!activePost) {
        try {
          const { mockApiService: legacyMock } = await import('@services/mockApiService');
          const allBlogs = await legacyMock.getAllBlogs();
          all = allBlogs;
          activePost = allBlogs.find(b => String(b.id) === String(id));
        } catch (err) {
          console.warn('mockApiService failed:', err);
        }
      }

      if (!activePost) {
        all = getAllBlogs();
        activePost = all.find(b => String(b.id) === String(id));
      }

      if (all.length === 0) {
        all = getAllBlogs();
      }

      setPost(activePost ? { ...activePost, image: activePost.image || placeholderWhite } : null);
      
      const otherBlogs = all.filter(b => String(b.id) !== String(id));
      setRelated(otherBlogs.slice(0, 3).map(b => ({ ...b, image: b.image || placeholderWhite })));
      setFeatured(all.slice(0, 4).map(b => ({ ...b, image: b.image || placeholderWhite })));
    };

    fetchPost();
  }, [id]);

  const scrollGallery = dir => {
    if (galleryRef.current) {
      galleryRef.current.scrollBy({ left: dir === 'next' ? 320 : -320, behavior: 'smooth' });
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center">
        <p className="text-[var(--theme-text-muted)]">Blog post not found.</p>
      </div>
    );
  }

  return (
    <div className="theme-blog min-h-screen font-inter text-[var(--theme-text)]">
      <Navbar />
      {/* Hero */}
      <ArticleHero article={post} />
      {/* Main content with sidebar */}
      <ResponsiveGrid
        left={
          <section className="section-padding bg-[var(--theme-bg)]">
            <div className="container-global grid lg:grid-cols-[1fr_320px] gap-12 items-start">
              {/* Left column */}
              <div className="min-w-0">
                <Breadcrumb
                  items={[
                    { label: 'Home', to: '/' },
                    { label: 'Blog', to: '/blog' },
                    { label: post.title || 'Post' },
                  ]}
                  className="mb-4"
                />
                {/* Article body – placeholder rendering */}
                <article 
                  className="prose max-w-none text-[var(--theme-text-muted)] leading-relaxed space-y-4" 
                  dangerouslySetInnerHTML={{ 
                    __html: post.content || post.body || `
                      <p class="text-lg font-medium text-[var(--theme-text)] mb-4">${post.description}</p>
                      <p>As gaming hardware continues to evolve, developers are pushing the boundaries of what is possible in open-world game design. By leveraging next-gen SSDs, unified memory architectures, and hardware-accelerated ray tracing, virtual worlds are becoming more seamless, visually stunning, and interactive than ever before.</p>
                      <h3 class="text-xl font-bold text-[var(--theme-text)] mt-6 mb-2">Technological Breakthroughs</h3>
                      <p>One of the most significant advancements is the elimination of visible loading screens. Techniques like stream-in-place allow engines to render high-detail assets directly as the player moves through the environment, creating a truly uninterrupted journey. Furthermore, advanced AI systems now govern non-player characters, giving them realistic daily routines, dynamic responses to weather conditions, and adaptive combat strategies.</p>
                      <h3 class="text-xl font-bold text-[var(--theme-text)] mt-6 mb-2">The Player-Driven Narrative</h3>
                      <p>Modern open-world games are moving away from rigid, linear quest lines toward systemic, emergent gameplay. Players are empowered to tackle challenges in any order, using creative combinations of mechanics that developers might not have even anticipated. This freedom builds a deeper connection between the player and the virtual environment, making every playthrough unique.</p>
                    `
                  }} 
                />
                {/* CTA block */}
                <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-neutral-100 mb-12">
                  <div>
                    <h3 className="text-xl font-black uppercase text-[var(--theme-text)] mb-2 tracking-wide">
                      Have Something Worth Sharing?
                    </h3>
                    <p className="text-[var(--theme-text-muted)] text-sm font-medium">
                      Write guides, reviews, or analysis for the GzoneSphere community.
                    </p>
                  </div>
                  <Link
                    to="/write-blog"
                    className="gzs-btn-primary shrink-0 no-underline text-sm font-bold tracking-wider rounded-sm !py-3 !px-6 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-dark)] text-white flex items-center justify-center gap-2 block max-sm:w-full"
                  >
                    WRITE A BLOG <FiArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                {/* Game Gallery */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black uppercase text-[var(--theme-text)] tracking-wide">
                    Game Gallery
                  </h2>
                  <div className="flex gap-2">
                    <button onClick={() => scrollGallery('prev')} className="bl-icon-btn" aria-label="Previous">
                      <HiArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => scrollGallery('next')}
                      className="bl-icon-btn bg-[var(--theme-primary)] border-[var(--theme-primary)] text-[var(--theme-text-inverse)] hover:bg-[var(--theme-primary-dark)]"
                      aria-label="Next"
                    >
                      <HiArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div
                  ref={galleryRef}
                  className="flex gap-4 overflow-x-auto pb-4"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {galleryImages.map(item => (
                    <GalleryCard key={item.id} image={item.image} title={item.title} category={item.category} />
                  ))}
                </div>
                {/* Engagement bar */}
                <EngagementBar article={post} />
                {/* Comments */}
                <Comments articleId={post.id} />
              </div>
            </div>
          </section>
        }
        right={<Sidebar article={post} />}
      />
      {/* Related strip at bottom */}
      <RelatedStrip currentSlug={post.id} />
      <Footer isTransparent={true} />
    </div>
  );
};

export default BlogPost;
