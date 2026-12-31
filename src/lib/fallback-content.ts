import type {
  BlogPostRecord,
  FounderRecord,
  GalleryItem,
  MediaRecord,
  ServiceRecord,
  SettingsRecord,
} from "@/lib/types";

export const ABOUT_COPY = {
  title: "About Madox Studioz",
  subtitle: "Turning Stories into Cinematic Experiences",
  paragraphs: [
    "Madox Studioz is a Dehradun-based film production studio founded by Shivam Bhatt (Maddy), a passionate filmmaker with over 5 years of experience in the film production industry. Certified by the Asian Academy of Film and Television (AAFT), Marwah Studios, Shivam brings professional filmmaking knowledge, creative vision and practical industry experience to every project.",
    "From short films and documentaries to music videos and wedding cinematography, we specialize in capturing stories that connect with people and leave a lasting impression. Our approach combines creative storytelling, technical expertise and attention to detail to deliver quality productions that reflect the true essence of every story.",
  ],
  visionTitle: "Our Vision",
  vision: [
    "We envision making Dehradun a recognized hub for film production and creative storytelling. With Uttarakhand’s breathtaking landscapes, rich culture and growing creative talent, we believe the region has immense potential to become a destination for filmmakers and production houses.",
    "Our mission is not just to produce films but to contribute to the growth of the local film industry, create opportunities for emerging talent and put Dehradun on the map of India’s creative and cinematic landscape.",
  ],
  philosophyTitle: "Our Philosophy",
  philosophy: [
    "At Madox Studioz, every frame has a purpose, every story deserves to be told, and every project is an opportunity to create something extraordinary.",
    "We don’t just capture moments. We create stories worth remembering.",
  ],
};

export const FALLBACK_SETTINGS: SettingsRecord = {
  id: "default",
  phone: "+91 8979404876",
  whatsappNumber: "918979404876",
  email: "madoxstudioz2025@gmail.com",
  address: "11 Ganesh Vihar, Ajabpur Khurd, Dehradun",
  instagramUrl: "",
  facebookUrl: "",
  twitterUrl: "https://x.com/madoxstudioz",
  whatsappPrefill:
    "Hello Madox Studioz, I would like to discuss a film project.",
  defaultShareImageUrl: "/seed-assets/hero.jpg",
  defaultShareImageAlt:
    "A filmmaker seated on a red jeep beside a mountain lake in Uttarakhand",
  defaultShareImagePathname: "",
  studioIntro:
    "Madox Studioz is a film production house in Dehradun making short films, documentaries, music videos and wedding cinematography across Uttarakhand.",
  heroHeadline: "Madox Studioz",
  heroSubhead: "Film production in Dehradun",
  updatedAt: new Date("2026-01-01T00:00:00.000Z"),
};

export const FALLBACK_MEDIA: MediaRecord[] = [
  {
    id: "hero",
    slot: "hero",
    kind: "hero",
    url: "/seed-assets/hero.jpg",
    pathname: "",
    alt: "A filmmaker seated on a red jeep beside a still lake, with Himalayan ridges behind him",
    category: "",
    youtubeId: "",
    sortOrder: 0,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-music-01",
    slot: "gallery-music-01",
    kind: "gallery",
    url: "/seed-assets/gallery-music-01.jpg",
    pathname: "",
    alt: "A couple walking the shoreline at dusk, filmed as a wide cinematic still",
    category: "Music Videos",
    youtubeId: "",
    sortOrder: 1,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-music-02",
    slot: "gallery-music-02",
    kind: "gallery",
    url: "/seed-assets/gallery-music-02.jpg",
    pathname: "",
    alt: "Key art for the music video Home Town, directed by Maddy for Sarry Vaidya",
    category: "Music Videos",
    youtubeId: "",
    sortOrder: 2,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-01",
    slot: "gallery-wedding-01",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-01.jpg",
    pathname: "",
    alt: "A bride’s hennaed hands holding an engagement ring against sequinned fabric",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 3,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-02",
    slot: "gallery-wedding-02",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-02.jpg",
    pathname: "",
    alt: "A groom’s hand resting over a bride’s hennaed hand with rings and bangles",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 4,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-03",
    slot: "gallery-wedding-03",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-03.jpg",
    pathname: "",
    alt: "A bride and groom smiling at each other inside a mirrored elevator",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 5,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-04",
    slot: "gallery-wedding-04",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-04.jpg",
    pathname: "",
    alt: "A bride in ivory and a groom in a pink kurta walking together outdoors",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 6,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-05",
    slot: "gallery-wedding-05",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-05.jpg",
    pathname: "",
    alt: "A bride in white looking down, henna on her hand and jewellery at her neck",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 7,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-06",
    slot: "gallery-wedding-06",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-06.jpg",
    pathname: "",
    alt: "A bride in red bridal wear against a saturated red backdrop with her silhouette behind her",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 8,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "gallery-wedding-07",
    slot: "gallery-wedding-07",
    kind: "gallery",
    url: "/seed-assets/gallery-wedding-07.jpg",
    pathname: "",
    alt: "Close profile of a bride in a red and gold veil during a wedding ritual",
    category: "Weddings",
    youtubeId: "",
    sortOrder: 9,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  },
];

