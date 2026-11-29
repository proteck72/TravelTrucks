import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiMapPin, FiStar } from "react-icons/fi";
import BookingForm from "@/components/BookingForm";
import CamperFeatureBadge from "@/components/CamperFeatureBadge";
import CamperGallery from "@/components/CamperGallery";
import { getCamper, getCamperReviews } from "@/lib/api";
import type { CamperDetails, CamperReview } from "@/lib/types";

function titleCase(value: string) {
  return value.replaceAll("_", " ");
}

function compactDescription(description: string) {
  const words = description.trim().split(/\s+/);
  if (words.length <= 20) return description;
  return `${words.slice(0, 20).join(" ")}…`;
}

async function loadDetails(id: string): Promise<{
  camper: CamperDetails;
  reviews: CamperReview[];
}> {
  try {
    const [camper, reviews] = await Promise.all([
      getCamper(id),
      getCamperReviews(id),
    ]);
    return { camper, reviews };
  } catch (error) {
    if (error instanceof Error && error.message.includes("(404)")) notFound();
    throw error;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ camperId: string }>;
}): Promise<Metadata> {
  const { camperId } = await params;
  try {
    const camper = await getCamper(camperId);
    return {
      title: `${camper.name} | TravelTrucks`,
      description: compactDescription(camper.description),
    };
  } catch (error) {
    if (error instanceof Error && error.message.includes("(404)")) {
      return {
        title: "Camper not found | TravelTrucks",
        description: "This camper could not be found.",
      };
    }
    throw error;
  }
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="rating-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          aria-hidden="true"
          className={index < Math.round(rating) ? "star-filled" : ""}
          key={index}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: CamperReview }) {
  const initial = review.reviewer_name.trim().charAt(0).toUpperCase();
  return (
    <article className="review-card">
      <div className="review-avatar" aria-hidden="true">{initial}</div>
      <div className="review-body">
        <div className="review-heading">
          <div>
            <h3>{review.reviewer_name}</h3>
            <RatingStars rating={review.reviewer_rating} />
          </div>
          <span className="review-date">
            {new Intl.DateTimeFormat("en", {
              month: "short",
              year: "numeric",
            }).format(new Date(review.createdAt))}
          </span>
        </div>
        <p>{review.comment}</p>
      </div>
    </article>
  );
}

function CamperSpecifications({ camper }: { camper: CamperDetails }) {
  const features = [
    camper.transmission,
    ...camper.amenities,
    camper.engine,
    camper.form,
  ];
  const specs = [
    ["Form", titleCase(camper.form)],
    ["Length", camper.length],
    ["Width", camper.width],
    ["Height", camper.height],
    ["Tank", camper.tank],
    ["Consumption", camper.consumption],
  ];

  return (
    <section className="specs-section">
      <h2>Vehicle details</h2>
      <div className="detail-feature-list">
        {features.map((feature) => (
          <CamperFeatureBadge
            feature={feature}
            key={feature}
            variant="detail"
          />
        ))}
      </div>
      <dl className="specs-list">
        {specs.map(([label, value]) => (
          <div className="spec-row" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default async function CamperDetailsPage({
  params,
}: {
  params: Promise<{ camperId: string }>;
}) {
  const { camperId } = await params;
  const { camper, reviews } = await loadDetails(camperId);

  return (
    <main className="details-page">
      <div className="details-layout">
        <CamperGallery
          coverImage={camper.coverImage}
          gallery={camper.gallery}
          name={camper.name}
        />
        <section className="details-info" aria-label={`${camper.name} details`}>
          <header className="details-heading">
            <h1>{camper.name}</h1>
            <div className="details-meta">
              <span className="detail-rating">
                <FiStar aria-hidden="true" />
                {camper.rating} ({camper.totalReviews} Reviews)
              </span>
              <span>
                <FiMapPin aria-hidden="true" />
                {camper.location}
              </span>
            </div>
            <p className="details-price">${camper.price.toLocaleString("en-US")}</p>
            <p className="details-description">
              {camper.description}
            </p>
          </header>
          <CamperSpecifications camper={camper} />
        </section>
      </div>

      <div className="details-lower">
        <section className="reviews-section">
          <h2>Reviews</h2>
          {reviews.length > 0 ? (
            <div className="review-list">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <p className="muted-copy">No reviews yet.</p>
          )}
        </section>
        <BookingForm camperId={camper.id} camperName={camper.name} />
      </div>
    </main>
  );
}
