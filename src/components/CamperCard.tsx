import Image from "next/image";
import Link from "next/link";
import { BsCarFrontFill, BsDiagram3, BsFuelPump, BsMap, BsStarFill } from "react-icons/bs";
import CamperFeatureBadge from "@/components/CamperFeatureBadge";
import { formatLocation, formatPrice } from "@/lib/format";
import type { Camper } from "@/lib/types";

export default function CamperCard({
  camper,
  eagerLoadImage = false,
}: {
  camper: Camper;
  eagerLoadImage?: boolean;
}) {
  const badges = [
    { feature: camper.engine, icon: BsFuelPump },
    { feature: camper.transmission, icon: BsDiagram3 },
    { feature: camper.form, icon: BsCarFrontFill },
  ];

  return (
    <div className="camper-card">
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
          sizes="(max-width: 760px) 100vw, 219px"
          unoptimized
        />
      </Link>
      <div className="card-content">
        <div className="card-heading">
          <h2>{camper.name}</h2>
          <p className="price">{formatPrice(camper.price)}</p>
        </div>
        <div className="camper-meta">
          <span>
            <BsStarFill aria-hidden="true" className="rating-icon" />
            {camper.rating}({camper.totalReviews} Reviews)
          </span>
          <span>
            <BsMap aria-hidden="true" />
            {formatLocation(camper.location)}
          </span>
        </div>
        <p className="card-description">{camper.description}</p>
        <ul className="feature-list" aria-label="Camper features">
          {badges.map(({ feature, icon }) => (
            <li key={feature}>
              <CamperFeatureBadge feature={feature} icon={icon} />
            </li>
          ))}
        </ul>
        <Link
          className="button button-primary card-button"
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noreferrer"
        >
          Show more
        </Link>
      </div>
    </div>
  );
}
