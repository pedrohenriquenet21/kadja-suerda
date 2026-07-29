// ============================================================
// DADOS DO SALÃO — edite tudo por aqui, os componentes puxam
// as informações automaticamente a partir deste arquivo.
// ============================================================

export const SITE = {
  name: 'Kadja Suerda',
  city: 'Natal',
  state: 'RN',
  neighborhood: 'Potengi',
  address: 'Av. Dr. João Medeiros Filho, 3891B',
  addressFull: 'Av. Dr. João Medeiros Filho, 3891B - Potengi, Natal/RN - CEP 59120-200',
  zipCode: '59120-200',
  phoneDisplay: '(84) 98788-6452',
  whatsappNumber: '5584987886452', // apenas dígitos, com DDI 55
  rating: 4.3,
  reviewCount: 300,
  hours: {
    open: 'Quarta a segunda: 09h às 18h',
    closed: 'Terça-feira: fechado',
  },
  // TODO: substitua pelo link real do Instagram do salão
  instagramUrl: 'https://instagram.com/kadjasuerda',
  instagramHandle: '@kadjasuerda',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Av.+Dr.+Jo%C3%A3o+Medeiros+Filho%2C+3891B%2C+Potengi%2C+Natal+-+RN%2C+59120-200&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Av.+Dr.+Jo%C3%A3o+Medeiros+Filho%2C+3891B%2C+Potengi%2C+Natal+-+RN%2C+59120-200',
};

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Avaliações', href: '#depoimentos' },
  { label: 'Localização', href: '#localizacao' },
];

export const DIFFERENTIALS = [
  {
    icon: 'HeartHandshake',
    title: 'Atendimento personalizado',
    text: 'Cada cabelo, cada pele, cada rotina é diferente — e o seu atendimento também é.',
  },
  {
    icon: 'GraduationCap',
    title: 'Profissionais qualificados',
    text: 'Equipe em constante atualização técnica para entregar resultados consistentes.',
  },
  {
    icon: 'Sparkles',
    title: 'Produtos de qualidade',
    text: 'Linhas selecionadas que respeitam a saúde dos fios e da pele a longo prazo.',
  },
  {
    icon: 'Snowflake',
    title: 'Ambiente climatizado',
    text: 'Um espaço confortável para relaxar do início ao fim do seu atendimento.',
  },
  {
    icon: 'Smile',
    title: 'Atendimento humanizado',
    text: 'Você é ouvida antes de qualquer procedimento começar.',
  },
  {
    icon: 'MapPin',
    title: 'Excelente localização',
    text: 'Em Potengi, de fácil acesso para toda a zona norte de Natal.',
  },
] as const;

export const SERVICES = [
  { category: 'CABELO', name: 'Corte Feminino', text: 'Cortes desenhados para o formato do seu rosto e a rotina do seu dia a dia.' },
  { category: 'CABELO', name: 'Escova', text: 'Movimento e brilho que duram — para o trabalho, a festa ou o dia comum.' },
  { category: 'COR', name: 'Coloração', text: 'Tons estudados para valorizar sua pele e manter a saúde do fio.' },
  { category: 'COR', name: 'Mechas', text: 'Iluminação natural ou contraste marcado — a técnica certa para seu objetivo.' },
  { category: 'TRATAMENTO', name: 'Hidratação', text: 'Reposição de água e nutrientes para fios macios e com movimento.' },
  { category: 'TRATAMENTO', name: 'Reconstrução', text: 'Recuperação estrutural para fios danificados por química ou calor.' },
  { category: 'TRATAMENTO', name: 'Progressiva', text: 'Redução de volume e frizz, com respeito à saúde do fio.' },
  { category: 'MÃOS E PÉS', name: 'Manicure', text: 'Cuidado minucioso, do preparo ao acabamento impecável.' },
  { category: 'MÃOS E PÉS', name: 'Pedicure', text: 'Relaxamento e cuidado completo para os seus pés.' },
  { category: 'EXPRESSÃO', name: 'Design de Sobrancelhas', text: 'Formato que harmoniza com as linhas naturais do seu rosto.' },
  { category: 'EXPRESSÃO', name: 'Maquiagem', text: 'Para eventos, ensaios ou apenas porque você merece se ver linda hoje.' },
  { category: 'TRATAMENTO', name: 'Tratamentos Capilares', text: 'Protocolos específicos para queda, caspa, oleosidade e ressecamento.' },
] as const;

// TODO: substitua os itens abaixo pelas fotos reais do salão (galeria)
export const GALLERY = [
  { label: 'Coloração', tall: true },
  { label: 'Corte' },
  { label: 'Mechas' },
  { label: 'Manicure' },
  { label: 'Maquiagem' },
  { label: 'Sobrancelhas' },
];

export const TESTIMONIALS = [
  {
    quote: 'Trabalho muito bem feito, produtos de qualidade e um cappuccino sem igual.',
    stars: 5,
    source: 'Avaliação Google',
  },
  {
    quote: 'Sugiro apenas um treinamento da equipe para o acolhimento na chegada.',
    stars: 4,
    source: 'Avaliação Google',
  },
  {
    quote: 'Melhor corte da Zona Norte de Natal, se brincar de toda Natal.',
    stars: 5,
    source: 'Avaliação Google',
  },
];

// TODO: substitua pelos nomes, especialidades e fotos reais da equipe
export const TEAM = [
  { name: 'Nome da Profissional', role: 'Coloração & Mechas', text: 'Especialista em tons personalizados e técnicas de iluminação natural.' },
  { name: 'Nome da Profissional', role: 'Corte & Escova', text: 'Referência em cortes que respeitam a textura natural de cada fio.' },
  { name: 'Nome da Profissional', role: 'Manicure & Design', text: 'Precisão nos detalhes que fazem toda a diferença no acabamento.' },
];
