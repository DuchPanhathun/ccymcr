'use client';

import Image from 'next/image';

type PastEventCollageProps = {
  urls: string[];
  altPrefix: string;
  sizes?: string;
};

/**
 * Several photos in one framed grid (collage), not a single composite file.
 */
export default function PastEventCollage({ urls, altPrefix, sizes = '(max-width: 896px) 100vw, 896px' }: PastEventCollageProps) {
  const clean = urls.map((u) => u.trim()).filter(Boolean);
  if (clean.length === 0) return null;

  return (
    <div
      className="rounded-xl border-[3px] border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-2 shadow-inner"
      role="group"
      aria-label={`${altPrefix} photo collage`}
    >
      <div className={`grid gap-2 ${clean.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {clean.map((src, i) => {
          const lastSpansTwo =
            clean.length > 1 && clean.length % 2 === 1 && i === clean.length - 1;
          return (
            <div
              key={`${src}-${i}`}
              className={`relative min-h-[100px] overflow-hidden rounded-lg bg-gray-200 ${
                lastSpansTwo ? 'col-span-2 aspect-[2/1] sm:aspect-[21/9]' : 'aspect-square sm:aspect-[4/3]'
              }`}
            >
              <Image
                src={src}
                alt={`${altPrefix} — photo ${i + 1} of ${clean.length}`}
                fill
                className="object-cover"
                sizes={lastSpansTwo ? `(max-width: 896px) 100vw, 896px` : `(max-width: 896px) 50vw, 400px`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
