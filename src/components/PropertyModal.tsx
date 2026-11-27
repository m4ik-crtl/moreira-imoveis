import React, { useEffect, useState } from 'react';
import {
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Heart,
  Info,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Share2,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  Property,
  buildWhatsAppUrl,
  formatCurrency,
} from '../data/properties';

interface PropertyModalProps {
  property: Property | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  isFavorite,
  onToggleFavorite,
  onClose,
}) => {
  const [imgSrc, setImgSrc] = useState('');
  const [copied, setCopied] = useState(false);
  const [visitName, setVisitName] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitPeriod, setVisitPeriod] = useState('Manhã');

  useEffect(() => {
    if (!property) return;
    setImgSrc(property.image);
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const formattedPrice = formatCurrency(property.price, property.purpose);

  // Quick 20% down payment / 30y estimate for purchase listings
  const estimatedMonthly =
    property.purpose === 'Comprar' && property.price
      ? Math.round(
          (property.price * 0.8 * (Math.pow(1.105, 1 / 12) - 1)) /
            (1 - Math.pow(1 + (Math.pow(1.105, 1 / 12) - 1), -360))
        )
      : null;

  const directWhatsApp = buildWhatsAppUrl(
    `Olá Moreira Imóveis! Tenho interesse no imóvel ${property.code} — "${property.title}" (${formattedPrice}). Podemos conversar?`
  );

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    const visitUrl = buildWhatsAppUrl(
      `Olá Moreira Imóveis! Gostaria de agendar uma visita ao imóvel ${property.code} — "${property.title}".\n` +
        `• Nome: ${visitName}\n` +
        `• Data preferida: ${visitDate || 'A combinar'}\n` +
        `• Período: ${visitPeriod}`
    );
    window.open(visitUrl, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#imovel=${property.code}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.hash = `imovel=${property.code}`;
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#F7F5F0] shadow-2xl border border-[#C8B58A]/35"
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 bg-[#141413]/95 backdrop-blur-md text-white border-b border-[#C8B58A]/25">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-md bg-[#C8B58A] text-[#141413] text-xs font-bold font-mono">
              {property.code}
            </span>
            <span className="text-xs text-white/75 truncate hidden sm:inline">
              {property.category} · {property.neighborhood}, {property.city}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Link copiado
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#C8B58A]" />
                  Compartilhar
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(property.id)}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#C8B58A] text-[#141413]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#141413]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do imóvel"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7 lg:p-8">
          {/* Hero Photo */}
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#1E1D1B]">
            <img
              src={imgSrc || property.image}
              alt={property.title}
              onError={() => {
                if (imgSrc !== property.fallbackImage) {
                  setImgSrc(property.fallbackImage);
                }
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#141413]/90 text-[#C8B58A] border border-[#C8B58A]/40 text-xs font-semibold uppercase tracking-wide">
                {property.purpose === 'Comprar' ? 'À Venda' : 'Para Locação'}
              </span>
              {property.badge && (
                <span className="px-3 py-1 rounded-full bg-white/95 text-[#141413] text-xs font-semibold">
                  {property.badge}
                </span>
              )}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Full Specs & Description */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C774B]">
                  <MapPin className="w-3.5 h-3.5" />
                  {property.neighborhood} · {property.city}
                </div>
                <h2
                  id="property-modal-title"
                  className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#141413] leading-tight"
                >
                  {property.title}
                </h2>
              </div>

              {/* Clean Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white rounded-xl p-3.5 border border-neutral-200/80">
                  <Maximize2 className="w-4 h-4 text-[#8C774B] mb-1.5" />
                  <span className="block text-[11px] text-neutral-500">Área total</span>
                  <strong className="text-sm text-[#141413] tabular-nums">
                    {property.areaDisplay}
                  </strong>
                  {property.builtAreaDisplay && (
                    <span className="block text-[10px] text-neutral-400">
                      {property.builtAreaDisplay}
                    </span>
                  )}
                </div>

                {property.bedrooms !== undefined && property.bedrooms > 0 && (
                  <div className="bg-white rounded-xl p-3.5 border border-neutral-200/80">
                    <BedDouble className="w-4 h-4 text-[#8C774B] mb-1.5" />
                    <span className="block text-[11px] text-neutral-500">Dormitórios</span>
                    <strong className="text-sm text-[#141413] tabular-nums">
                      {property.bedrooms}
                      {property.suites ? ` (${property.suites} suíte${property.suites > 1 ? 's' : ''})` : ''}
                    </strong>
                  </div>
                )}

                {property.bathrooms !== undefined && property.bathrooms > 0 && (
                  <div className="bg-white rounded-xl p-3.5 border border-neutral-200/80">
                    <Bath className="w-4 h-4 text-[#8C774B] mb-1.5" />
                    <span className="block text-[11px] text-neutral-500">Banheiros</span>
                    <strong className="text-sm text-[#141413] tabular-nums">
                      {property.bathrooms}
                    </strong>
                  </div>
                )}

                {property.parking && (
                  <div className="bg-white rounded-xl p-3.5 border border-neutral-200/80">
                    <Car className="w-4 h-4 text-[#8C774B] mb-1.5" />
                    <span className="block text-[11px] text-neutral-500">Garagem</span>
                    <strong className="text-sm text-[#141413]">{property.parking}</strong>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 mb-2">
                  Sobre este imóvel
                </h3>
                <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  {property.fullDescription}
                </p>
              </div>

              {property.rentalRequirement && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900">
                  <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Condição de locação:</strong> {property.rentalRequirement}. Consulte
                    nossa equipe para detalhes da documentação necessária.
                  </span>
                </div>
              )}

              {/* Highlights */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 mb-3">
                  Destaques e diferenciais
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#171716] bg-white px-3.5 py-2.5 rounded-xl border border-neutral-200/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#8C774B] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Conversion Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 border border-neutral-200/90 shadow-md space-y-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {property.purpose === 'Comprar' ? 'Valor de venda' : 'Valor da locação'}
                  </span>
                  <p className="mt-1 font-display text-4xl font-bold text-[#141413] tabular-nums">
                    {formattedPrice}
                  </p>
                  {property.priceNote && (
                    <p className="text-xs text-neutral-500 mt-0.5">{property.priceNote}</p>
                  )}
                  {estimatedMonthly && (
                    <p className="mt-2 text-xs text-neutral-600 bg-[#F7F5F0] px-3 py-2 rounded-lg border border-neutral-200/70 tabular-nums">
                      Estimativa financiada (20% entrada):{' '}
                      <strong className="text-[#141413]">
                        ~{estimatedMonthly.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}/mês
                      </strong>
                    </p>
                  )}
                </div>

                {/* Direct Contact CTAs */}
                <div className="space-y-2.5">
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#141413] text-[#C8B58A] text-sm font-bold hover:bg-[#2A2825] transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Falar no WhatsApp agora
                  </a>

                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EDEAE2] text-[#141413] text-xs font-semibold hover:bg-[#E2DDD1] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C774B]" />
                    Ligar para {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>

                {/* Quick Visit Scheduling Form */}
                <form
                  onSubmit={handleScheduleVisit}
                  className="pt-5 border-t border-neutral-100 space-y-3"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#141413]">
                    <Calendar className="w-3.5 h-3.5 text-[#8C774B]" />
                    Agendar visita presencial ou por vídeo
                  </div>
                  <input
                    type="text"
                    required
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-neutral-200 text-xs text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-neutral-200 text-xs text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                    />
                    <select
                      value={visitPeriod}
                      onChange={(e) => setVisitPeriod(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F7F5F0] border border-neutral-200 text-xs text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                    >
                      <option>Manhã</option>
                      <option>Tarde</option>
                      <option>Fim de semana</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl border border-[#141413] text-[#141413] text-xs font-bold hover:bg-[#141413] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                  >
                    Confirmar agendamento via WhatsApp
                  </button>
                </form>

                <p className="text-[11px] text-center text-neutral-400">
                  {COMPANY_INFO.brokerName} · {COMPANY_INFO.creci}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
