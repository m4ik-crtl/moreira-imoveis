import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/properties';

interface AnnounceModalProps {
  open: boolean;
  onClose: () => void;
}

export const AnnounceModal: React.FC<AnnounceModalProps> = ({ open, onClose }) => {
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [purpose, setPurpose] = useState('Vender');
  const [type, setType] = useState('Rancho');
  const [location, setLocation] = useState('');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const whatsappHref = buildWhatsAppUrl(
    `Olá Moreira Imóveis! Gostaria de anunciar meu imóvel:\n` +
      `• Proprietário: ${ownerName}\n` +
      `• Telefone: ${ownerPhone}\n` +
      `• Objetivo: ${purpose}\n` +
      `• Tipo: ${type}\n` +
      `• Localização: ${location || 'Caconde/SP'}\n` +
      `• Valor estimado: ${expectedPrice || 'A avaliar com corretor'}`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="announce-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl bg-[#F7F5F0] overflow-hidden shadow-2xl border border-[#C8B58A]/40"
      >
        <div className="bg-[#141413] px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-[#C8B58A]" />
            <div>
              <h2 id="announce-modal-title" className="font-display text-2xl font-semibold">
                Anuncie seu imóvel
              </h2>
              <p className="text-xs text-white/65">
                Avaliação técnica gratuita em Caconde e região
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {sent ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#141413]">
                Cadastro pronto para envio!
              </h3>
              <p className="mt-2 text-sm text-neutral-600">
                Envie os dados do seu imóvel direto para o WhatsApp da Moreira Imóveis e agende uma
                visita para fotos e avaliação.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#141413] text-[#C8B58A] text-sm font-bold hover:bg-[#2A2825] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enviar cadastro no WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  onClose();
                }}
                className="mt-3 text-xs font-semibold text-neutral-500 hover:text-[#141413] cursor-pointer"
              >
                Fechar janela
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Objetivo
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                  >
                    <option>Vender</option>
                    <option>Alugar</option>
                    <option>Vender ou Alugar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Tipo de imóvel
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                  >
                    <option>Rancho</option>
                    <option>Casa</option>
                    <option>Chácara</option>
                    <option>Sítio / Fazenda</option>
                    <option>Terreno</option>
                    <option>Sala / Ponto Comercial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Bairro ou região em Caconde *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex.: Beira da Represa, Centro, Padre Donizetti..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Valor pretendido (opcional)
                </label>
                <input
                  type="text"
                  value={expectedPrice}
                  onChange={(e) => setExpectedPrice(e.target.value)}
                  placeholder="Ex.: R$ 450.000 ou gostaria de avaliação"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Seu nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Nome do proprietário"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="(19) 99999-9999"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-[#C8B58A]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#141413] text-[#F7F5F0] text-sm font-bold hover:bg-[#2A2825] transition-colors cursor-pointer"
              >
                Continuar e falar com avaliador
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