export const FALLBACK_SERVICES: ServiceRecord[] = [
  {
    id: "short-films",
    slug: "short-films",
    title: "Short Films",
    summary:
      "Narrative shorts shaped for festivals, platforms and private premieres, made with a crew that treats every scene as a complete film.",
    description:
      "A short film has to earn attention quickly and still leave a lasting feeling. At Madox Studioz we develop the idea with you, write or refine the screenplay, plan the shoot around performance and location, and finish the picture with sound, colour and titles that belong to the story. Whether the film is a character study set in Dehradun or a piece meant for a festival circuit, the work stays focused on clarity, rhythm and a frame that feels intentional.",
    processHtml:
      "<ol><li>Story conversation and a written treatment.</li><li>Script, casting notes and a shot plan.</li><li>Production on location with a compact crew.</li><li>Edit, sound, colour and delivery masters.</li></ol>",
    imageUrl: "/seed-assets/service-short-films.jpg",
    imagePathname: "",
    imageAlt:
      "A couple on a lakeshore at dusk, a narrative still used for short film work",
    metaTitle: "Short Film Production in Dehradun | Madox Studioz",
    metaDescription:
      "Short film production in Dehradun by Madox Studioz. Story development, shooting and finishing for narrative films across Uttarakhand.",
    sortOrder: 0,
    faqs: [
      {
        id: "sf-1",
        question: "Do you help develop the story, or only shoot a finished script?",
        answer:
          "Both. We can start from a rough idea and build a treatment and script, or work from pages you already have.",
        sortOrder: 0,
      },
      {
        id: "sf-2",
        question: "Can a short film be shot in and around Dehradun?",
        answer:
          "Yes. Dehradun and the surrounding hills give us interiors, streets, forests and open landscapes without leaving the region.",
        sortOrder: 1,
      },
      {
        id: "sf-3",
        question: "What do we receive at the end of the project?",
        answer:
          "A finished film in the formats agreed for festivals, platforms or private screening, plus selected stills from the shoot.",
        sortOrder: 2,
      },
    ],
  },
  {
    id: "documentaries",
    slug: "documentaries",
    title: "Documentaries",
    summary:
      "Observational and interview-led documentaries that stay close to people, places and the pace of real events.",
    description:
      "Documentary work asks for patience. We spend time with the subject, listen before we frame, and build a structure that respects what actually happened. Madox Studioz produces documentaries for organisations, artists and independent storytellers who want a film that can travel — from a community portrait in Uttarakhand to a profile that needs a clear narrative spine. Interviews, observational scenes and landscape are cut together so the viewer understands both the facts and the feeling of the place.",
    processHtml:
      "<ol><li>Research, access and a documentary approach note.</li><li>Field recording of interviews and observational scenes.</li><li>Assembly, story edit and narration or titles if needed.</li><li>Sound mix, colour and delivery.</li></ol>",
    imageUrl: "/seed-assets/service-documentaries.jpg",
    imagePathname: "",
    imageAlt:
      "Wide landscape of a lake and mountain ridges, used as a documentary still",
    metaTitle: "Documentary Film Production in Dehradun | Madox Studioz",
    metaDescription:
      "Documentary production in Dehradun and Uttarakhand. Research, filming and finishing for portraits, places and organisations.",
    sortOrder: 1,
    faqs: [
      {
        id: "doc-1",
        question: "How long does a documentary take?",
        answer:
          "It depends on access and length. A short portrait can move quickly; a film that follows events over time needs a longer schedule. We set the timeline after the first conversation.",
        sortOrder: 0,
      },
      {
        id: "doc-2",
        question: "Do you film interviews as well as observational scenes?",
        answer:
          "Yes. Many documentaries need both: a clear spoken record and scenes that show the subject in their own setting.",
        sortOrder: 1,
      },
      {
        id: "doc-3",
        question: "Can the film include locations outside Dehradun?",
        answer:
          "Yes. We are based in Dehradun and regularly work across Uttarakhand, travelling wherever the story requires.",
        sortOrder: 2,
      },
    ],
  },
  {
    id: "music-videos",
    slug: "music-videos",
    title: "Music Videos",
    summary:
      "Music video production in Uttarakhand, built around the track, the artist and a visual idea that can hold a full song.",
    description:
      "A music video has to move with the song and still feel like a film. We listen to the track, propose a visual treatment, plan performance and narrative coverage, and cut to the rhythm of the record. Madox Studioz has directed music videos including Home Town for Sarry Vaidya, and we bring the same attention to emerging artists and established musicians who want a video shot with cinema cameras, considered lighting and locations that belong to the lyric.",
    processHtml:
      "<ol><li>Track listen and visual treatment.</li><li>Location, styling and shot list locked to the song structure.</li><li>Performance and narrative shoot.</li><li>Edit to picture lock, colour and delivery masters.</li></ol>",
    imageUrl: "/seed-assets/service-music-videos.jpg",
    imagePathname: "",
    imageAlt:
      "Promotional still for the music video Home Town, directed by Maddy",
    metaTitle: "Music Video Production in Uttarakhand | Madox Studioz",
    metaDescription:
      "Music video production in Uttarakhand by Madox Studioz, a film production house in Dehradun. Treatments, shoots and finishing for artists.",
    sortOrder: 2,
    faqs: [
      {
        id: "mv-1",
        question: "Do you write the concept, or work from our idea?",
        answer:
          "Either way. We can propose a treatment from the track, or develop a concept you already have into a shootable plan.",
        sortOrder: 0,
      },
      {
        id: "mv-2",
        question: "Can the video mix performance and story?",
        answer:
          "Yes. Many of our videos combine artist performance with a narrative thread so the song has both presence and a world around it.",
        sortOrder: 1,
      },
      {
        id: "mv-3",
        question: "What delivery formats do you provide?",
        answer:
          "A graded master for YouTube and social platforms, plus cut-downs if the release plan needs them.",
        sortOrder: 2,
      },
    ],
  },
  {
    id: "wedding-cinematography",
    slug: "wedding-cinematography",
    title: "Wedding Cinematography",
    summary:
      "Wedding cinematography in Dehradun that follows the day as it happens, then shapes it into a film the family can keep.",
    description:
      "A wedding film should feel like the day, not like a template. We cover rituals, portraits and the quieter in-between moments, then edit a film with pace, music and room to breathe. Madox Studioz offers wedding cinematography in Dehradun and across Uttarakhand for couples who want cinema cameras, careful sound and a finished piece that still feels personal years later. Stills from the same events sit alongside the film so the story can live as both motion and photograph.",
    processHtml:
      "<ol><li>Conversation about the ceremonies, locations and the film you want to keep.</li><li>Coverage plan for each ritual and portrait window.</li><li>Filming on the day with a dedicated cinema crew.</li><li>Edit, colour, sound and delivery of the wedding film.</li></ol>",
    imageUrl: "/seed-assets/service-wedding-cinematography.jpg",
    imagePathname: "",
    imageAlt:
      "A bride and groom walking together outdoors during a wedding celebration",
    metaTitle: "Wedding Cinematography in Dehradun | Madox Studioz",
    metaDescription:
      "Wedding cinematography in Dehradun by Madox Studioz. Cinema coverage of rituals, portraits and the wedding film, across Uttarakhand.",
    sortOrder: 3,
    faqs: [
      {
        id: "wd-1",
        question: "Do you cover multi-day weddings?",
        answer:
          "Yes. We plan coverage around each ceremony so the film can include the full celebration rather than a single event.",
        sortOrder: 0,
      },
      {
        id: "wd-2",
        question: "Will we receive photographs as well as the film?",
        answer:
          "The core service is cinematography. Stills from the wedding work can be included when that is agreed in the booking.",
        sortOrder: 1,
      },
      {
        id: "wd-3",
        question: "How soon is the wedding film delivered?",
        answer:
          "Delivery depends on the length of coverage and the cut you want. We confirm the timeline in writing before the wedding.",
        sortOrder: 2,
      },
    ],
  },
];

