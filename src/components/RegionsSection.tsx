import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { CACONDE_REGIONS } from '../data/properties';

interface RegionsSectionProps {
  onSelectRegion: (regionId: 'represa' | 'centro' | 'residencial' | 'rural') => void;
}

export const RegionsSection: React.FC<RegionsSectionProps> = ({ onSelectRegion }) => {
  return (
    <section id="regioes" className="py-20 sm:py-24 bg-[#EDEAE2]/75 border-y border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
              <Compass className="w-3.5 h-3.5" />
              Curadoria Local
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413] tracking-tight">
              Explore Caconde por estilo de vida
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md">
            Conhecemos cada bairro, margem da represa e estrada rural da região para indicar o
            melhor investimento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CACONDE_REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => onSelectRegion(region.id)}
              className="group relative text-left rounded-2xl overflow-hidden aspect-[4/5] bg-[#141413] shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={region.image}
                alt={region.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/95 via-[#141413]/45 to-black/15" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#C8B58A]/40 text-[11px] font-semibold text-[#C8B58A] tabular-nums">
                  {region.count} {region.count === 1 ? 'imóvel' : 'imóveis'}
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8B58A]">
                  {region.subtitle}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F7F5F0]">
                  {region.name}
                </h3>
                <p className="mt-1.5 text-xs text-white/75 leading-relaxed line-clamp-2">
                  {region.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8B58A] group-hover:translate-x-1 transition-transform">
                  Ver opções na região
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
