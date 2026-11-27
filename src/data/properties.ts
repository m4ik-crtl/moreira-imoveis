export type PropertyPurpose = 'Comprar' | 'Alugar';

export type PropertyCategory =
  | 'Rancho'
  | 'Casa'
  | 'Chácara'
  | 'Sítio'
  | 'Terreno'
  | 'Sala Comercial';

export interface Property {
  id: string;
  code: string;
  title: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  neighborhood: string;
  regionTag: 'represa' | 'centro' | 'residencial' | 'rural';
  city: string;
  price: number | null; // null = Sob consulta
  priceNote?: string;
  areaDisplay: string;
  areaSqm: number; // para ordenação
  builtAreaDisplay?: string;
  bedrooms?: number;
  suites?: number;
  bathrooms?: number;
  parking?: string;
  featured: boolean;
  badge?: string;
  image: string;
  fallbackImage: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  rentalRequirement?: string;
}

export const COMPANY_INFO = {
  name: 'Moreira Imóveis',
  brokerName: 'Matheus Moreira',
  brokerRole: 'Corretor de Imóveis',
  creci: 'CRECI/SP 177607-F',
  slogan: 'Abrimos as melhores portas para você',
  phoneDisplay: '(19) 3662-1109',
  phoneHref: 'tel:+551936621109',
  whatsappNumber: '551936621109',
  address: 'Rua Tiradentes, 250 — Centro',
  cityState: 'Caconde / SP',
  cep: 'CEP 13770-000',
  hours: 'Seg a Sex: 08h30 às 18h · Sáb: 08h30 às 12h',
  googleRating: '5.0',
  googleReviewCount: 30,
  instagramUrl: 'https://www.instagram.com/moreiraimv/',
  facebookUrl: 'https://www.facebook.com/moreiraimvc',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Tiradentes+250+Centro+Caconde+SP',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Rua+Tiradentes,+250,+Caconde,+SP,+Brasil&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatCurrency(value: number | null, purpose: PropertyPurpose): string {
  if (value === null) return 'Sob consulta';
  const formatted = value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
  return purpose === 'Alugar' ? `${formatted}/mês` : formatted;
}

