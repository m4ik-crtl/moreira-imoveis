# Moreira Imóveis — Caconde/SP (Redesign Completo v2.0)

Portal imobiliário de alto padrão desenvolvido para a **Moreira Imóveis** (`Matheus Moreira — CRECI/SP 177607-F`), especializado em imóveis residenciais, comerciais, rurais e ranchos na **Represa Graminha — Caconde/SP**.

## Principais Melhorias em Relação ao Site Anterior

- **Design editorial e identidade elevada**: preservação da paleta original (preto carvão, dourado champagne e off-white) com tipografia editorial (*Cormorant Garamond* + *Plus Jakarta Sans*), logotipo vetorial nítido em qualquer tela e zero rolagem horizontal.
- **Hero cinematográfico + busca inteligente**: fotografia autoral inspirada na Represa Graminha, correção ortográfica (*"Imóveis sob medida para os seus sonhos"*), alto contraste nos filtros, busca por código (`MV:356`), bairro ou palavra-chave e botão em português.
- **Cards com preços reais e fichas consistentes**: todos os 12 imóveis reais do portfólio com valores visíveis nos cards, correção de divergências de dormitórios/banheiros, eliminação de badges vazias e do bug `M² M²`.
- **Experiência completa de imóvel + favoritos**: modal detalhado com link compartilhável (`#imovel=MV:356`), lista de favoritos salva no navegador, estimativa de parcela e agendamento rápido de visita.
- **Simulador de financiamento interativo**: cálculo instantâneo de entrada, Tabela Price, 1ª parcela SAC e envio direto da simulação para o WhatsApp do corretor.
- **Conversão direta sem fricção**: links reais de WhatsApp (`wa.me`) com mensagem pré-preenchida por imóvel e telefone clicável (`tel:`), substituindo popups externos quebrados.
- **SEO, LGPD e confiabilidade técnica**: `CRECI/SP 177607-F` em destaque, mapa corrigido apontando para a **Rua Tiradentes, 250 — Centro, Caconde/SP**, Política de Privacidade (LGPD) funcional, dados estruturados JSON-LD (`RealEstateAgent`) e zero links 404.

---

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

---

## Como Publicar no GitHub e Deixar Online no Netlify

### 1. Subir para o GitHub

```bash
git init
git add .
git commit -m "feat: novo portal imobiliario Moreira Imoveis v2.0"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/moreira-imoveis.git
git push -u origin main
```

### 2. Conectar no Netlify (Deploy Automático)

1. Acesse [app.netlify.com](https://app.netlify.com/) e clique em **Add new site → Import an existing project**.
2. Conecte sua conta do **GitHub** e selecione o repositório `moreira-imoveis`.
3. O Netlify detectará automaticamente o arquivo `netlify.toml` com:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Clique em **Deploy site** — o site ficará online com HTTPS gratuito e deploy automático a cada `git push`.
