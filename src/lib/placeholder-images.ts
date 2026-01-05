import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

export const placeholderImageMap = placeholderImages.reduce(
  (acc, current) => {
    acc[current.id] = current;
    return acc;
  },
  {} as Record<string, ImagePlaceholder>
);