export const FALLBACK_FOUNDERS: FounderRecord[] = [
  {
    id: "shivam",
    slug: "shivam",
    name: "Shivam Bhatt",
    title: "Founder & CEO",
    imageUrl: "/seed-assets/shivam.webp",
    imagePathname: "",
    imageAlt: "Shivam Bhatt, Founder and CEO of Madox Studioz, operating a cinema camera on a dolly track",
    sortOrder: 0,
  },
  {
    id: "utkarsh",
    slug: "utkarsh",
    name: "Utkarsh Gairola",
    title: "Director of Operations & Digital Marketing",
    imageUrl: "/seed-assets/utkarsh.jpg",
    imagePathname: "",
    imageAlt:
      "Utkarsh Gairola, Director of Operations and Digital Marketing at Madox Studioz, seated outdoors with a notebook",
    sortOrder: 1,
  },
];

export const FALLBACK_BLOGS: BlogPostRecord[] = [
  {
    id: "draft-dehradun-map",
    slug: "dehradun-on-a-filmmakers-map",
    title: "Why Dehradun belongs on a filmmaker’s map",
    excerpt:
      "A working note on light, landscape and the practical reasons to produce films from Dehradun.",
    contentHtml:
      "<p>Dehradun sits between the Doon valley and the first rise of the hills. For a film crew that means morning haze, pine roads, riverbeds and a city that can still feel quiet on camera.</p><p>This draft is a studio note, not a published essay. It will go live from the admin panel when the text is ready.</p>",
    coverUrl: "/seed-assets/hero.jpg",
    coverPathname: "",
    coverAlt: "Mountain lake and ridges near a film location in Uttarakhand",
    metaTitle: "Why Dehradun belongs on a filmmaker’s map | Madox Studioz",
    metaDescription:
      "Draft notes from Madox Studioz on producing films from Dehradun and Uttarakhand.",
    status: "draft",
    publishedAt: null,
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
  },
  {
    id: "draft-wedding-film",
    slug: "what-a-wedding-film-should-hold",
    title: "What a wedding film should hold onto",
    excerpt:
      "A draft on rituals, portraits and the quieter frames that make a wedding film worth keeping.",
    contentHtml:
      "<p>A wedding film is not a highlight reel of poses. It is the order of the day, the faces between rituals, and the sound of a room before the music starts.</p><p>This draft stays unpublished until the studio finishes the full essay.</p>",
    coverUrl: "/seed-assets/gallery-wedding-04.jpg",
    coverPathname: "",
    coverAlt: "A bride and groom walking together outdoors",
    metaTitle: "What a wedding film should hold onto | Madox Studioz",
    metaDescription:
      "Draft notes from Madox Studioz on wedding cinematography in Dehradun.",
    status: "draft",
    publishedAt: null,
    createdAt: new Date("2026-01-02T00:00:00.000Z"),
    updatedAt: new Date("2026-01-02T00:00:00.000Z"),
  },
];

export function fallbackGallery(): GalleryItem[] {
  return FALLBACK_MEDIA.filter((item) => item.kind === "gallery").map(
    (item) => ({
      id: item.id,
      slot: item.slot,
      url: item.url,
      alt: item.alt,
      category: item.category,
      youtubeId: item.youtubeId,
      sortOrder: item.sortOrder,
    }),
  );
}

export function fallbackHero(): MediaRecord[] {
  return FALLBACK_MEDIA.filter((item) => item.kind === "hero");
}
