import React, { useEffect, useState } from 'react';
import { Heart, Menu, MessageCircle, PlusCircle, X } from 'lucide-react';
import { MoreiraLogo } from './MoreiraLogo';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/properties';

interface HeaderProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenAnnounce: () => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Imóveis', href: '#imoveis' },
  { label: 'Regiões', href: '#regioes' },
  { label: 'Simulador', href: '#simulador' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export const Header: React.FC<HeaderProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenAnnounce,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo site da Moreira Imóveis e gostaria de falar com um corretor.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#141413]/95 backdrop-blur-md border-b border-[#C8B58A]/20 py-3 shadow-xl shadow-black/20'
          : 'bg-gradient-to-b from-[#141413]/90 via-[#141413]/55 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#inicio" aria-label="Moreira Imóveis — Página Inicial" className="shrink-0">
          <MoreiraLogo variant="light" showCreci />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-[0.04em] text-white/85 hover:text-[#C8B58A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/85 hover:border-[#C8B58A] hover:text-[#C8B58A] transition-colors cursor-pointer"
            title="Ver imóveis favoritos"
            aria-label={`Favoritos (${favoritesCount})`}
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#C8B58A] text-[#C8B58A]' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8B58A] text-[#141413] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAnnounce}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[#C8B58A]/45 text-[12.5px] font-medium text-[#F7F5F0] hover:bg-[#C8B58A]/15 hover:border-[#C8B58A] transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#C8B58A]" />
            Anunciar
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C8B58A] text-[#141413] text-[12.5px] font-semibold tracking-wide hover:bg-[#D6C6A1] transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenFavorites}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/5 text-white"
            aria-label={`Favoritos (${favoritesCount})`}
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#C8B58A] text-[#C8B58A]' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C8B58A] text-[#141413] text-[10px] font-bold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#141413] border-t border-[#C8B58A]/20 px-5 pt-4 pb-6 shadow-2xl">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-white/90 hover:text-[#C8B58A] border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAnnounce();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-[#C8B58A]/50 text-[#F7F5F0] text-sm font-medium"
            >
              <PlusCircle className="w-4 h-4 text-[#C8B58A]" />
              Anunciar meu imóvel
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C8B58A] text-[#141413] text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Falar no WhatsApp · {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