export const PROPERTIES: Property[] = [
  {
    id: 'mv-356',
    code: 'MV:356',
    title: 'Rancho Pé na Água na Beira da Represa de Caconde',
    purpose: 'Comprar',
    category: 'Rancho',
    neighborhood: 'Beira da Represa Graminha',
    regionTag: 'represa',
    city: 'Caconde/SP',
    price: null,
    priceNote: 'Valor e condições sob consulta',
    areaDisplay: '1.150 m²',
    areaSqm: 1150,
    builtAreaDisplay: '180 m² construídos',
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parking: '5+ vagas',
    featured: true,
    badge: 'Pé na Água',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/11/45.png.webp',
    fallbackImage: '/images/hero-caconde.jpg',
    shortDescription:
      'Deck de madeira exclusivo até a água, suíte com sacada panorâmica para a represa, área gourmet e cozinha planejada.',
    fullDescription:
      'Um refúgio privativo na beira da Represa de Caconde, a apenas 10 km do centro da cidade (sendo apenas 1,5 km de estrada de terra). A propriedade conta com terreno amplo de 1.150 m² e aproximadamente 180 m² de construção cuidadosamente planejada: são 3 dormitórios (sendo 1 suíte com sacada e vista livre para as águas), cozinha americana planejada, área gourmet completa e varanda espaçosa com redário. O grande diferencial é o deck de madeira que leva diretamente à água, ideal para lazer náutico e finais de semana inesquecíveis. Imóvel em processo de regularização REURB com IPTU independente.',
    highlights: [
      'Deck de madeira até a água',
      'Suíte com sacada vista represa',
      'Cozinha americana planejada',
      'Área gourmet & varanda com redário',
      'A 10 km do centro de Caconde',
      'REURB com IPTU independente',
    ],
  },
  {
    id: 'mv-357',
    code: 'MV:357',
    title: 'Rancho com Piscina e Área Gourmet no Padre Donizetti',
    purpose: 'Comprar',
    category: 'Rancho',
    neighborhood: 'Loteamento Padre Donizetti',
    regionTag: 'represa',
    city: 'Caconde/SP',
    price: 420000,
    areaDisplay: '292,70 m²',
    areaSqm: 292.7,
    bedrooms: 3,
    bathrooms: 2,
    parking: '2 vagas cobertas',
    featured: true,
    badge: 'Renda Airbnb',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/11/25.png.webp',
    fallbackImage: '/images/sell-property.jpg',
    shortDescription:
      'Imóvel pronto para morar ou rentabilizar — já cadastrado no Airbnb, com piscina, churrasqueira, fogão a lenha e poço artesiano.',
    fullDescription:
      'Excelente oportunidade no Loteamento Padre Donizetti em Caconde/SP, ideal tanto para lazer familiar quanto para investimento em locação de temporada (já ativo no Airbnb). Terreno de 292,70 m² com 14,41 metros de frente, reunindo 3 dormitórios confortáveis, 2 banheiros, piscina privativa, espaço gourmet completo com churrasqueira e fogão a lenha, poço artesiano individual, portão eletrônico e garagem coberta para 2 veículos.',
    highlights: [
      'Piscina privativa',
      'Churrasqueira e fogão a lenha',
      'Já cadastrado no Airbnb',
      'Poço artesiano individual',
      'Portão eletrônico',
      '14,41 m de frente',
    ],
  },
  {
    id: 'mv-311',
    code: 'MV:311',
    title: 'Residência Ampla no Coração do Centro de Caconde',
    purpose: 'Comprar',
    category: 'Casa',
    neighborhood: 'Centro',
    regionTag: 'centro',
    city: 'Caconde/SP',
    price: 800000,
    areaDisplay: '450 m²',
    areaSqm: 450,
    bedrooms: 3,
    bathrooms: 2,
    parking: '1 vaga',
    featured: true,
    badge: 'Localização Nobre',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/1-3.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'Terreno generoso de 450 m² em ponto privilegiado no Centro, com 3 dormitórios, área de serviço coberta e amplo quintal.',
    fullDescription:
      'Imóvel residencial diferenciado no Centro de Caconde/SP, combinando a praticidade de fazer tudo a pé com um terreno raro de 450 m². Dispõe de 3 dormitórios amplos, sala aconchegante, cozinha funcional, área de serviço coberta e um quintal espaçoso com enorme potencial para área gourmet, piscina ou ampliação residencial/comercial.',
    highlights: [
      'Localização central privilegiada',
      'Terreno amplo de 450 m²',
      '3 dormitórios espaçosos',
      'Quintal com potencial de ampliação',
      'Área de serviço coberta',
      'Alto potencial de valorização',
    ],
  },
  {
    id: 'mv-353',
    code: 'MV:353',
    title: 'Chácara Completa com 2 Casas, Piscina e 3 Açudes',
    purpose: 'Comprar',
    category: 'Chácara',
    neighborhood: 'Estrada Caconde–Muzambinho',
    regionTag: 'rural',
    city: 'Caconde/SP',
    price: 500000,
    areaDisplay: '15.000 m²',
    areaSqm: 15000,
    bedrooms: 2,
    suites: 1,
    bathrooms: 4,
    parking: '5+ vagas',
    featured: true,
    badge: '15.000 m²',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/10/45.png.webp',
    fallbackImage: '/images/sell-property.jpg',
    shortDescription:
      'Lazer completo no campo: duas residências, piscina, churrasqueira, 3 açudes para pesca e área pronta para campo de futebol.',
    fullDescription:
      'Propriedade rural encantadora localizada na Estrada Caconde a Muzambinho, com aproximadamente 15.000 m² de área verde e estrutura pronta para reunir toda a família. Conta com 2 residências (sendo 1 suíte, dormitórios e 4 banheiros ao todo), piscina, espaço de churrasqueira, 3 açudes ideais para criação de peixes, platô terraplanado pronto para campo de futebol e casa de ferramentas independente.',
    highlights: [
      'Aprox. 15.000 m² de terreno',
      '2 residências independentes',
      '3 açudes para criação de peixes',
      'Piscina e espaço churrasqueira',
      'Platô pronto para campo de futebol',
      'Casa de ferramentas',
    ],
  },
  {
    id: 'mv-348',
    code: 'MV:348',
    title: 'Rancho de Grande Porte Próximo à Represa Graminha',
    purpose: 'Comprar',
    category: 'Rancho',
    neighborhood: 'Padre Donizetti · Próx. à Represa',
    regionTag: 'represa',
    city: 'Caconde/SP',
    price: 500000,
    areaDisplay: '542,64 m²',
    areaSqm: 542.64,
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parking: '5 vagas',
    featured: false,
    badge: 'Personalize',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/23.png.webp',
    fallbackImage: '/images/hero-caconde.jpg',
    shortDescription:
      'Estrutura executada de grande porte a poucos minutos da Represa Graminha, pronta para receber acabamentos ao seu estilo.',
    fullDescription:
      'Oportunidade singular para finalizar o rancho dos seus sonhos com o acabamento da sua escolha. Situado no Bairro Padre Donizetti, bem próximo à Represa Graminha, o imóvel ocupa um terreno generoso de 542,64 m² com toda a fase estrutural de grande porte já executada — projeto previsto para dormitórios amplos com suíte, banheiros e amplo espaço de garagem para até 5 veículos.',
    highlights: [
      'Próximo à Represa Graminha',
      'Terreno de 542,64 m²',
      'Parte estrutural já concluída',
      'Pronto para personalização',
      'Espaço para até 5 veículos',
      'Ótimo custo-benefício por m²',
    ],
  },
  {
    id: 'mv-347',
    code: 'MV:347',
    title: 'Sítio Produtivo de 4 Alqueires com Água de Mina',
    purpose: 'Comprar',
    category: 'Sítio',
    neighborhood: 'Próx. ao Distrito de Barrânia',
    regionTag: 'rural',
    city: 'Caconde/SP',
    price: 700000,
    areaDisplay: '4 Alqueires',
    areaSqm: 96800,
    featured: false,
    badge: 'Rural · 4 Alq.',
    image: 'https://moreiraimv.com.br/wp-content/uploads/2026/09/12.png',
    fallbackImage: '/images/hero-caconde.jpg',
    shortDescription:
      'Propriedade rural formada com pastagens, área para plantio, energia elétrica, água de mina natural, poço artesiano e casa sede simples.',
    fullDescription:
      'Excelente propriedade rural localizada próxima ao Distrito de Barrânia em Caconde/SP, somando 4 alqueires paulistas (aproximadamente 96.800 m²) com abundância de recursos hídricos: conta com água de mina natural e poço artesiano. Área formada por pastagens e espaço dedicado para plantio, já servida por energia elétrica e uma casa pequena de apoio.',
    highlights: [
      '4 alqueires (~96.800 m²)',
      'Água de mina natural',
      'Poço artesiano instalado',
      'Pastagens formadas e área de plantio',
      'Energia elétrica ligada',
      'Casa de apoio no local',
    ],
  },
  {
    id: 'mv-344',
    code: 'MV:344',
    title: 'Casa Aconchegante com Suíte no Bairro Cristais',
    purpose: 'Comprar',
    category: 'Casa',
    neighborhood: 'Bairro Cristais',
    regionTag: 'residencial',
    city: 'Caconde/SP',
    price: 320000,
    areaDisplay: '210 m²',
    areaSqm: 210,
    builtAreaDisplay: '90,70 m² construídos',
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parking: '2 vagas',
    featured: false,
    badge: 'Doc. Regular',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/1-3.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'Casa funcional com documentação 100% regularizada para financiamento: 3 dormitórios sendo 1 suíte, quintal e lavanderia coberta.',
    fullDescription:
      'Ótima escolha para moradia no tranquilo Bairro Cristais em Caconde/SP. Construída sobre terreno de 210 m² com 90,70 m² de área construída muito bem distribuídos em 3 dormitórios (sendo 1 suíte), 2 banheiros, sala integrada, cozinha, lavanderia coberta, quintal e garagem descoberta para 2 carros. Documentação totalmente regularizada, apta para financiamento bancário.',
    highlights: [
      'Documentação 100% regularizada',
      'Apta para financiamento bancário',
      '3 dormitórios (1 suíte)',
      '90,70 m² de área construída',
      'Lavanderia coberta e quintal',
      'Garagem para 2 veículos',
    ],
  },
  {
    id: 'mv-355',
    code: 'MV:355',
    title: 'Terreno Amplo de ~3.000 m² para Construção ou Investimento',
    purpose: 'Comprar',
    category: 'Terreno',
    neighborhood: 'Rua Alonso Leonel de Paiva',
    regionTag: 'residencial',
    city: 'Caconde/SP',
    price: 265000,
    areaDisplay: '3.000 m²',
    areaSqm: 3000,
    featured: true,
    badge: 'Oportunidade',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/10/4-1.png.webp',
    fallbackImage: '/images/sell-property.jpg',
    shortDescription:
      'Área urbana/periurbana de aproximadamente 3.000 m² com 7,5 metros de frente e acesso facilitado em Caconde.',
    fullDescription:
      'Excelente terreno de aproximadamente 3.000 m² situado na Rua Alonso Leonel de Paiva, em Caconde/SP, com 7,5 metros de frente e fácil acesso. Ideal para projetos residenciais de grande porte, chácara urbana, galpão ou investimento patrimonial com excelente valor por metro quadrado.',
    highlights: [
      'Aprox. 3.000 m² de área total',
      '7,5 metros de testada/frente',
      'Fácil acesso viário',
      'Ideal para construção ou investimento',
      'Excelente preço por m²',
    ],
  },
  {
    id: 'ml-46',
    code: 'ML:46',
    title: 'Casa Residencial Espaçosa com 2 Suítes e Churrasqueira',
    purpose: 'Alugar',
    category: 'Casa',
    neighborhood: 'Nova Estância',
    regionTag: 'residencial',
    city: 'Caconde/SP',
    price: 1760,
    areaDisplay: 'Residencial amplo',
    areaSqm: 220,
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parking: '2 vagas cobertas',
    featured: true,
    badge: '2 Suítes',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/Design-sem-nome.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'Conforto no Bairro Nova Estância: 3 dormitórios sendo 2 suítes, área de lazer com churrasqueira e garagem coberta.',
    fullDescription:
      'Casa ampla disponível para locação no valorizado Bairro Nova Estância em Caconde/SP. Oferece 3 dormitórios (sendo 2 suítes), 3 banheiros, sala espaçosa, cozinha, área de serviço, espaço gourmet com churrasqueira e garagem coberta para 2 carros. Locação realizada exclusivamente mediante fiador.',
    highlights: [
      '3 dormitórios sendo 2 suítes',
      'Área gourmet com churrasqueira',
      'Garagem coberta para 2 carros',
      'Bairro Nova Estância',
      'Locação mediante fiador',
    ],
    rentalRequirement: 'Locação mediante fiador',
  },
  {
    id: 'ml-28',
    code: 'ML:28',
    title: 'Casa Residencial Bem Localizada no Bairro Santa Cruz',
    purpose: 'Alugar',
    category: 'Casa',
    neighborhood: 'Bairro Santa Cruz',
    regionTag: 'residencial',
    city: 'Caconde/SP',
    price: 1200,
    areaDisplay: 'Residencial',
    areaSqm: 140,
    bedrooms: 2,
    bathrooms: 1,
    parking: '1 vaga coberta',
    featured: true,
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/11/4-1.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'Rua Heitor Tardelli, 98 — 2 dormitórios, sala, cozinha, área de serviço coberta, quintal e garagem coberta.',
    fullDescription:
      'Casa residencial prática e bem cuidada localizada na Rua Heitor Tardelli, nº 98, Bairro Santa Cruz em Caconde/SP. Conta com 2 dormitórios, sala, cozinha, 1 banheiro social, área de serviço coberta, quintal e 1 vaga de garagem coberta. Contrato de locação mediante apresentação de fiador.',
    highlights: [
      'Rua Heitor Tardelli, nº 98',
      '2 dormitórios bem iluminados',
      'Área de serviço coberta',
      'Quintal privativo',
      '1 vaga de garagem coberta',
      'Locação mediante fiador',
    ],
    rentalRequirement: 'Locação mediante fiador',
  },
  {
    id: 'ml-44',
    code: 'ML:44',
    title: 'Salas Comerciais Mobiliadas e Decoradas no Centro',
    purpose: 'Alugar',
    category: 'Sala Comercial',
    neighborhood: 'Centro',
    regionTag: 'centro',
    city: 'Caconde/SP',
    price: 500,
    priceNote: 'A partir de R$ 500/mês',
    areaDisplay: 'Prontas para uso',
    areaSqm: 35,
    featured: false,
    badge: 'Mobiliadas',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/3-4.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'Salas mobiliadas com recepção ampla no Centro de Caconde — ideais para consultórios, advocacia e profissionais liberais.',
    fullDescription:
      'Salas comerciais mobiliadas e decoradas com excelente apresentação profissional no Centro de Caconde/SP. Incluem recepção ampla para atendimento confortável aos seus clientes, prontas para início imediato das atividades. Valores a partir de R$ 500,00/mês.',
    highlights: [
      'Mobiliadas e decoradas',
      'Recepção ampla compartilhada',
      'Localização central estratégica',
      'Ideal para consultórios e escritórios',
      'A partir de R$ 500/mês',
    ],
  },
  {
    id: 'ml-41',
    code: 'ML:41',
    title: 'Salas Comerciais na Galeria Liuzzi — Centro',
    purpose: 'Alugar',
    category: 'Sala Comercial',
    neighborhood: 'Centro · Galeria Liuzzi',
    regionTag: 'centro',
    city: 'Caconde/SP',
    price: 400,
    priceNote: 'A partir de R$ 400/mês',
    areaDisplay: 'Ponto comercial',
    areaSqm: 30,
    featured: false,
    badge: 'Alto Fluxo',
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/09/1-2-1.png.webp',
    fallbackImage: '/images/about-editorial.jpg',
    shortDescription:
      'No ponto mais movimentado da cidade, ao lado do Banco do Brasil. Perfeitas para escritórios, consultórios e autônomos.',
    fullDescription:
      'Salas comerciais disponíveis na tradicional Galeria Liuzzi, ao lado do Banco do Brasil, no ponto de maior circulação do Centro de Caconde/SP. Ambiente seguro e acessível, com excelente visibilidade para escritórios, consultórios e prestadores de serviço. Planos a partir de R$ 400,00/mês.',
    highlights: [
      'Galeria Liuzzi — Centro',
      'Ao lado do Banco do Brasil',
      'Maior fluxo comercial da cidade',
      'A partir de R$ 400/mês',
      'Pronto para atendimento',
    ],
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  text: string;
  source: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'r1',
    author: 'Nathaly Semensato',
    initials: 'NS',
    rating: 5,
    text: 'Extremamente profissionais e éticos, nos ajudaram prontamente na divulgação desejada. Recomendamos a todos, pela excelência em atendimento e eficiência. São os melhores no tema, não só em Caconde, como na região!',
    source: 'Avaliação verificada no Google',
  },
  {
    id: 'r2',
    author: 'Paulo Alkmin',
    initials: 'PA',
    rating: 5,
    text: 'Profissionais capacitados, atenciosos, idôneos, de confiança. Recomendo sem hesitar.',
    source: 'Avaliação verificada no Google',
  },
  {
    id: 'r3',
    author: 'Ricardo Antonio Remedio',
    initials: 'RR',
    rating: 5,
    text: 'Foi ótima a experiência. Tudo simples e rápido. Parabéns a toda a equipe da Moreira Imóveis!',
    source: 'Avaliação verificada no Google',
  },
  {
    id: 'r4',
    author: 'Maria Das Graças Moreira',
    initials: 'MM',
    rating: 5,
    text: 'Excelentes profissionais. Atendimento impecável do início ao fim da negociação.',
    source: 'Avaliação verificada no Google',
  },
];

