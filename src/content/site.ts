/**
 * Conteúdo da vitrine.
 *
 * Tudo o que aparece no site está aqui. Nenhum texto comercial vive nos
 * componentes. Os dados abaixo são provisórios: substitua pelos dados reais
 * da cliente antes de publicar (veja o README).
 */

export interface ServiceItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface HourItem {
  label: string;
  value: string;
}

export interface SiteContent {
  shortName: string;
  businessName: string;
  tagline: string;
  logo: {
    image: string;
    alt: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    description: string;
    image: string;
    imageAlt: string;
    note: string;
  };
  about: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    body: string;
    image: string;
    imageAlt: string;
    formation: string;
    experience: string;
  };
  services: ServiceItem[];
  visit: {
    address: string;
    reference: string;
    hours: HourItem[];
    mapQuery: string;
  };
  arrivalNote: string;
  whatsappNumber: string;
  instagramUrl: string;
}

const illustration = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const site: SiteContent = {
  shortName: "au.",
  businessName: "Ateliê de Unhas",
  tagline: "Cuidado em cada detalhe",
  logo: {
    image: "/images/logo.webp",
    alt: "Monograma dourado do ateliê",
  },

  hero: {
    headline: "Um detalhe",
    headlineAccent: "que muda tudo.",
    description:
      "Um espaço para desacelerar, cuidar de você e sair com as mãos do jeitinho que gosta.",
    image: illustration("photo-1604654894610-df63bc536371"),
    imageAlt: "Mãos com unhas cuidadas durante uma sessão de manicure",
    note: "Beleza nos pequenos rituais",
  },

  about: {
    eyebrow: "Quem vai cuidar de você",
    title: "Prazer,",
    titleAccent: "sou [nome].",
    lead: "Manicure profissional, com carinho por cada detalhe.",
    body:
      "Conte aqui, em poucas linhas, como você começou na área, quais cursos fez e o que gosta de fazer em cada atendimento. Este é o espaço para a cliente conhecer quem vai cuidar dela.",
    image: illustration("photo-1632345031435-8727f6897d53"),
    imageAlt: "Foto ilustrativa de uma manicure em atendimento",
    formation: "[Cursos ou certificações]",
    experience: "[Tempo de atuação]",
  },

  services: [
    {
      id: "manicure",
      label: "O clássico de sempre",
      title: "Manicure",
      description:
        "Cuidado das unhas, formato e esmaltação para renovar o visual das mãos.",
      image: "/images/service-1.svg",
      imageAlt: "Ilustração representando o serviço de manicure",
    },
    {
      id: "pedicure",
      label: "Um carinho a mais",
      title: "Pedicure",
      description:
        "Um momento de cuidado e beleza também para os pés.",
      image: "/images/service-2.svg",
      imageAlt: "Ilustração representando o serviço de pedicure",
    },
    {
      id: "esmaltação-gel",
      label: "Um brilho especial",
      title: "Esmaltação em gel",
      description:
        "Acabamento delicado para quem gosta de unhas sempre impecáveis.",
      image: "/images/service-3.svg",
      imageAlt: "Ilustração representando a esmaltação em gel",
    },
    {
      id: "nail-art",
      label: "Detalhes que encantam",
      title: "Nail art",
      description:
        "Desenhos e detalhes para deixar as unhas com a sua personalidade.",
      image: "/images/service-4.svg",
      imageAlt: "Ilustração representando nail art",
    },
  ],

  visit: {
    address: "Rua e número · Bairro\nCidade — UF",
    reference: "Adicione um ponto de referência para facilitar a chegada.",
    hours: [
      { label: "Segunda a sexta", value: "Inserir horário" },
      { label: "Sábado", value: "Inserir horário" },
      { label: "Domingo", value: "Fechado ou inserir horário" },
    ],
    mapQuery: "",
  },

  arrivalNote:
    "O atendimento é feito por ordem de chegada. É só vir durante o horário de funcionamento — não precisa marcar horário.",

  /* Número real com DDI + DDD (somente dígitos). */
  whatsappNumber: "5511967960924",
  instagramUrl: "",
};
