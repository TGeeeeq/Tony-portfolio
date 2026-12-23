import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { POSTS, BLOG_PAGE } from '../blog/posts';
import { useLang } from '../contexts/LanguageContext';
import { formatDate } from '../lib/date';

export default function BlogPost() {
  const { lang } = useLang();
  const { slug } = useParams();
  const bp = BLOG_PAGE[lang];
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const blocks = post.body[lang] || post.body.cs || [];

  return (
    <article className="on-paper pt-32 md:pt-44 pb-24 md:pb-36" data-tone="paper">
      <div className="wrap">
        <div className="max-w-[60rem]">
          <p className="small soft">{post.category[lang]}, {formatDate(post.date, lang)}, {post.readTime} {bp.readTime}</p>
          <h1 className="h2 mt-4">{post.title[lang]}</h1>
          <p className="h3 mt-7 max-w-[30em] !leading-[1.4] !font-[350]">{post.excerpt[lang]}</p>
        </div>
        <div className="rule mt-12 pt-12 max-w-[42rem] lg:ml-[33%] space-y-6 text-[18px] leading-[1.7]">
          {blocks.map((b, i) => <Block key={i} block={b} />)}
          <div className="rule !mt-16 pt-4"><Link to="/blog" className="link">{bp.backToList}</Link></div>
        </div>
      </div>
    </article>
  );
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="h3 !text-[1.75rem] !mt-14">{block.text}</h2>;
    case 'p':
      return <p>{block.text}</p>;
    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((it, i) => <li key={i} className="pl-6 relative before:content-[''] before:absolute before:left-0 before:top-[0.85em] before:w-3 before:h-px before:bg-current">{it}</li>)}
        </ul>
      );
    case 'callout':
      return <p className="on-carbon rounded-[5px] p-7 md:p-9 !my-10 h3 !leading-[1.42] !font-[370]">{block.text}</p>;
    case 'quote':
      return <p className="h3 !mt-10 text-[color:var(--acc)]">{block.text}</p>;
    case 'cta':
      return <a href={block.href} target="_blank" rel="noreferrer" className="btn btn-solid">{block.text} <ExternalLink size={16} aria-hidden="true" /></a>;
    case 'video':
      return (
        <figure className="!my-10">
          <video src={block.src} poster={block.poster} controls preload="metadata" playsInline className="w-full rounded-[5px] bg-black" />
          {block.caption && <figcaption className="small soft mt-3">{block.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
}
