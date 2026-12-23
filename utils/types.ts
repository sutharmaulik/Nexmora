export type Status = "active" | "inactive" | "draft";

export interface BaseDocument {
  id?: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageUrls?: string[];
  status: Status;
  createdAt?: Date | { seconds: number };
  updatedAt?: Date | { seconds: number };
}

export interface Service extends BaseDocument {
  slug?: string;
  processDetails?: string;
  benefits?: string[];
  order?: number;
}

export interface Product extends BaseDocument {
  category: string;
  specifications?: Record<string, string>;
  slug?: string;
  featured?: boolean;
  order?: number;
}

export interface Machine extends BaseDocument {
  capacity?: string;
  workingSize?: string;
  materials?: string;
  specifications?: string;
  order?: number;
}

export interface Project extends BaseDocument {
  category?: string;
  material?: string;
  dimensions?: string;
  applications?: string;
  clientName?: string;
  completionDate?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  featured?: boolean;
}

export interface Department extends BaseDocument {
  staffInfo?: string;
  order?: number;
}

export interface GalleryItem extends BaseDocument {
  category: string;
}

export interface Testimonial extends BaseDocument {
  author: string;
  role?: string;
  rating?: number;
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  type?: "contact" | "product" | "service" | "project";
  relatedId?: string;
  relatedTitle?: string;
  status: "new" | "read" | "replied" | "closed";
  createdAt?: Date | { seconds: number };
}

export interface TeamMember {
  id?: string;
  title: string;
  role?: string;
  phone?: string;
  order?: number;
  imageUrl?: string;
  status: Status;
}

export interface SiteSettings {
  companyName: string;
  tagline?: string;
  logoUrl?: string;
  heroImageUrl?: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  businessHours?: string;
  mapEmbedUrl?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
  };
  seo?: {
    title?: string;
    description?: string;
    keywords?: string;
  };
  about?: {
    overview?: string;
    mission?: string;
    vision?: string;
    infrastructure?: string;
    factoryInfo?: string;
    capabilities?: string;
    manufacturingProcess?: string;
    whyChooseUs?: string[];
  };
}

export const PRODUCT_CATEGORIES = [
  "SS Chairs",
  "MS Chairs",
  "Dining Tables",
  "Office Tables",
  "Custom Furniture",
  "Industrial Products",
  "Laser Cutting",
  "Laser Welding",
  "Powder Coating",
  "Pipe Bending",
] as const;

export const GALLERY_CATEGORIES = [
  "Fabrication Work",
  "Powder Coating",
  "CNC Cutting",
  "CNC Bending",
  "Manufacturing",
  "Factory Images",
] as const;

export const DEFAULT_SERVICES = [
  "SS & MS Fabrication Work",
  "Powder Coating Services",
  "CNC Cutting",
  "CNC Bending",
  "Design & Product Development",
  "SS Chair Manufacturing",
  "MS Chair Manufacturing",
  "SS Table Manufacturing",
  "Dining Table Manufacturing",
  "Custom Industrial Fabrication",
  "Metal Structure & Furniture Solutions",
];
