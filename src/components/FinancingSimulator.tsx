import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/properties';

export const FinancingSimulator: React.FC = () => {
  const [propertyValue, setPropertyValue] = useState(420000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [years, setYears] = useState(30);
  const [annualRate, setAnnualRate] = useState(10.5);

  const calculation = useMemo(() => {
    const downPayment = Math.round((propertyValue * downPaymentPercent) / 100);
    const financed = Math.max(propertyValue - downPayment, 0);
    const months = years * 12;
    const monthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;

    // Tabela Price estimada
    const priceInstallment =
      monthlyRate > 0
        ? (financed * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
        : financed / months;

    // Primeira parcela SAC estimada
    const sacFirstInstallment = financed / months + financed * monthlyRate;

    const recommendedIncome = priceInstallment / 0.3;

    return {
      downPayment,
      financed,
      priceInstallment,
      sacFirstInstallment,
      recommendedIncome,
    };
  }, [propertyValue, downPaymentPercent, years, annualRate]);

  const fmt = (n: number) =>
    n.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });

  const whatsappHref = buildWhatsAppUrl(
    `Olá! Fiz uma simulação de financiamento no site da Moreira Imóveis:\n` +
      `• Valor do imóvel: ${fmt(propertyValue)}\n` +
      `• Entrada (${downPaymentPercent}%): ${fmt(calculation.downPayment)}\n` +
      `• Prazo: ${years} anos\n` +
      `Gostaria de ajuda para analisar as melhores condições bancárias.`
  );

  return (
    <section id="simulador" className="py-20 sm:py-24 bg-[#141413] text-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Controls */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C8B58A]">
              <Calculator className="w-3.5 h-3.5" />
              Planejamento Financeiro
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0] tracking-tight">
              Simule o financiamento do seu imóvel
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
              Calcule em segundos uma estimativa de entrada e parcelas para imóveis regularizados em
              Caconde/SP. Nossa equipe auxilia em toda a documentação bancária.
            </p>

            <div className="mt-8 space-y-6 bg-[#1E1D1B] p-6 sm:p-7 rounded-2xl border border-[#C8B58A]/20">
              {/* Valor do imóvel */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-value" className="text-white/80 font-medium">
                    Valor estimado do imóvel
                  </label>
                  <span className="font-bold text-[#C8B58A] text-base tabular-nums">
                    {fmt(propertyValue)}
                  </span>
                </div>
                <input
                  id="sim-value"
                  type="range"
                  min={150000}
                  max={1500000}
                  step={10000}
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(Number(e.target.value))}
                  className="w-full accent-[#C8B58A] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-white/45 mt-1 tabular-nums">
                  <span>R$ 150 mil</span>
                  <span>R$ 1,5 milhão</span>
                </div>
              </div>

              {/* Entrada */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="sim-down" className="text-white/80 font-medium">
                    Entrada ({downPaymentPercent}%)
                  </label>
                  <span className="font-bold text-white tabular-nums">
                    {fmt(calculation.downPayment)}
                  </span>
                </div>
                <input
                  id="sim-down"
                  type="range"
                  min={20}
                  max={70}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-[#C8B58A] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-white/45 mt-1">
                  <span>20% (mínimo padrão)</span>
                  <span>70%</span>
                </div>
              </div>

              {/* Prazo e Taxa */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="sim-years" className="text-white/80 font-medium">
                      Prazo
                    </label>
                    <span className="font-bold text-white tabular-nums">{years} anos</span>
                  </div>
                  <input
                    id="sim-years"
                    type="range"
                    min={5}
                    max={35}
                    step={5}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-[#C8B58A] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="sim-rate" className="text-white/80 font-medium">
                      Taxa anual estimada
                    </label>
                    <span className="font-bold text-white tabular-nums">
                      {annualRate.toFixed(1).replace('.', ',')}% a.a.
                    </span>
                  </div>
                  <input
                    id="sim-rate"
                    type="range"
                    min={8}
                    max={13.5}
                    step={0.5}
                    value={annualRate}
                    onChange={(e) => setAnnualRate(Number(e.target.value))}
                    className="w-full accent-[#C8B58A] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-b from-[#23211E] to-[#1A1917] p-7 sm:p-8 border border-[#C8B58A]/35 shadow-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8B58A]">
                Estimativa Mensal (Tabela Price)
              </span>
              <p className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-white tabular-nums leading-none">
                {fmt(calculation.priceInstallment)}
                <span className="text-base font-sans font-normal text-white/60">/mês</span>
              </p>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-white/65">Valor financiado</span>
                  <span className="font-semibold text-white tabular-nums">
                    {fmt(calculation.financed)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/65">1ª parcela estimada (SAC)</span>
                  <span className="font-semibold text-white tabular-nums">
                    {fmt(calculation.sacFirstInstallment)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/65">Renda familiar sugerida</span>
                  <span className="font-semibold text-[#C8B58A] tabular-nums">
                    {fmt(calculation.recommendedIncome)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-xs text-white/65">
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8B58A] shrink-0 mt-0.5" />
                  Acompanhamento completo junto à Caixa, Itaú, Bradesco e Banco do Brasil.
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C8B58A] shrink-0 mt-0.5" />
                  Valores meramente ilustrativos; taxas finais dependem de análise de crédito.
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#C8B58A] text-[#141413] text-sm font-bold hover:bg-[#D7C7A2] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Enviar simulação para um consultor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
