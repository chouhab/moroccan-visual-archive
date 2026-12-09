export const ARCHIVE_CATEGORIES = [
  "Architecture",
  "Zellige",
  "Caftan",
  "Craftsmanship",
  "Photography",
] as const;

export type ArchiveCategory = (typeof ARCHIVE_CATEGORIES)[number];

export interface ArchiveItem {
  id: string;
  title: string;
  category: ArchiveCategory;
  region: string;
  period?: string;
  description: string;
  imageUrl?: string;
  imageAlt: string;
  sourceUrl: string;
  creator?: string;
  rights: string;
}
