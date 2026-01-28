// Site-wide content configuration for aTag ApS
// Edit this file to update content across the website

export const siteConfig = {
  name: "aTag ApS",
  tagline: "Professionel Tagekspert",
  description: "Vi er specialister i tagløsninger af højeste kvalitet. Med mange års erfaring leverer vi professionelt håndværk til private og erhverv i hele Danmark.",
  phone: "+45 12 34 56 78",
  email: "info@atag.dk",
  address: {
    street: "Tagvej 123",
    city: "4000 Roskilde",
    country: "Danmark"
  },
  cvr: "12345678",
  social: {
    facebook: "https://facebook.com/atagaps",
    instagram: "https://instagram.com/atagaps",
    linkedin: "https://linkedin.com/company/atagaps"
  }
};

export const navigation = [
  { name: "Forside", href: "/" },
  { name: "Om Os", href: "/om-os" },
  { name: "Projekter", href: "/projekter" },
  { name: "Karriere", href: "/karriere" },
  { name: "Kontakt", href: "/kontakt" }
];

export const services = [
  {
    id: "tagpap",
    title: "Tagpap",
    description: "Professionel tagpapbelægning med garanti. Vi arbejder med de bedste materialer for lang holdbarhed.",
    icon: "Shield"
  },
  {
    id: "tagdaekning",
    title: "Tagdækning",
    description: "Komplet tagdækning til alle typer ejendomme. Fra små private hjem til store erhvervsbyggerier.",
    icon: "Home"
  },
  {
    id: "listedaekning",
    title: "Listedækning",
    description: "Traditionel listedækning udført af erfarne håndværkere med øje for kvalitet og detaljer.",
    icon: "Layers"
  },
  {
    id: "glatdaekning",
    title: "Glatdækning",
    description: "Moderne glatdækning der giver et stilrent og holdbart resultat til dit tag.",
    icon: "Square"
  },
  {
    id: "reparation",
    title: "Tagreparation",
    description: "Hurtig og pålidelig reparation af alle typer tagskader. Vi står klar når uheldet er ude.",
    icon: "Wrench"
  },
  {
    id: "inspektion",
    title: "Taginspektion",
    description: "Grundig inspektion og vurdering af dit tags tilstand med detaljeret rapport.",
    icon: "Search"
  }
];

export const stats = [
  { value: "25+", label: "Års erfaring" },
  { value: "1500+", label: "Projekter udført" },
  { value: "100%", label: "Kundetilfredshed" },
  { value: "10", label: "Års garanti" }
];

export const testimonials = [
  {
    quote: "aTag leverede et fantastisk resultat på vores nye tag. Professionelt arbejde fra start til slut, og de overholdt tidsplanen præcist.",
    author: "Lars Andersen",
    role: "Privat kunde, Roskilde",
    rating: 5
  },
  {
    quote: "Vi har brugt aTag til flere projekter, og de leverer altid kvalitetsarbejde. Kan varmt anbefales til alle tagopgaver.",
    author: "Mette Christensen",
    role: "Ejendomsadministrator",
    rating: 5
  },
  {
    quote: "Fra tilbud til færdigt tag var kommunikationen i top. Prisen var fair, og resultatet oversteg vores forventninger.",
    author: "Henrik Nielsen",
    role: "Privat kunde, København",
    rating: 5
  }
];

export const team = [
  {
    name: "Thomas Jensen",
    role: "Direktør & Grundlægger",
    bio: "Med over 25 års erfaring i branchen grundlagde Thomas aTag ApS med en vision om at levere tagløsninger af højeste kvalitet.",
    image: "/team/thomas.jpg"
  },
  {
    name: "Marie Hansen",
    role: "Projektleder",
    bio: "Marie sikrer at alle projekter kører glat og at kunderne altid er tilfredse. Hun har været med siden starten.",
    image: "/team/marie.jpg"
  },
  {
    name: "Peter Sørensen",
    role: "Tagdækker Svend",
    bio: "Peter er vores dygtigste tagdækker med bronzemedalje fra DM i Skills 2020. Han sikrer kvalitet i hver eneste detalje.",
    achievements: ["DM Skills Bronze 2020"],
    image: "/team/peter.jpg"
  }
];

export const achievements = [
  {
    title: "DM Skills Bronze 2020",
    description: "Vores tagdækker Peter Sørensen vandt bronze ved DM i Skills 2020"
  },
  {
    title: "Certificeret virksomhed",
    description: "Vi er certificeret i de nyeste tagbelægningsmetoder"
  },
  {
    title: "Miljøbevidst",
    description: "Vi arbejder bæredygtigt og genbruger materialer hvor muligt"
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
  { id: "tagpap", name: "Tagpap" },
  { id: "tagdaekning", name: "Tagdækning" },
  { id: "listedaekning", name: "Listedækning" },
  { id: "glatdaekning", name: "Glatdækning" },
  { id: "erhverv", name: "Erhverv" },
  { id: "privat", name: "Privat" }
];

export const projects = [
  {
    id: 1,
    title: "Villa i Roskilde",
    category: ["privat", "tagpap"],
    description: "Komplet nyt tagpaptag på villa fra 1960'erne. Inklusiv isolering og nye tagrender.",
    images: ["/projects/project1.jpg"],
    year: "2024",
    location: "Roskilde"
  },
  {
    id: 2,
    title: "Erhvervsbygning Køge",
    category: ["erhverv", "tagpap"],
    description: "1200 m² tagpap på lagerbygning. Udført på kun 2 uger.",
    images: ["/projects/project2.jpg"],
    year: "2024",
    location: "Køge"
  },
  {
    id: 3,
    title: "Sommerhus Gilleleje",
    category: ["privat", "listedaekning"],
    description: "Traditionel listedækning på charmerende sommerhus ved kysten.",
    images: ["/projects/project3.jpg"],
    year: "2023",
    location: "Gilleleje"
  },
  {
    id: 4,
    title: "Rækkehuse Holbæk",
    category: ["privat", "glatdaekning"],
    description: "Glatdækning på 8 rækkehuse. Koordineret projekt med andelsboligforening.",
    images: ["/projects/project4.jpg"],
    year: "2023",
    location: "Holbæk"
  },
  {
    id: 5,
    title: "Kontorbygning København",
    category: ["erhverv", "tagdaekning"],
    description: "Komplet tagdækning på moderne kontorbygning i Københavns centrum.",
    images: ["/projects/project5.jpg"],
    year: "2023",
    location: "København"
  },
  {
    id: 6,
    title: "Historisk ejendom Helsingør",
    category: ["privat", "listedaekning"],
    description: "Renovering af historisk tag med fokus på bevarelse af original stil.",
    images: ["/projects/project6.jpg"],
    year: "2022",
    location: "Helsingør"
  }
];
