export type SettingsRecord = {
  id: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  instagramUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  whatsappPrefill: string;
  defaultShareImageUrl: string;
  defaultShareImageAlt: string;
  defaultShareImagePathname: string;
  studioIntro: string;
  heroHeadline: string;
  heroSubhead: string;
  updatedAt: Date | string;
};

export type MediaRecord = {
  id: string;
  slot: string;
  kind: string;
  url: string;
  pathname: string;
  alt: string;
  category: string;
  youtubeId: string;
  sortOrder: number;
  createdAt: Date | string;
};

export type FaqRecord = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
};

export type ServiceRecord = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  processHtml: string;
  imageUrl: string;
  imagePathname: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  sortOrder: number;
  faqs: FaqRecord[];
};

export type FounderRecord = {
  id: string;
  slug: string;
  name: string;
  title: string;
  imageUrl: string;
  imagePathname: string;
  imageAlt: string;
  sortOrder: number;
};

export type BlogPostRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  coverUrl: string;
  coverPathname: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  status: string;
  publishedAt: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
};

export type GalleryItem = {
  id: string;
  slot: string;
  url: string;
  alt: string;
  category: string;
  youtubeId: string;
  sortOrder: number;
};

export type EnquiryRecord = {
  id: string;
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
  handled: boolean;
  createdAt: Date | string;
};
