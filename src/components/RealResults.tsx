import { useState } from 'react';
import type {
  GalleryAspect,
  GalleryCategory,
  GalleryCategoryId,
  GalleryCategoryOption,
} from '../data/landing';
import {
  filterButtonActive,
  filterButtonBase,
  filterButtonInactive,
} from '../lib/styles';

export interface GalleryCard {
  id: string;
  category: GalleryCategoryId;
  categoryLabel: string;
  title: string;
  alt: string;
  aspect: GalleryAspect;
  imageSrc: string;
}

interface RealResultsProps {
  filterLabel: string;
  categories: GalleryCategoryOption[];
  items: GalleryCard[];
}

const aspectClasses: Record<GalleryAspect, string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

export default function RealResults({ filterLabel, categories, items }: RealResultsProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const visibleItems =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      <div role="group" aria-label={filterLabel} className="mb-10 flex flex-wrap items-center gap-3">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`${filterButtonBase} ${isActive ? filterButtonActive : filterButtonInactive}`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visibleItems.length} {visibleItems.length === 1 ? 'look' : 'looks'} shown
      </p>

      <div className="columns-1 gap-gutter-lg space-y-gutter-lg md:columns-2 lg:columns-3">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="break-inside-avoid flex flex-col gap-3 rounded-lg border border-borde-suave bg-blanco p-3"
          >
            <div className="overflow-hidden rounded-md bg-rosa-100">
              <img
                src={item.imageSrc}
                alt={item.alt}
                className={`block w-full object-cover ${aspectClasses[item.aspect]}`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <footer className="flex flex-col gap-1 px-2 pb-1">
              <h3 className="font-sans text-label-lg text-tinta-900">{item.title}</h3>
              <span className="font-sans text-label-md text-tinta-700">{item.categoryLabel}</span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
