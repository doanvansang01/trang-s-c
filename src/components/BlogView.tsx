import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { BlogArticle, Locale } from '../types/jewelry';
import { JewelryImage } from './JewelryImage';

interface BlogViewProps {
  locale: Locale;
  selectedArticle: BlogArticle | null;
  onSelectArticle: (article: BlogArticle | null) => void;
}

export function BlogView({
  locale,
  selectedArticle,
  onSelectArticle,
}: BlogViewProps) {
  const copy = UI_COPY[locale];
  const [categoryFilter, setCategoryFilter] = useState<'all' | BlogArticle['category']>('all');

  const categories: { id: 'all' | BlogArticle['category']; label: string }[] = [
    { id: 'all', label: copy.blog.allTab },
    { id: 'diamond', label: locale === 'vi' ? 'Kim cương & 4Cs' : 'Diamonds & 4Cs' },
    { id: 'material', label: locale === 'vi' ? 'Vàng & Platinum' : 'Gold & Platinum' },
    { id: 'sizing', label: locale === 'vi' ? 'Ni tay & Nhẫn cưới' : 'Sizing & Bridal' },
    { id: 'care', label: locale === 'vi' ? 'Bảo quản' : 'Care Guide' },
  ];

  if (selectedArticle) {
    return (
      <article className="mx-auto max-w-[860px] px-4 py-12 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{copy.blog.backToList}</span>
        </button>

        <div className="mt-6 text-xs text-[#78716C]">
          <span>{selectedArticle.publishedAt}</span>
          <span aria-hidden="true"> · </span>
          <span>
            {selectedArticle.readMinutes} {copy.blog.minRead}
          </span>
          {selectedArticle.isSampleData && (
            <>
              <span aria-hidden="true"> · </span>
              <span>{locale === 'vi' ? 'Bài viết mẫu tham khảo' : 'Sample Editorial Article'}</span>
            </>
          )}
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
          {selectedArticle.title[locale]}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#57534E]">
          {selectedArticle.excerpt[locale]}
        </p>

        <div className="mt-7 aspect-[16/9] w-full overflow-hidden border border-[#E7E2DA] bg-[#F7F5F2]">
          <JewelryImage
            src={selectedArticle.coverImage}
            alt={selectedArticle.title[locale]}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-6 border-t border-[#E7E2DA] pt-8">
          {selectedArticle.sections.map((sec) => (
            <div key={sec.heading.vi}>
              <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                {sec.heading[locale]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#44403C] sm:text-base">
                {sec.body[locale]}
              </p>
            </div>
          ))}
        </div>
      </article>
    );
  }

  const visibleArticles =
    categoryFilter === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === categoryFilter);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="border-b border-[#E7E2DA] pb-8">
        <h1 className="font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
          {copy.blog.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E]">{copy.blog.subtitle}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategoryFilter(cat.id)}
            className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              categoryFilter === cat.id
                ? 'border-[#1C1917] bg-[#1C1917] text-white'
                : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#9A7442]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {visibleArticles.map((art) => (
          <article
            key={art.id}
            className="flex flex-col border border-[#E7E2DA] bg-white"
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7F5F2]">
              <JewelryImage
                src={art.coverImage}
                alt={art.title[locale]}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="text-xs text-[#78716C]">
                  {art.publishedAt} · {art.readMinutes} {copy.blog.minRead}
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                  {art.title[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {art.excerpt[locale]}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onSelectArticle(art)}
                  className="text-xs font-semibold text-[#7F5E33] underline underline-offset-4 hover:text-[#1C1917]"
                >
                  {copy.blog.readMore}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
