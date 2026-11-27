import React from 'react';
import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MoreiraLogo } from './MoreiraLogo';
import { COMPANY_INFO, PropertyCategory, PropertyPurpose, buildWhatsAppUrl } from '../data/properties';

interface FooterProps {
  onSelectPurpose: (purpose: PropertyPurpose) => void;
  onSelectCategory: (category: PropertyCategory) => void;
  onOpenAnnounce: () => void;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectPurpose,
  onSelectCategory,
  onOpenAnnounce,
  onOpenPrivacy,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#141413] text-white/80 border-t border-[#C8B58A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#inicio" aria-label="Voltar ao topo">
              <MoreiraLogo variant="light" showCreci />
            </a>
            <p className="text-sm text-white/65 leading-relaxed max-w-xs">
              &ldquo;{COMPANY_INFO.slogan}.&rdquo; Especialistas em compra, venda, locação e
              avaliação de imóveis em Caconde/SP e Represa Graminha.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Moreira Imóveis"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:border-[#C8B58A] hover:text-[#C8B58A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Moreira Imóveis"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:border-[#C8B58A] hover:text-[#C8B58A] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Olá Moreira Imóveis! Gostaria de falar com um corretor.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Moreira Imóveis"
                className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white/80 hover:border-[#C8B58A] hover:text-[#C8B58A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Institucional (ALL links working — zero dead text!) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8B58A] mb-4">
              Institucional
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="hover:text-[#C8B58A] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#C8B58A] transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-[#C8B58A] transition-colors">
                  Simulador
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAnnounce}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Anuncie seu imóvel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Política de privacidade
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Imóveis (ALL clickable filters!) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8B58A] mb-4">
              Imóveis em Caconde
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPurpose('Comprar')}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Imóveis para Comprar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectPurpose('Alugar')}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Imóveis para Alugar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Rancho')}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Ranchos na Represa Graminha
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Chácara')}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Chácaras &amp; Sítios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Sala Comercial')}
                  className="hover:text-[#C8B58A] transition-colors cursor-pointer"
                >
                  Salas Comerciais no Centro
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Atendimento */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8B58A] mb-4">
              Atendimento
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#C8B58A] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C8B58A] shrink-0" />
                  +55 {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#C8B58A] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C8B58A] shrink-0 mt-0.5" />
                  <span>
                    {COMPANY_INFO.address}
                    <br />
                    {COMPANY_INFO.cityState} · {COMPANY_INFO.cep}
                  </span>
                </a>
              </li>
              <li className="text-xs text-white/55 pt-1">
                {COMPANY_INFO.brokerName} · {COMPANY_INFO.creci}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>
            © {year} {COMPANY_INFO.name} — Todos os direitos reservados.
          </p>
          <p>{COMPANY_INFO.creci} · Caconde/SP</p>
        </div>
      </div>
    </footer>
  );
};
