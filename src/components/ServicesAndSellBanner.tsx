import React from 'react';
import { ArrowUpRight, Building2, KeyRound, ShieldCheck, TrendingUp } from 'lucide-react';

interface ServicesAndSellBannerProps {
  onOpenAnnounce: () => void;
  onJumpToCatalog: (purpose: 'Comprar' | 'Alugar') => void;
}

export const ServicesAndSellBanner: React.FC<ServicesAndSellBannerProps> = ({
  onOpenAnnounce,
  onJumpToCatalog,
}) => {
  const pillars = [
    {
      icon: KeyRound,
      title: 'Compre com assessoria completa',
      description:
        'Da curadoria dos melhores ranchos, casas e terras até a conferência documental e escritura. Negociação transparente do primeiro contato à entrega das chaves.',
      cta: 'Explorar imóveis à venda',
      action: () => onJumpToCatalog('Comprar'),
    },
    {
      icon: ShieldCheck,
      title: 'Alugue com segurança e agilidade',
      description:
        'Processos rigorosos de vistoria e análise cadastral que protegem proprietários e inquilinos, com contratos claros e atendimento próximo em Caconde.',
      cta: 'Ver opções para alugar',
      action: () => onJumpToCatalog('Alugar'),
    },
    {
      icon: TrendingUp,
      title: 'Avaliação e consultoria de mercado',
      description:
        'Precificação técnica baseada no mercado real de Caconde e Represa Graminha para maximizar liquidez na venda ou rentabilidade na locação e temporada.',
      cta: 'Solicitar avaliação',
      action: onOpenAnnounce,
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 3 Pillars */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
            Soluções Imobiliárias
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413]">
            Excelência em cada etapa do negócio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-7 border border-neutral-200/80 shadow-xs hover:shadow-lg hover:border-[#C8B58A]/60 transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[#141413] text-[#C8B58A] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed flex-1">
                  {pillar.description}
                </p>
                <button
                  type="button"
                  onClick={pillar.action}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#8C774B] hover:text-[#141413] transition-colors cursor-pointer self-start"
                >
                  {pillar.cta}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* High-Impact "Anuncie seu imóvel" Editorial Banner */}
        <div className="mt-14 relative rounded-3xl overflow-hidden bg-[#141413] border border-[#C8B58A]/30 shadow-2xl">
          <img
            src="/images/sell-property.jpg"
            alt="Residência de alto padrão ao entardecer — Anuncie seu imóvel na Moreira Imóveis"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141413]/95 via-[#141413]/80 to-[#141413]/30" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8B58A]/20 border border-[#C8B58A]/45 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8B58A]">
              <Building2 className="w-3.5 h-3.5" />
              Para Proprietários
            </span>
            <h3 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0] leading-tight">
              Quer vender ou alugar seu imóvel em Caconde com mais agilidade?
            </h3>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              Cadastre sua propriedade na Moreira Imóveis. Oferecemos divulgação estratégica,
              fotografia profissional, qualificação de compradores e segurança jurídica do anúncio
              ao fechamento.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenAnnounce}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8B58A] text-[#141413] text-sm font-bold hover:bg-[#D8C9A6] transition-colors cursor-pointer shadow-lg"
              >
                Cadastrar meu imóvel agora
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-white/65 px-2">
                Avaliação gratuita e sem compromisso
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
