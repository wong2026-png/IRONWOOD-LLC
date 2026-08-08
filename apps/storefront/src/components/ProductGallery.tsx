"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Product image gallery: a large main image with a row of clickable thumbnails.
 * Renders a plain single image when only the hero is available.
 */
export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const main = images[active] ?? images[0];
  if (!main) return null;

  return (
    <div className="galwrap">
      <div className="gallery">
        <Image
          src={main}
          alt={alt}
          fill
          priority
          sizes="(max-width: 820px) 100vw, 620px"
          unoptimized={main.endsWith(".svg")}
        />
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === active ? "thumb active" : "thumb"}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-current={i === active}
            >
              <Image src={src} alt="" fill sizes="96px" unoptimized={src.endsWith(".svg")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
