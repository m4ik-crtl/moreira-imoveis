import React from 'react';
import { Quote, Star } from 'lucide-react';
import { COMPANY_INFO, GOOGLE_REVIEWS } from '../data/properties';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#F7F5F0] border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
              Reputação Comprovada
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413]">
              Quem negociou com a gente recomenda
            </h2>
          </div>

          {/* Authentic Google Rating Summary Pill */}
          <div className="inline-flex items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-neutral-200/90 shadow-xs self-start md:self-auto">
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A438] text-[#D4A438]" />
                ))}
              </div>
              <p className="text-xs text-neutral-500 mt-1">
                Baseado em <strong className="text-[#141413]">{COMPANY_INFO.googleReviewCount} avaliações</strong> no Google
              </p>
            </div>
            <div className="pl-4 border-l border-neutral-200">
              <span className="font-display text-3xl font-bold text-[#141413] tabular-nums">
                {COMPANY_INFO.googleRating}
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Excelente
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4A438] text-[#D4A438]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#C8B58A]/60" />
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#141413] text-[#C8B58A] text-xs font-bold flex items-center justify-center shrink-0">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141413] truncate">{review.author}</p>
                  <p className="text-[11px] text-neutral-500">{review.source}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
