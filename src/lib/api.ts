import type {
  AvailableFilters,
  CamperDetails,
  CamperFilters,
  CamperPage,
  CamperReview,
} from "@/lib/types";

const API_URL = "https://campers-api.goit.study";
const PAGE_SIZE = 4;

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }

  return response.json() as Promise<T>;
}

export async function getCampers(
  page: number,
  filters: CamperFilters,
): Promise<CamperPage> {
  const params = new URLSearchParams({
    page: String(page),
    perPage: String(PAGE_SIZE),
  });

  if (filters.location.trim()) params.set("location", filters.location.trim());
  if (filters.form) params.set("form", filters.form);
  if (filters.engine) params.set("engine", filters.engine);
  if (filters.transmission) params.set("transmission", filters.transmission);

  return getJson<CamperPage>(`${API_URL}/campers?${params.toString()}`);
}

export function getAvailableFilters(): Promise<AvailableFilters> {
  return getJson<AvailableFilters>(`${API_URL}/campers/filters`);
}

export function getCamper(id: string): Promise<CamperDetails> {
  return getJson<CamperDetails>(`${API_URL}/campers/${encodeURIComponent(id)}`);
}

export function getCamperReviews(id: string): Promise<CamperReview[]> {
  return getJson<CamperReview[]>(
    `${API_URL}/campers/${encodeURIComponent(id)}/reviews`,
  );
}

export async function createBooking(
  camperId: string,
  booking: { name: string; email: string },
): Promise<{ message: string }> {
  const response = await fetch(
    `${API_URL}/campers/${encodeURIComponent(camperId)}/booking-requests`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    },
  );

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string | string[] }
      | null;
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message;
    throw new Error(message || `Booking request failed (${response.status})`);
  }

  return response.json() as Promise<{ message: string }>;
}
