import type { StaticImageData } from 'next/image';

export function imgSrc(src: string | StaticImageData): string {
  return typeof src === 'string' ? src : src.src;
}
