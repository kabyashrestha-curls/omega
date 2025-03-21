"use client";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import CallToAction from '@/components/calltoaction';
import RecentProjects from '@/components/RecentProejcts';
import RecentPosts from '@/components/RecentPosts';

interface Article {
  id: number;
  article_title: string;
  subtitle: string;
  content: string; // Assuming content contains HTML
  image_url: string | null;
  created_at: string;
  category: string;
  user_id: number;
}

export default function ArticleDetail({ params }: { params: { slug: string } }) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { slug } = params;

  useEffect(() => {
    const fetchArticleDetail = async () => {
      try {
        const res = await fetch(`/api/get-article-by-slug/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setArticle(data);
          setLoading(false);
        } else {
          throw new Error('Article not found');
        }
      } catch (error) {
        console.error('Error fetching article detail:', error);
        router.push('/dashboard/manage-articles');
      }
    };

    if (slug) {
      fetchArticleDetail();
    }
  }, [slug, router]);

  const renderSkeleton = () => (
    <section className="container mx-auto bg-slate-700">
      {/* Full-width cover image */}
      <div className="relative">
        <div className="w-full h-64 bg-slate-600 animate-pulse" />
        <h1 className="absolute bottom-4 left-4 text-4xl font-bold bg-opacity-75 p-4 rounded text-white">
          <div className="h-8 bg-slate-600 animate-pulse" />
        </h1>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left column with main content */}
        <div className="col-span-2 bg-slate-300 p-6 shadow-lg">
          <div className="h-6 bg-slate-600 animate-pulse mb-4" />
          <div className="h-4 bg-slate-600 animate-pulse mb-4" />
          <div className="prose prose-lg max-w-none p-5 bg-slate-200 text-slate-800 rounded-lg">
            <div className="h-48 bg-slate-600 animate-pulse" />
          </div>
        </div>

        {/* Right column with Contact Form */}
        <div className="hidden md:block col-span-1 bg-gray-800 p-6 shadow-lg rounded-lg">
          <div className="h-6 bg-slate-600 animate-pulse mb-4" />
          
          <div className="h-12 bg-slate-600 animate-pulse" />
        </div>
      </div>
    </section>
  );

  return loading ? renderSkeleton() : (
    <section className="container mx-auto bg-slate-700">
      {/* Full-width cover image */}
      <div className="relative">
        {article?.image_url && (
          <img
            src={article.image_url}
            alt={article.article_title}
            className="w-full h-64 object-cover shadow-lg"
          />
        )}
        <h1 className="absolute bottom-4 left-4 text-4xl font-bold bg-gray-900 bg-opacity-75 p-4 rounded text-white">
          {article?.article_title}
        </h1>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Left column with main content */}
        <div className="col-span-2 bg-slate-300 p-6 shadow-lg">
          <Link href={`/categories/${article?.category}`}>
            <p className="text-blue-500 hover:text-blue-700 cursor-pointer mb-4">
              {article?.category}
            </p>
          </Link>
          <p className="text-xl text-slate-800 mb-4">{article?.subtitle}</p>
          <div
            className="prose prose-lg max-w-none p-5 bg-slate-200 text-slate-800 rounded-lg"
            dangerouslySetInnerHTML={{ __html: article?.content ?? '' }}
          />
        </div>

        {/* Right column with Contact Form */}
        <div className=" md:block col-span-1 bg-gray-800 p-6 shadow-lg rounded-lg">
        <div className='mb-8'><CallToAction></CallToAction></div>
        <div><RecentPosts></RecentPosts></div> 
        </div>
      </div>
    </section>
  );
}
