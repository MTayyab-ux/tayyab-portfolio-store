import 'server-only';

import { readdirSync } from 'node:fs';
import path from 'node:path';
import type { PsdProduct, PsdProductWithGallery } from '../types';

const previewsDirectory = path.join(process.cwd(), 'public', 'products', 'previews');
const numberedPreviewPattern = /^(\d+)\.(?:avif|jpe?g|png|webp)$/i;

const toPreviewUrl = (folder: string, filename: string) =>
  `/products/previews/${folder}/${filename}`;

export const resolveProductGallery = (product: PsdProduct): string[] => {
  const { folder, coverFilename } = product.gallery;
  const galleryDirectory = path.join(previewsDirectory, folder);
  const filenames = readdirSync(galleryDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);

  if (!filenames.includes(coverFilename)) {
    throw new Error(`Gallery cover "${coverFilename}" was not found for product "${product.slug}".`);
  }

  const numberedImages = filenames
    .map((filename) => ({ filename, match: filename.match(numberedPreviewPattern) }))
    .filter(
      (entry): entry is { filename: string; match: RegExpMatchArray } =>
        entry.match !== null && Number(entry.match[1]) >= 2,
    )
    .sort((a, b) => {
      const numberDifference = Number(a.match[1]) - Number(b.match[1]);
      return numberDifference || a.filename.localeCompare(b.filename);
    })
    .map((entry) => entry.filename);

  return [coverFilename, ...numberedImages].map((filename) => toPreviewUrl(folder, filename));
};

export const resolveProductWithGallery = (product: PsdProduct): PsdProductWithGallery => ({
  ...product,
  galleryImages: resolveProductGallery(product),
});
