import React, { useEffect } from 'react';
import { Shield, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/properties';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-3xl bg-[#F7F5F0] shadow-2xl border border-[#C8B58A]/40"
      >
        <div className="sticky top-0 bg-[#141413] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#C8B58A]" />
            <h2 id="privacy-modal-title" className="font-display text-2xl font-semibold">
              Política de Privacidade (LGPD)
            </h2>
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

        <div className="p-6 sm:p-7 space-y-4 text-sm text-neutral-700 leading-relaxed">
          <p>
            A <strong>{COMPANY_INFO.name}</strong> ({COMPANY_INFO.brokerName} —{' '}
            {COMPANY_INFO.creci}), sediada em {COMPANY_INFO.address}, {COMPANY_INFO.cityState},
            respeita a sua privacidade e atua em conformidade com a Lei Geral de Proteção de Dados
            Pessoais (Lei nº 13.709/2018 — LGPD).
          </p>
          <div>
            <h3 className="font-bold text-[#141413] mb-1">1. Dados coletados</h3>
            <p>
              Coletamos apenas os dados fornecidos voluntariamente por você nos formulários de
              contato, agendamento de visita ou cadastro de imóvel (como nome, telefone/WhatsApp e
              preferências imobiliárias), além de preferências locais salvas exclusivamente no seu
              navegador (como sua lista de imóveis favoritos).
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#141413] mb-1">2. Finalidade do uso</h3>
            <p>
              As informações são utilizadas exclusivamente para responder às suas solicitações,
              agendar visitas, apresentar opções de imóveis compatíveis com o seu perfil ou auxiliar
              em processos de compra, venda, locação e financiamento. Nunca comercializamos seus
              dados com terceiros.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#141413] mb-1">3. Seus direitos</h3>
            <p>
              Você pode solicitar a qualquer momento a confirmação, atualização ou exclusão de seus
              dados de nossa base de atendimento entrando em contato pelo telefone/WhatsApp{' '}
              <strong>{COMPANY_INFO.phoneDisplay}</strong> ou pessoalmente em nosso escritório.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
