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

export interface GalleryItem {
  image: string;
  alt: string;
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
    specialties: string;
    serviceNote: string;
  };
  services: ServiceItem[];
  gallery: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    items: GalleryItem[];
  };
  video: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    src: string;
    poster: string;
  };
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

export const site: SiteContent = {
  shortName: "KM",
  businessName: "KM - Popular",
  tagline: "Cuidado em cada detalhe",
  logo: {
    image: "/images/logo.webp",
    alt: "Monograma dourado do ateliê",
  },

  hero: {
    headline: "Um detalhe",
    headlineAccent: "que muda tudo.",
    description:
      "Um espaço para desacelerar, cuidar de você e sair do seu jeitinho.",
    image: "/images/photo-1.webp",
    imageAlt: "Unhas cuidadas durante um atendimento no ateliê",
    note: "Beleza nos pequenos rituais",
  },

  about: {
    eyebrow: "Quem vai cuidar de você",
    title: "Bem-vinda à",
    titleAccent: "KM - Popular.",
    lead: "Duas amigas, um mesmo cuidado: deixar você se sentindo bem.",
    body:
      "A KM - Popular nasceu da parceria de duas amigas que dividem o gosto por cuidar de gente. Aqui, cada atendimento é feito sem pressa, com atenção aos detalhes e aquele carinho de quem gosta do que faz — das unhas às sobrancelhas e cílios. É um espaço simples e acolhedor, para você chegar, relaxar e sair do seu jeitinho.",
    image: "/images/photo-2.webp",
    imageAlt: "Um registro do dia a dia na KM - Popular",
    specialties: "Unhas · Sobrancelhas · Cílios",
    serviceNote: "Por ordem de chegada",
  },

  services: [
    {
      id: "manicure",
      label: "O clássico de sempre",
      title: "Manicure",
      description:
        "Cuidado das unhas, formato e esmaltação para renovar o visual das mãos.",
      image: "/images/service-manicure.webp",
      imageAlt: "Unhas feitas no ateliê durante o serviço de manicure",
    },
    {
      id: "pedicure",
      label: "Um carinho a mais",
      title: "Pedicure",
      description:
        "Um momento de cuidado e beleza também para os pés.",
      image: "/images/service-pedicure.webp",
      imageAlt: "Pés cuidados durante o serviço de pedicure",
    },
    {
      id: "sobrancelhas",
      label: "Um olhar bem desenhado",
      title: "Design de sobrancelhas",
      description:
        "Design personalizado para valorizar o formato natural das suas sobrancelhas.",
      image: "/images/service-sobrancelhas.webp",
      imageAlt: "Sobrancelhas desenhadas no ateliê",
    },
    {
      id: "cilios",
      label: "Um olhar marcante",
      title: "Cílios híbridos",
      description:
        "Fios aplicados com leveza para um olhar mais cheio e natural.",
      image: "/images/service-cilios.webp",
      imageAlt: "Cílios híbridos aplicados no ateliê",
    },
  ],

  gallery: {
    eyebrow: "Nossos trabalhos",
    title: "Detalhes que",
    titleAccent: "a gente cria.",
    description:
      "Uma seleção de trabalhos feitos por aqui. Toque em uma foto para ampliar.",
    items: [
      {
        image: "/images/photo-1.webp",
        alt: "Trabalho de unhas do ateliê — foto 1",
      },
      {
        image: "/images/photo-2.webp",
        alt: "Trabalho de unhas do ateliê — foto 2",
      },
      {
        image: "/images/photo-3.webp",
        alt: "Trabalho de unhas do ateliê — foto 3",
      },
      {
        image: "/images/photo-4.webp",
        alt: "Trabalho de unhas do ateliê — foto 4",
      },
    ],
  },

  video: {
    eyebrow: "Bastidores",
    title: "Um pouco do",
    titleAccent: "nosso dia.",
    description:
      "Do cuidado com cada detalhe ao resultado final: um gostinho do que espera por você.",
    src: "/media/video.mp4",
    poster: "/media/video-poster.jpg",
  },

  visit: {
    address: "Estrada do Iguatemi, 2881\nCidade Tiradentes — São Paulo, SP",
    reference: "Estacionamento Negreiros — box 3",
    hours: [
      { label: "Segunda a sábado", value: "09:00 às 18:00" },
      { label: "Domingo", value: "09:00 às 14:00" },
    ],
    mapQuery: "Estrada do Iguatemi, 2881, Cidade Tiradentes, São Paulo - SP",
  },

  arrivalNote:
    "O atendimento é feito por ordem de chegada. É só vir durante o horário de funcionamento — não precisa marcar horário.",

  /* Número real com DDI + DDD (somente dígitos). */
  whatsappNumber: "5511949801525",
  instagramUrl: "https://www.instagram.com/kmpopular_unidadeformosa/",
};
