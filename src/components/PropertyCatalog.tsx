import React from 'react';
import { Heart, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  Property,
  PropertyCategory,
  PropertyPurpose,
} from '../data/properties';
import { PropertyCard } from './PropertyCard';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';
export type PurposeTab = 'Todos' | PropertyPurpose | 'Favoritos';

interface PropertyCatalogProps {
  properties: Property[];
  totalCount: number;
  purposeTab: PurposeTab;
  onPurposeTabChange: (tab: PurposeTab) => void;
  category: 'Todos' | PropertyCategory;
  onCategoryChange: (category: 'Todos' | PropertyCategory) => void;
  regionFilter: 'all' | 'represa' | 'centro' | 'residencial' | 'rural';
  onRegionFilterChange: (r: 'all' | 'represa' | 'centro' | 'residencial' | 'rural') => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  sortBy: SortOption;
  onSortByChange: (s: SortOption) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onResetFilters: () => void;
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

const REGION_LABELS: Record<'represa' | 'centro' | 'residencial' | 'rural', string> = {
  represa: 'Represa Graminha',
  centro: 'Centro de Caconde',
  residencial: 'Bairros Residenciais',
  rural: 'Zona Rural & Barrânia',
};

export const PropertyCatalog: React.FC<PropertyCatalogProps> = ({
  properties,
  totalCount,
  purposeTab,
  onPurposeTabChange,
  category,
  onCategoryChange,
  regionFilter,
  onRegionFilterChange,
  searchQuery,
  onSearchQueryChange,
  sortBy,
  onSortByChange,
  favorites,
  onToggleFavorite,
  onSelectProperty,
  onResetFilters,
}) => {
  const hasActiveFilters =
    purposeTab !== 'Todos' ||
    category !== 'Todos' ||
    regionFilter !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <section id="imoveis" className="py-20 sm:py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
              Portfólio Selecionado · Caconde/SP
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413] tracking-tight">
              Conheça nossos imóveis
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 max-w-xl">
              Todos os valores, metragens e diferenciais organizados com transparência para facilitar
              sua decisão.
            </p>
          </div>

          {/* Purpose Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por finalidade"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EDEAE2] border border-neutral-200/80 self-start lg:self-auto"
          >
            {(['Todos', 'Comprar', 'Alugar', 'Favoritos'] as PurposeTab[]).map((tab) => {
              const active = purposeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onPurposeTabChange(tab)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-[#F7F5F0] shadow-sm'
                      : 'text-neutral-600 hover:text-[#141413]'
                  }`}
                >
                  {tab === 'Favoritos' && (
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        active ? 'fill-[#C8B58A] text-[#C8B58A]' : 'text-[#8C774B]'
                      }`}
                    />
                  )}
                  {tab}
                  {tab === 'Favoritos' && favorites.length > 0 && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold tabular-nums ${
                        active ? 'bg-[#C8B58A] text-[#141413]' : 'bg-white text-[#141413]'
                      }`}
                    >
                      {favorites.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Filter & Sort Bar */}
        <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Search input inside catalog */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Filtrar por bairro, código (MV:356) ou característica..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F5F0] border border-neutral-200/80 text-sm text-[#141413] placeholder:text-neutral-400 focus:outline-none focus:border-[#C8B58A]"
              />
            </div>

            {/* Sort & Counter */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 text-xs text-neutral-500">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#8C774B]" />
                <label htmlFor="catalog-sort" className="font-medium">
                  Ordenar:
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) => onSortByChange(e.target.value as SortOption)}
                  className="px-3 py-2 rounded-xl bg-[#F7F5F0] border border-neutral-200/80 text-xs font-semibold text-[#141413] focus:outline-none focus:border-[#C8B58A] cursor-pointer"
                >
                  <option value="featured">Destaques</option>
                  <option value="price-asc">Menor valor</option>
                  <option value="price-desc">Maior valor</option>
                  <option value="area-desc">Maior metragem</option>
                </select>
              </div>

              <span className="text-xs font-medium text-neutral-500 tabular-nums">
                Exibindo <strong className="text-[#141413]">{properties.length}</strong> de{' '}
                {totalCount} imóveis
              </span>
            </div>
          </div>

          {/* Category Chips + Active Region Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-neutral-100">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C8B58A] text-[#141413] font-semibold'
                        : 'bg-[#F7F5F0] text-neutral-600 hover:bg-[#EDEAE2] hover:text-[#141413]'
                    }`}
                  >
                    {cat === 'Todos' ? 'Todos os tipos' : cat}
                  </button>
                );
              })}

              {regionFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => onRegionFilterChange('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#141413] text-[#C8B58A] cursor-pointer"
                >
                  Região: {REGION_LABELS[regionFilter]} ×
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C774B] hover:text-[#141413] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Property Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-neutral-200/80 p-12 text-center max-w-xl mx-auto">
            <p className="font-display text-2xl font-semibold text-[#141413]">
              {purposeTab === 'Favoritos'
                ? 'Você ainda não salvou nenhum imóvel'
                : 'Nenhum imóvel encontrado com esses filtros'}
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              {purposeTab === 'Favoritos'
                ? 'Clique no ícone de coração nos imóveis que gostar para compará-los facilmente aqui.'
                : 'Tente remover algum filtro ou fale com nossa equipe — temos oportunidades exclusivas fora de catálogo.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#2A2825] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#C8B58A]" />
              Ver todos os imóveis
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
