import { useState } from 'react';
import { Star } from 'lucide-react';
import { CATEGORY_OPTIONS, CUSTOMER_REVIEWS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import type { Locale, RingCategoryId } from '../types/jewelry';

interface ReviewsViewProps {
  locale: Locale;
}

export function ReviewsView({ locale }: ReviewsViewProps) {
  const copy = UI_COPY[locale];
  const [filterType, setFilterType] = useState<'all' | RingCategoryId>('all');

  const visibleReviews =
    filterType === 'all'
      ? CUSTOMER_REVIEWS
      : CUSTOMER_REVIEWS.filter((r) => r.ringType === filterType);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E7E2DA] pb-8 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            {copy.reviews.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#57534E]">{copy.reviews.subtitle}</p>
        </div>

        <div className="border border-[#E7E2DA] bg-white px-5 py-3.5">
          <div className="text-[11px] uppercase tracking-wider text-[#78716C]">
            {copy.reviews.avgScoreLabel}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="tabular-nums font-display text-2xl font-semibold text-[#1C1917]">
              5.0 / 5.0
            </span>
            <div className="flex items-center gap-0.5 text-[#9A7442]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterType('all')}
          className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
            filterType === 'all'
              ? 'border-[#1C1917] bg-[#1C1917] text-white'
              : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#9A7442]'
          }`}
        >
          {copy.reviews.allFilter}
        </button>
        {CATEGORY_OPTIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilterType(c.id)}
            className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              filterType === c.id
                ? 'border-[#1C1917] bg-[#1C1917] text-white'
                : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#9A7442]'
            }`}
          >
            {c.label[locale]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between border border-[#E7E2DA] bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#1C1917]">
                    {review.customerName}
                  </h2>
                  <div className="text-xs text-[#78716C]">
                    {review.location} · {review.date}
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-[#9A7442]" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#44403C]">
                “{review.comment[locale]}”
              </p>
            </div>

            <div className="mt-5 border-t border-[#F0ECE5] pt-3 text-xs text-[#78716C]">
              <span className="font-mono text-[#57534E]">{review.productSku}</span>
              <span aria-hidden="true"> · </span>
              <span>{review.productTitle[locale]}</span>
              <span aria-hidden="true"> · </span>
              <span>{review.verifiedLabel[locale]}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
