import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/properties';

export const WhatsAppFloat: React.FC = () => {
  const href = buildWhatsAppUrl(
    'Olá! Estou no site da Moreira Imóveis e gostaria de falar com um corretor.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Moreira Imóveis no WhatsApp"
      title="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#141413] text-[#F7F5F0] border border-[#C8B58A]/70 shadow-2xl shadow-black/45 hover:bg-[#1E1D1B] hover:scale-105 transition-all"
    >
      <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-[#141413]" />
      </span>
      <MessageCircle className="w-5 h-5 text-[#C8B58A]" />
      <span className="pointer-events-none absolute right-16 whitespace-nowrap px-3.5 py-2 rounded-full bg-[#141413] text-[#F7F5F0] border border-[#C8B58A]/45 text-xs font-semibold shadow-xl opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
        Falar no WhatsApp
      </span>
    </a>
  );
};
