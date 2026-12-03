import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BsMap, BsStarFill } from "react-icons/bs";
import BookingForm from "@/components/BookingForm";
import CamperFeatureBadge from "@/components/CamperFeatureBadge";
import CamperGallery from "@/components/CamperGallery";
import { getCamper, getCamperReviews } from "@/lib/api";
import {
  formatLocation,
  formatMeasure,
  formatPrice,
  getFeatureLabel,
} from "@/lib/format";
import type { CamperDetails, CamperReview } from "@/lib/types";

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
    <span
      aria-label={`${rating} out of 5 stars`}
      className="rating-stars"
      role="img"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <BsStarFill
          aria-hidden="true"
          className={index < Math.round(rating) ? "star-filled" : undefined}
          key={index}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: CamperReview }) {
  const initial = review.reviewer_name.trim().charAt(0).toUpperCase();
  return (
    <li className="review-card">
      <div className="review-heading">
        <span className="review-avatar" aria-hidden="true">
          {initial}
        </span>
        <div>
          <h3>{review.reviewer_name}</h3>
          <RatingStars rating={review.reviewer_rating} />
        </div>
      </div>
      <p className="review-text">{review.comment}</p>
    </li>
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
    ["Form", getFeatureLabel(camper.form)],
    ["Length", formatMeasure(camper.length)],
    ["Width", formatMeasure(camper.width)],
    ["Height", formatMeasure(camper.height)],
    ["Tank", formatMeasure(camper.tank)],
    ["Consumption", formatMeasure(camper.consumption)],
  ];

  return (
    <section className="details-card specs-section">
      <h2>Vehicle details</h2>
      <ul className="feature-list detail-feature-list">
        {features.map((feature) => (
          <li key={feature}>
            <CamperFeatureBadge feature={feature} />
          </li>
        ))}
      </ul>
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
        <div className="details-info">
          <section className="details-card details-heading">
            <h1>{camper.name}</h1>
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
            <p className="details-price">{formatPrice(camper.price)}</p>
            <p className="details-description">{camper.description}</p>
          </section>
          <CamperSpecifications camper={camper} />
        </div>
      </div>

      <div className="details-lower">
        <section className="reviews-section" aria-labelledby="reviews-title">
          <h2 id="reviews-title">Reviews</h2>
          {reviews.length > 0 ? (
            <ul className="review-list">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </ul>
          ) : (
            <p className="muted-copy">No reviews yet.</p>
          )}
        </section>
        <BookingForm camperId={camper.id} camperName={camper.name} />
      </div>
    </main>
  );
}