export interface RegionSpotlight {
  id: 'represa' | 'centro' | 'residencial' | 'rural';
  name: string;
  subtitle: string;
  description: string;
  count: number;
  image: string;
}

export const CACONDE_REGIONS: RegionSpotlight[] = [
  {
    id: 'represa',
    name: 'Represa Graminha',
    subtitle: 'Ranchos & Lazer Náutico',
    description: 'Ranchos pé na água, decks privativos e imóveis de temporada com alta liquidez.',
    count: PROPERTIES.filter((p) => p.regionTag === 'represa').length,
    image: '/images/hero-caconde.jpg',
  },
  {
    id: 'centro',
    name: 'Centro de Caconde',
    subtitle: 'Residencial & Comercial',
    description: 'Casas amplas e salas comerciais no ponto mais valorizado e movimentado da cidade.',
    count: PROPERTIES.filter((p) => p.regionTag === 'centro').length,
    image: '/images/about-editorial.jpg',
  },
  {
    id: 'residencial',
    name: 'Bairros Residenciais',
    subtitle: 'Nova Estância, Cristais & Santa Cruz',
    description: 'Casas com documentação regularizada e terrenos prontos para construir seu projeto.',
    count: PROPERTIES.filter((p) => p.regionTag === 'residencial').length,
    image: '/images/sell-property.jpg',
  },
  {
    id: 'rural',
    name: 'Zona Rural & Barrânia',
    subtitle: 'Chácaras & Sítios Produtivos',
    description: 'Áreas com água de mina, açudes, pastagens e refúgios cercados pela natureza da serra.',
    count: PROPERTIES.filter((p) => p.regionTag === 'rural').length,
    image:
      'https://moreiraimv.com.br/wp-content/webp-express/webp-images/uploads/2026/10/45.png.webp',
  },
];
