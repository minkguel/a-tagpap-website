// Site-wide content configuration for A Tagpap ApS
// Edit this file to update content across the website

export const siteConfig = {
  name: "A Tagpap & Søn ",
  tagline: "Professionelle Tageksperter",
  description: "Vi er specialister i tagpapløsninger af højeste kvalitet. Med mange års erfaring leverer vi professionelt håndværk til private og erhverv i hele Danmark.",
  phone: "+45 22 93 99 29",
  email: "a-tagpap@outlook.dk",
  address: {
    street: "Pedersborg Torv 5",
    city: "4180 Sorø",
    country: "Danmark"
  },
  cvr: "41024194",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61555746993124"
  }
};

export const navigation = [
  { name: "Forside", href: "/" },
  { name: "Om Os", href: "/om-os" },
  { name: "Projekter", href: "/projekter" },
  { name: "Job", href: "/job" },
  { name: "Kontakt", href: "/kontakt" }
];

export const services = [
  {
    id: "fladttag",
    title: "Fladt tag",
    description: "Vi har stor erfaring med at lægge flade tage, og vi kan hjælpe dig med at finde den helt rigtige løsning til dit tag",
    image: "/projects/fladttag/fladttag.jpg"
  },
  {
    id: "listedaekning",
    title: "Listedækning",
    description: "Traditionel listedækning udført af erfarne håndværkere med øje for kvalitet og detaljer.",
    image: "/projects/listedaekning/listedaekning.jpg"
  },
  {
    id: "glatdaekning",
    title: "Glatdækning",
    description: "Moderne glatdækning der giver et stilrent og holdbart resultat til dit tag.",
    image: "/projects/glatdaekning/glatdaekning.jpg"
  },
  {
    id: "sedumtag",
    title: "Sedumtag / Grønt Tag",
    description: "Et sedumtag er et levende tagdække af hårdføre stenurt-planter, der effektivt absorberer regnvand, forbedrer bygningens isolering og skaber bedre vilkår for biodiversiteten.",
    image: "/projects/sedumtag/sedumtag.jpg"
  },
  {
    id: "tagisolering",
    title: "Tagisolering",
    description: "Vi tilbyder professionel tagisolering der kan spare dig for mange penge på varmeregningen.",
    image: "/projects/tagisolering/tagisolering.jpg"
  },
  {
    id: "tagservice",
    title: "Tagservice",
    description: "Vi tilbyder professionel tagservice, som taginspektion, tagrens og tagreparation.",
    image: "/projects/tagservice/tagservice.jpg"
  }
];

export const stats = [
  { value: "20+", label: "Års erfaring" },
  { value: "100%", label: "Kundetilfredshed" }
];

export const testimonials = [
  {
    quote: "Vi fik lagt nyt tagpap af høj kvalitet på vores hus i Sorø, og vi kunne ikke være mere tilfredse med resultatet. A Tagpap leverede en professionel service fra start til slut, og vi kan varmt anbefale dem til alle, der har brug for tagdækning.",
    author: "Mette Hansen"
  },
  {
    quote: "A Tagpap er et pålideligt og dygtigt tagdækningsfirma. De var hurtige til at reagere på vores henvendelse, gav os en fair pris og udførte arbejdet til perfektion. Vi er meget glade for vores nye tag og takker A Tagpap for deres fantastiske arbejde.",
    author: "Michael Pedersen"
  },
  {
    quote: "Efter at have fået anbefalet A Tagpap af en ven, kontaktede vi dem for at få udskiftet vores gamle tagpap. Vi blev imponeret over deres professionalisme, effektivitet og ikke mindst det flotte resultat. Vi vil helt sikkert benytte os af deres tjenester igen i fremtiden.",
    author: "Louise Nielsen"
  }
];

export const team = [
  {
    name: "Anders Sabransky",
    role: "Tagdækker",
    image: "/team/anders.jpg",
    phone: "+45 22 39 20 27"
  },
  {
    name: "Mathias Wass Bolander",
    role: "Tagdækker",
    image: "/team/mathias.jpg",
    phone: "+45 30 52 74 87"
  },
  {
    name: "Patrick Feilberg",
    role: "Tagdækker",
    image: "/team/patrick.jpg"
  },
  {
    name: "Sergei Cheban",
    role: "Arbejdsmand",
    image: "/team/sergei.jpg"
  },
  {
    name: "Rung-Arun Petersen",
    role: "Kundeservice",
    image: "/team/rung.jpg",
    phone: `${siteConfig.phone}`
  }
];

