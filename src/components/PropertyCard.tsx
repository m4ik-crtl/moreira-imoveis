import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Car,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
} from 'lucide-react';
import { Property, buildWhatsAppUrl, formatCurrency } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) => {
  const [imgSrc, setImgSrc] = useState(property.image);

  const formattedPrice = formatCurrency(property.price, property.purpose);
  const whatsappHref = buildWhatsAppUrl(
    `Olá! Tenho interesse no imóvel ${property.code} — "${property.title}" (${formattedPrice}). Gostaria de mais informações.`
  );

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm hover:shadow-xl hover:shadow-black/8 hover:border-[#C8B58A]/60 transition-all duration-300 flex flex-col">
      {/* Image Header */}
      <div
        onClick={() => onSelect(property)}
        className="relative aspect-[4/3] overflow-hidden bg-[#1E1D1B] cursor-pointer"
      >
        <img
          src={imgSrc}
          alt={`${property.title} — ${property.neighborhood}, ${property.city}`}
          loading="lazy"
          onError={() => {
            if (imgSrc !== property.fallbackImage) {
              setImgSrc(property.fallbackImage);
            }
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Top Left Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase ${
              property.purpose === 'Comprar'
                ? 'bg-[#141413]/90 text-[#C8B58A] border border-[#C8B58A]/40'
                : 'bg-[#C8B58A] text-[#141413]'
            }`}
          >
            {property.purpose === 'Comprar' ? 'Venda' : 'Locação'}
          </span>
          {property.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/92 text-[#141413] backdrop-blur-sm">
              {property.badge}
            </span>
          )}
        </div>

        {/* Top Right Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
            isFavorite
              ? 'bg-[#C8B58A] text-[#141413]'
              : 'bg-black/45 text-white hover:bg-black/70'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#141413]' : ''}`} />
        </button>

        {/* Bottom Overlay: Price + Ref Code */}
        <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-2">
          <div>
            {property.priceNote && property.price !== null && (
              <span className="block text-[10px] font-medium uppercase tracking-wider text-white/80">
                A partir de
              </span>
            )}
            <p className="text-xl font-bold text-white tracking-tight tabular-nums drop-shadow-sm">
              {formattedPrice}
            </p>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm text-[11px] font-mono text-[#C8B58A] border border-white/15">
            {property.code}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-2">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#A69062] shrink-0" />
            <span className="truncate">{property.neighborhood}</span>
          </span>
          <span className="shrink-0 font-semibold text-[#8C774B] text-[11px] uppercase tracking-wider">
            {property.category}
          </span>
        </div>

        <h3
          onClick={() => onSelect(property)}
          className="font-display text-[22px] font-semibold text-[#141413] leading-snug group-hover:text-[#8C774B] transition-colors cursor-pointer line-clamp-2"
        >
          {property.title}
        </h3>

        <p className="mt-2 text-[13.5px] text-neutral-600 leading-relaxed line-clamp-2">
          {property.shortDescription}
        </p>

        {/* Smart Spec Strip — ONLY renders valid, non-empty specs (fixes all old empty-pill & M² M² bugs) */}
        <div className="mt-4 pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-700 font-medium">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Maximize2 className="w-3.5 h-3.5 text-[#A69062]" />
            {property.areaDisplay}
          </span>
          {property.bedrooms !== undefined && property.bedrooms > 0 && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <BedDouble className="w-3.5 h-3.5 text-[#A69062]" />
              {property.bedrooms} {property.bedrooms === 1 ? 'dorm.' : 'dorms.'}
              {property.suites ? ` (${property.suites} suíte${property.suites > 1 ? 's' : ''})` : ''}
            </span>
          )}
          {property.bathrooms !== undefined && property.bathrooms > 0 && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Bath className="w-3.5 h-3.5 text-[#A69062]" />
              {property.bathrooms} {property.bathrooms === 1 ? 'banh.' : 'banhs.'}
            </span>
          )}
          {property.parking && (
            <span className="inline-flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-[#A69062]" />
              {property.parking}
            </span>
          )}
        </div>

        {/* Footer CTAs */}
        <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center gap-2.5 mt-auto">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#141413] text-[#F7F5F0] text-xs font-semibold tracking-wide hover:bg-[#2A2825] transition-colors cursor-pointer"
          >
            Ver detalhes
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C8B58A]" />
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Conversar no WhatsApp sobre este imóvel"
            aria-label={`Falar no WhatsApp sobre ${property.code}`}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#EDEAE2] text-[#141413] hover:bg-[#C8B58A] transition-colors text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};
