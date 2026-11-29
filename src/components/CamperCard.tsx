import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiStar } from "react-icons/fi";
import CamperFeatureBadge from "@/components/CamperFeatureBadge";
import type { Camper } from "@/lib/types";

export default function CamperCard({
  camper,
  eagerLoadImage = false,
}: {
  camper: Camper;
  eagerLoadImage?: boolean;
}) {
  return (
    <article className="camper-card">
      <Link
        aria-label={`View ${camper.name} details in a new tab`}
        className="card-image-link"
        href={`/catalog/${camper.id}`}
        target="_blank"
        rel="noreferrer"
      >
        <Image
          alt={camper.name}
          className="card-image"
          src={camper.coverImage}
          fill
          loading={eagerLoadImage ? "eager" : "lazy"}
          sizes="(max-width: 760px) 100vw, 220px"
          unoptimized
        />
      </Link>
      <div className="card-content">
        <div className="card-heading">
          <h2>{camper.name}</h2>
          <p className="price">
            ${camper.price.toLocaleString("en-US")}
          </p>
        </div>
        <div className="card-meta">
          <span>
            <FiStar aria-hidden="true" /> {camper.rating} ({camper.totalReviews} Reviews)
          </span>
          <span><FiMapPin aria-hidden="true" /> {camper.location}</span>
        </div>
        <p className="card-description">{camper.description}</p>
        <div className="amenity-list" aria-label="Camper features">
          {[camper.engine, camper.transmission, camper.form]
            .map((amenity) => (
              <CamperFeatureBadge
                feature={amenity}
                key={amenity}
                variant="card"
              />
            ))}
        </div>
        <Link
          className="button button-primary card-button"
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noreferrer"
        >
          Show more
        </Link>
      </div>
    </article>
  );
}
