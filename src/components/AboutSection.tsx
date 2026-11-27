import React from 'react';
import { Award, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/properties';

export const AboutSection: React.FC = () => {
  const values = [
    'Transparência, ética e profissionalismo em todas as etapas',
    'Mediação residencial, comercial, rural e ranchos na Represa Graminha',
    'Avaliação técnica de imóveis e consultoria imobiliária personalizada',
    'Relacionamentos duradouros baseados em confiança e segurança jurídica',
  ];

  return (
    <section id="sobre" className="py-20 sm:py-24 bg-white border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photo + Floating Credential Badge */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/80 aspect-[4/3] lg:aspect-[4/5]">
              <img
                src="/images/about-editorial.jpg"
                alt="Espaço de consultoria imobiliária da Moreira Imóveis em Caconde, SP"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-[#141413] text-[#F7F5F0] p-5 rounded-2xl border border-[#C8B58A]/40 shadow-2xl max-w-[270px]">
              <div className="flex items-center gap-2 text-[#C8B58A] text-xs font-semibold uppercase tracking-[0.16em]">
                <Award className="w-4 h-4" />
                Corretor Credenciado
              </div>
              <p className="mt-1.5 font-display text-2xl font-semibold leading-tight">
                {COMPANY_INFO.brokerName}
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                {COMPANY_INFO.brokerRole} · {COMPANY_INFO.creci}
              </p>
            </div>
          </div>

          {/* Institutional Story (Upgraded from real /sobre-nos/ text) */}
          <div className="lg:col-span-7 lg:pl-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
              Sobre a Moreira Imóveis
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413] leading-tight">
              Abrimos as melhores portas em Caconde e região.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              <p>
                A <strong className="text-[#141413]">Moreira Imóveis</strong> é dedicada a atender
                todas as suas necessidades imobiliárias na encantadora cidade de{' '}
                <strong className="text-[#141413]">Caconde/SP</strong> e regiões próximas. Com uma
                equipe apaixonada e profundo conhecimento do mercado local, atuamos para conectar
                você ao imóvel ideal ou conduzir a venda do seu patrimônio de forma eficiente e
                segura.
              </p>
              <p>
                Nossa missão é tornar a experiência de compra, venda ou locação o mais simples,
                transparente e satisfatória possível — seja você um comprador em busca do lar ou
                rancho perfeito, um proprietário que deseja o melhor valor pelo seu imóvel ou um
                investidor à procura de oportunidades estratégicas.
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#171716] bg-[#F7F5F0] p-3.5 rounded-xl border border-neutral-200/70"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8C774B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Metrics Bar */}
            <div className="mt-8 pt-7 border-t border-neutral-200 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tabular-nums">
                  5.0 ★
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">Nota máxima no Google</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tabular-nums">
                  +30
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">Avaliações verificadas</p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] flex items-center gap-1">
                  <ShieldCheck className="w-6 h-6 text-[#8C774B]" />
                  SP
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">{COMPANY_INFO.creci}</p>
              </div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-neutral-500">
              <MapPin className="w-4 h-4 text-[#8C774B]" />
              <span>
                Visite nosso escritório: <strong className="text-[#141413]">{COMPANY_INFO.address}</strong> —{' '}
                {COMPANY_INFO.cityState}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
