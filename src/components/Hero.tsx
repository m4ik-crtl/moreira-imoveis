import React, { useState } from 'react';
import { Award, MapPin, Search, ShieldCheck, Star } from 'lucide-react';
import { COMPANY_INFO, PropertyCategory, PropertyPurpose } from '../data/properties';

interface HeroProps {
  onSearch: (filters: {
    purpose: 'Todos' | PropertyPurpose;
    category: 'Todos' | PropertyCategory;
    query: string;
  }) => void;
  onQuickFilter: (preset: 'represa' | 'casas' | 'alugar' | 'rurais') => void;
}

const CATEGORIES: Array<'Todos' | PropertyCategory> = [
  'Todos',
  'Rancho',
  'Casa',
  'Chácara',
  'Sítio',
  'Terreno',
  'Sala Comercial',
];

export const Hero: React.FC<HeroProps> = ({ onSearch, onQuickFilter }) => {
  const [purpose, setPurpose] = useState<'Todos' | PropertyPurpose>('Todos');
  const [category, setCategory] = useState<'Todos' | PropertyCategory>('Todos');
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ purpose, category, query });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#141413]"
    >
      {/* Bespoke High-Resolution Architectural Background */}
      <img
        src="/images/hero-caconde.jpg"
        alt="Rancho de alto padrão à beira da Represa Graminha em Caconde, SP"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />
      {/* Multi-layer Editorial Scrim for effortless WCAG contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/92 via-[#141413]/75 to-[#141413]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-transparent to-[#141413]/45" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl animate-fade-up">
          {/* Trust Eyebrow */}
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C8B58A]/35 text-[12px] font-medium text-[#F7F5F0] mb-6">
            <span className="inline-flex items-center gap-1.5 text-[#C8B58A] font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              Caconde/SP &amp; Represa Graminha
            </span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#C8B58A] text-[#C8B58A]" />
              {COMPANY_INFO.googleRating} ({COMPANY_INFO.googleReviewCount} avaliações Google)
            </span>
          </div>

          {/* Proper H1 with corrected Portuguese */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-semibold text-[#F7F5F0] leading-[1.05] tracking-[-0.01em]">
            Imóveis sob medida para os{' '}
            <span className="italic text-[#C8B58A] font-medium">seus sonhos</span> em Caconde.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            Ranchos pé na água na Represa Graminha, casas residenciais, chácaras, sítios e pontos
            comerciais selecionados com curadoria, segurança jurídica e atendimento personalizado.
          </p>
        </div>

        {/* High-Contrast Smart Search Bar (Completely fixing the illegible dark-on-dark old search) */}
        <form
          onSubmit={handleSubmit}
          className="mt-9 max-w-5xl rounded-2xl bg-[#F7F5F0] p-3 sm:p-4 shadow-2xl shadow-black/40 border border-[#C8B58A]/40"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Finalidade */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-purpose"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 px-3 pt-1"
              >
                Finalidade
              </label>
              <select
                id="hero-purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as 'Todos' | PropertyPurpose)}
                className="w-full px-3 py-2 text-sm font-semibold text-[#141413] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="Todos">Comprar ou Alugar</option>
                <option value="Comprar">Comprar imóvel</option>
                <option value="Alugar">Alugar imóvel</option>
              </select>
            </div>

            {/* Tipo */}
            <div className="md:col-span-3 md:border-l md:border-neutral-300/80">
              <label
                htmlFor="hero-category"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 px-3 pt-1"
              >
                Tipo de imóvel
              </label>
              <select
                id="hero-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as 'Todos' | PropertyCategory)}
                className="w-full px-3 py-2 text-sm font-semibold text-[#141413] bg-transparent focus:outline-none cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'Todos' ? 'Todos os tipos' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Palavra-chave / Código / Bairro */}
            <div className="md:col-span-4 md:border-l md:border-neutral-300/80">
              <label
                htmlFor="hero-query"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 px-3 pt-1"
              >
                Bairro, código ou diferencial
              </label>
              <input
                id="hero-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex.: Represa, Centro, Piscina, MV:356..."
                className="w-full px-3 py-2 text-sm text-[#141413] placeholder:text-neutral-400 bg-transparent focus:outline-none"
              />
            </div>

            {/* Submit Button (Proper Portuguese!) */}
            <div className="md:col-span-2 flex items-stretch">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#2A2825] transition-colors cursor-pointer shadow-md"
              >
                <Search className="w-4 h-4 text-[#C8B58A]" />
                Buscar
              </button>
            </div>
          </div>
        </form>

        {/* Quick Preset Chips + Credentials */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 max-w-5xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-white/60 mr-1">Buscas populares:</span>
            {[
              { id: 'represa' as const, label: 'Ranchos na Represa' },
              { id: 'casas' as const, label: 'Casas à Venda' },
              { id: 'alugar' as const, label: 'Imóveis para Alugar' },
              { id: 'rurais' as const, label: 'Chácaras & Sítios' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => onQuickFilter(chip.id)}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white/90 border border-white/15 hover:border-[#C8B58A] hover:text-[#C8B58A] backdrop-blur-sm transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C8B58A]" />
              {COMPANY_INFO.creci}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#C8B58A]" />
              Atendimento Direto
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
