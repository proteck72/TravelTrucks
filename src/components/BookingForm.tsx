"use client";

import { useState, type FormEvent } from "react";
import { createBooking } from "@/lib/api";

export default function BookingForm({
  camperId,
  camperName,
}: {
  camperId: string;
  camperName: string;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setMessage("");
    setError("");

    const formData = new FormData(event.currentTarget);
    try {
      const result = await createBooking(camperId, {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
      });
      setMessage(result.message || `Your booking request for ${camperName} was sent.`);
      form.reset();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your request could not be sent. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="booking-panel" aria-labelledby="booking-title">
      <div className="booking-heading">
        <h2 id="booking-title">Book your camper now</h2>
        <p>Stay connected! We are always ready to help you.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          <span className="sr-only">Name</span>
          <input
            autoComplete="name"
            maxLength={100}
            name="name"
            placeholder="Name*"
            required
          />
        </label>
        <label>
          <span className="sr-only">Email</span>
          <input
            autoComplete="email"
            name="email"
            placeholder="Email*"
            required
            type="email"
          />
        </label>
        {message && <p className="notice notice-success" role="status">{message}</p>}
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <button className="button button-primary booking-submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? (
            <>
              <span className="spinner spinner-small" /> Sending…
            </>
          ) : (
            "Send"
          )}
        </button>
      </form>
    </section>
  );
}
