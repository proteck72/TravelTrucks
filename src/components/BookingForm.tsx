"use client";

import { useState, type FormEvent } from "react";
import { MdErrorOutline } from "react-icons/md";
import { createBooking } from "@/lib/api";

type FieldName = "name" | "email";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const emptyValues: Values = { name: "", email: "" };
const NAME_PATTERN = /^\p{L}[\p{L}\s'’.-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (name.length < 2 || !NAME_PATTERN.test(name)) {
    errors.name = "Please enter your name.";
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter your email.";
  }
  return errors;
}

function BookingField({
  name,
  label,
  type = "text",
  autoComplete,
  value,
  error,
  onChange,
  onBlur,
}: {
  name: FieldName;
  label: string;
  type?: string;
  autoComplete: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const errorId = `booking-${name}-error`;

  return (
    <div className={`booking-field${error ? " has-error" : ""}`}>
      <label className="booking-label" htmlFor={`booking-${name}`}>
        {label}
      </label>
      <div className="booking-control">
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          id={`booking-${name}`}
          maxLength={100}
          name={name}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
          placeholder={label}
          type={type}
          value={value}
        />
        {error && <MdErrorOutline aria-hidden="true" className="booking-error-icon" />}
      </div>
      {error && (
        <p className="booking-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function BookingForm({
  camperId,
  camperName,
}: {
  camperId: string;
  camperName: string;
}) {
  const [values, setValues] = useState<Values>(emptyValues);
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const errors = validate(values);
  const visibleError = (field: FieldName) =>
    touched[field] ? errors[field] : undefined;

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true });
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    setMessage("");
    setError("");

    try {
      const result = await createBooking(camperId, {
        name: values.name.trim(),
        email: values.email.trim(),
      });
      setMessage(result.message || `Your booking request for ${camperName} was sent.`);
      setValues(emptyValues);
      setTouched({ name: false, email: false });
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
      <h2 id="booking-title">Book your campervan now</h2>
      <p className="booking-subtitle">
        Stay connected! We are always ready to help you.
      </p>
      <form className="booking-form" noValidate onSubmit={handleSubmit}>
        <BookingField
          autoComplete="name"
          error={visibleError("name")}
          label="Name*"
          name="name"
          onBlur={() => setTouched((current) => ({ ...current, name: true }))}
          onChange={(value) => updateField("name", value)}
          value={values.name}
        />
        <BookingField
          autoComplete="email"
          error={visibleError("email")}
          label="Email*"
          name="email"
          onBlur={() => setTouched((current) => ({ ...current, email: true }))}
          onChange={(value) => updateField("email", value)}
          type="email"
          value={values.email}
        />
        {message && (
          <p className="notice notice-success" role="status">
            {message}
          </p>
        )}
        {error && (
          <p className="notice notice-error" role="alert">
            {error}
          </p>
        )}
        <button
          className="button button-primary booking-submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <>
              <span aria-hidden="true" className="spinner spinner-small" /> Sending…
            </>
          ) : (
            "Send"
          )}
        </button>
      </form>
    </section>
  );
}
