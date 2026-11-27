import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/properties';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Comprar um imóvel');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrepared = buildWhatsAppUrl(
    `Olá Moreira Imóveis! Meu nome é ${name || '[Seu nome]'} (${phone || 'sem telefone informado'}).\n` +
      `Assunto: ${interest}\n` +
      `Mensagem: ${message || 'Gostaria de falar com um corretor.'}`
  );

  return (
    <section id="contato" className="py-20 sm:py-24 bg-white border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C774B]">
            Atendimento Direto · Sem Burocracia
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#141413]">
            Fale com a Moreira Imóveis
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-neutral-600">
            Tire dúvidas, agende uma visita em Caconde ou solicite uma busca personalizada.
            Atendimento direto pelo WhatsApp, telefone ou em nosso escritório no Centro.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Info + Accurate Map */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={COMPANY_INFO.phoneHref}
                className="p-5 rounded-2xl bg-[#F7F5F0] border border-neutral-200/80 hover:border-[#C8B58A] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#141413] text-[#C8B58A] flex items-center justify-center mb-3">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Telefone Fixo / WhatsApp
                </span>
                <p className="mt-1 text-base font-bold text-[#141413] group-hover:text-[#8C774B] tabular-nums">
                  {COMPANY_INFO.phoneDisplay}
                </p>
                <span className="text-xs text-neutral-500">Clique para ligar agora</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Vim pelo site da Moreira Imóveis e gostaria de atendimento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#141413] text-[#F7F5F0] border border-[#C8B58A]/40 hover:bg-[#1E1D1B] transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C8B58A] text-[#141413] flex items-center justify-center mb-3">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C8B58A]">
                  WhatsApp Direto
                </span>
                <p className="mt-1 text-base font-bold text-white">Conversar agora</p>
                <span className="text-xs text-white/65">Resposta rápida com corretor</span>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-neutral-200/80 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8C774B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#141413]">{COMPANY_INFO.address}</p>
                  <p className="text-xs text-neutral-600">
                    {COMPANY_INFO.cityState} · {COMPANY_INFO.cep} · {COMPANY_INFO.creci}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8C774B] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-neutral-600">{COMPANY_INFO.hours}</p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#8C774B]"
                >
                  Abrir rota no Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-neutral-300">|</span>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#8C774B]"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  @moreiraimv
                </a>
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#8C774B]"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  Facebook
                </a>
              </div>
            </div>

            {/* Accurate Google Maps Embed pointing to Rua Tiradentes, 250, Caconde/SP */}
            <div className="rounded-2xl overflow-hidden border border-neutral-200/80 h-[250px] bg-[#EDEAE2]">
              <iframe
                title="Localização da Moreira Imóveis — Rua Tiradentes, 250, Caconde/SP"
                src={COMPANY_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Clean Netlify-Ready Contact Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#F7F5F0] rounded-3xl p-6 sm:p-8 border border-neutral-200/90 h-full flex flex-col justify-center">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#141413]">
                    Mensagem preparada com sucesso!
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
                    Obrigado, <strong>{name}</strong>. Para atendimento imediato com nossa equipe em
                    Caconde, clique abaixo para enviar seus dados direto no WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={whatsappPrepared}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#141413] text-[#C8B58A] text-sm font-bold hover:bg-[#2A2825] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Enviar agora pelo WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="text-xs font-semibold text-neutral-500 hover:text-[#141413] cursor-pointer px-4 py-2"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  name="contato-moreira-imoveis"
                  method="POST"
                  data-netlify="true"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <input type="hidden" name="form-name" value="contato-moreira-imoveis" />

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                      Envie uma mensagem
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Conte o que você procura e retornaremos com opções selecionadas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Seu nome *
                      </label>
                      <input
                        id="contact-name"
                        name="nome"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Carlos Eduardo"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        WhatsApp / Telefone *
                      </label>
                      <input
                        id="contact-phone"
                        name="telefone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(19) 99999-9999"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Como podemos ajudar?
                    </label>
                    <select
                      id="contact-interest"
                      name="assunto"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#141413] focus:outline-none focus:border-[#C8B58A]"
                    >
                      <option>Comprar um imóvel</option>
                      <option>Alugar um imóvel</option>
                      <option>Anunciar / Avaliar meu imóvel</option>
                      <option>Rancho na Represa Graminha</option>
                      <option>Dúvidas sobre financiamento</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      name="mensagem"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte detalhes do imóvel que procura, faixa de valor ou melhor horário para falarmos..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 text-sm text-[#141413] focus:outline-none focus:border-[#C8B58A] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#2A2825] transition-colors cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4 text-[#C8B58A]" />
                    Solicitar atendimento
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
