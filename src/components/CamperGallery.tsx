"use client";

import Image from "next/image";
import { useState } from "react";
import type { CamperImage } from "@/lib/types";

export default function CamperGallery({
  name,
  gallery,
  coverImage,
}: {
  name: string;
  gallery: CamperImage[];
  coverImage: string;
}) {
  const images = [...gallery].sort((a, b) => a.order - b.order);
  const [selected, setSelected] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const activeImage = images[selected]?.original ?? coverImage;

  return (
    <>
      <div className="gallery-column">
        <button
          aria-label={`Open ${name} photo gallery`}
          className="gallery-main"
          onClick={() => images.length > 1 && setIsOpen(true)}
          type="button"
        >
          <Image
            alt={name}
            className="gallery-main-image"
            fill
            loading="eager"
            sizes="(max-width: 900px) 100vw, 640px"
            src={activeImage}
            unoptimized
          />
          {images.length > 1 && (
            <span aria-hidden="true" className="gallery-open-hint">
              View photos
            </span>
          )}
        </button>

        {images.length > 1 && (
          <ul className="gallery-thumbnails" aria-label={`${name} photos`}>
            {images.map((image, index) => (
              <li key={image.id}>
                <button
                  aria-label={`Show photo ${index + 1} of ${images.length}`}
                  aria-pressed={selected === index}
                  className="gallery-thumbnail"
                  onClick={() => setSelected(index)}
                  type="button"
                >
                  <Image
                    alt=""
                    fill
                    loading={selected === index ? "eager" : "lazy"}
                    sizes="(max-width: 900px) 25vw, 136px"
                    src={image.thumb}
                    unoptimized
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {isOpen && (
        <div
          aria-label={`${name} photo gallery`}
          aria-modal="true"
          className="gallery-lightbox"
          role="dialog"
        >
          <button
            aria-label="Close photo gallery"
            className="lightbox-close"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            ×
          </button>
          <div className="lightbox-image">
            <Image
              alt={`${name} photo ${selected + 1}`}
              fill
              sizes="100vw"
              src={activeImage}
              unoptimized
            />
          </div>
          {images.length > 1 && (
            <div className="lightbox-controls">
              <button
                aria-label="Previous photo"
                onClick={() =>
                  setSelected((selected - 1 + images.length) % images.length)
                }
                type="button"
              >
                Previous
              </button>
              <span>{selected + 1} / {images.length}</span>
              <button
                aria-label="Next photo"
                onClick={() => setSelected((selected + 1) % images.length)}
                type="button"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
