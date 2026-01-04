/**
 * Template Types
 */

export interface ParishContent {
  name: string;
  city: string;
  address: string;
  phone?: string;
  email?: string;
  massTimes: MassTime[];
  intentions: Intention[];
  announcements: Announcement[];
  gallery?: GalleryAlbum;
}

export interface MassTime {
  day: string;
  time: string;
  type?: string;
}

export interface Intention {
  day: string;
  hour: string;
  text: string;
  date: string;
}

export interface Announcement {
  title: string;
  content: string;
  date: string;
  published: boolean;
}

export interface GalleryAlbum {
  title: string;
  googlePhotosUrl: string;
}

export type TemplateVariant = 'classic' | 'modern' | 'minimalist';
