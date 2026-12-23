import React from 'react';
import { Link } from 'react-router-dom';
import { POSTS, BLOG_PAGE } from '../blog/posts';
import { useLang } from '../contexts/LanguageContext';
import { formatDate } from '../lib/date';

export default function BlogList() {
  const { lang } = useLang();
  const bp = BLOG_PAGE[lang];
  const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <section className="on-paper pt-32 md:pt-44 pb-24 md:pb-36" data-tone="paper">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-x-14 gap-y-7 items-end">
          <h1 className="h1 lg:col-span-7">{bp.title}</h1>
          <p className="lead lg:col-span-5">{bp.subtitle}</p>
        </div>
        <div className="mt-16 md:mt-24">
          {sorted.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="reveal rule group grid lg:grid-cols-12 gap-x-14 gap-y-3 py-9 md:py-11">
              <div className="lg:col-span-7">
                <h2 className="h3 !text-[clamp(1.55rem,2.6vw,2.4rem)] !leading-[1.14] group-hover:text-[color:var(--acc)] transition-colors">{post.title[lang]}</h2>
                <p className="small soft mt-3">{post.category[lang]}, {formatDate(post.date, lang)}, {post.readTime} {bp.readTime}</p>
              </div>
              <p className="soft lg:col-span-5 lg:pt-1.5">{post.excerpt[lang]}</p>
            </Link>
          ))}
        </div>
        <Link to="/" className="link mt-8">{bp.back}</Link>
      </div>
    </section>
  );
}