export const jobOpenings = [
  {
    id: 1,
    title: "Erfaren Tagdækker",
    type: "Fuldtid",
    location: "Roskilde",
    description: "Vi søger en erfaren tagdækker til vores team. Du skal have mindst 3 års erfaring og være klar til at arbejde selvstændigt på projekter.",
    requirements: [
      "Mindst 3 års erfaring som tagdækker",
      "Kørekort B",
      "Evne til at arbejde selvstændigt",
      "Godt humør og samarbejdsevner"
    ],
    benefits: [
      "Konkurrencedygtig løn",
      "Pension og forsikring",
      "Firmabil",
      "Løbende efteruddannelse"
    ]
  },
  {
    id: 2,
    title: "Tagdækkerlærling",
    type: "Læreplads",
    location: "Roskilde",
    description: "Er du klar til at starte din karriere som tagdækker? Vi tilbyder en spændende læreplads med erfarne kolleger og alsidige opgaver.",
    requirements: [
      "Grundforløb gennemført",
      "Interesse for håndværk",
      "Arbejdsomhed og pålidelighed",
      "Ikke bange for højder"
    ],
    benefits: [
      "Læreløn efter overenskomst",
      "Dygtige kolleger",
      "Spændende projekter",
      "Mulighed for fastansættelse"
    ]
  }
];

export const projectCategories = [
  { id: "all", name: "Alle projekter" },
  { id: "fladttag", name: "Fladt tag" },
  { id: "listedaekning", name: "Listedækning" },
  { id: "glatdaekning", name: "Glatdækning" },
  { id: "tagisolering", name: "Tagisolering" },
  { id: "tagservice", name: "Tagservice" },
  { id: "sedumtag", name: "Sedumtag / Grønt tag" }
];

export const projects = [
  // Fladt tag projects (7 images)
  { id: 1, category: ["fladttag"], images: ["/projects/fladttag/fladttag.jpg"] },
  { id: 2, category: ["fladttag"], images: ["/projects/fladttag/fladttag2.jpg"] },
  { id: 3, category: ["fladttag"], images: ["/projects/fladttag/fladttag3.jpg"] },
  { id: 4, category: ["fladttag"], images: ["/projects/fladttag/fladttag4.jpg"] },
  { id: 5, category: ["fladttag"], images: ["/projects/fladttag/fladttag5.jpg"] },
  { id: 6, category: ["fladttag"], images: ["/projects/fladttag/fladttag6.jpg"] },
  { id: 7, category: ["fladttag"], images: ["/projects/fladttag/fladttag7.jpg"] },

  // Listedækning projects (13 images)
  { id: 8, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning.jpg"] },
  { id: 9, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning2.jpg"] },
  { id: 10, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning3.jpg"] },
  { id: 11, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning4.jpg"] },
  { id: 12, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning5.jpg"] },
  { id: 13, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning6.jpg"] },
  { id: 14, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning7.jpg"] },
  { id: 15, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning8.jpg"] },
  { id: 16, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning9.jpg"] },
  { id: 17, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning10.jpg"] },
  { id: 18, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning11.jpg"] },
  { id: 19, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning12.jpg"] },
  { id: 20, category: ["listedaekning"], images: ["/projects/listedaekning/listedaekning13.jpg"] },

  // Glatdækning projects (2 images)
  { id: 21, category: ["glatdaekning"], images: ["/projects/glatdaekning/glatdaekning.jpg"] },
  { id: 22, category: ["glatdaekning"], images: ["/projects/glatdaekning/glatdaekning2.jpg"] },

  // Sedumtag projects (1 image)
  { id: 23, category: ["sedumtag"], images: ["/projects/sedumtag/sedumtag.jpg"] },

  // Tagisolering projects (1 image)
  { id: 24, category: ["tagisolering"], images: ["/projects/tagisolering/tagisolering.jpg"] },

  // Tagservice projects (1 image)
  { id: 25, category: ["tagservice"], images: ["/projects/tagservice/tagservice.jpg"] }
];
