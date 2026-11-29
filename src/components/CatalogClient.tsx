"use client";

import Image from "next/image";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";
import { getAvailableFilters, getCampers } from "@/lib/api";
import type { CamperFilters } from "@/lib/types";
import CamperCard from "@/components/CamperCard";

const emptyFilters: CamperFilters = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};

const formLabels: Record<string, string> = {
  alcove: "Alcove",
  panel_van: "Panel van",
  integrated: "Integrated",
  semi_integrated: "Semi-integrated",
};

const engineLabels: Record<string, string> = {
  diesel: "Diesel",
  petrol: "Petrol",
  hybrid: "Hybrid",
  electric: "Electric",
};

function EmptyCampersIllustration() {
  return (
    <Image
      aria-hidden="true"
      alt=""
      className="empty-illustration"
      height={463}
      loading="eager"
      sizes="(max-width: 760px) 85vw, 488px"
      src="/no-campers.png"
      unoptimized
      width={488}
    />
  );
}

function readable(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function CatalogClient() {
  const [draft, setDraft] = useState<CamperFilters>(emptyFilters);
  const [filters, setFilters] = useState<CamperFilters>(emptyFilters);
  const filtersQuery = useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: ({ pageParam }) => getCampers(pageParam, filters),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
  const availableQuery = useQuery({
    queryKey: ["camper-filters"],
    queryFn: getAvailableFilters,
  });

  const campers = filtersQuery.data?.pages.flatMap((page) => page.campers) ?? [];
  const available = availableQuery.data;

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters({ ...draft, location: draft.location.trim() });
  }

  function clearFilters() {
    setDraft(emptyFilters);
    setFilters(emptyFilters);
  }

  return (
    <main className="catalog-page">
      <div className="catalog-layout">
        <aside className="filters-panel">
          <form onSubmit={applyFilters}>
            <label className="field-label" htmlFor="location">Location</label>
            <div className="location-input">
              <FiMapPin aria-hidden="true" />
              <input
                autoComplete="address-level2"
                id="location"
                name="location"
                onChange={(event) =>
                  setDraft({ ...draft, location: event.target.value })
                }
                placeholder="City"
                value={draft.location}
              />
            </div>
            {availableQuery.isError && (
              <p className="filter-error" role="alert">
                Filter options could not be loaded. {availableQuery.error.message}
              </p>
            )}

            <fieldset className="filter-fieldset">
              <legend>Camper form</legend>
              <div className="filter-options">
                {(available?.forms ?? [
                  "alcove",
                  "panel_van",
                  "integrated",
                  "semi_integrated",
                ]).map((form) => (
                  <label className="filter-option" key={form}>
                    <input
                      checked={draft.form === form}
                      name="form"
                      onChange={() =>
                        setDraft({
                          ...draft,
                          form: draft.form === form ? "" : form,
                        })
                      }
                      type="radio"
                    />
                    <span className="custom-check" aria-hidden="true" />
                    {formLabels[form] ?? readable(form)}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="filter-fieldset">
              <legend>Engine</legend>
              <div className="filter-options compact-options">
                {(available?.engines ?? ["diesel", "petrol", "hybrid", "electric"]).map((engine) => (
                  <label className="filter-option" key={engine}>
                    <input
                      checked={draft.engine === engine}
                      name="engine"
                      onChange={() =>
                        setDraft({
                          ...draft,
                          engine: draft.engine === engine ? "" : engine,
                        })
                      }
                      type="radio"
                    />
                    <span className="custom-check" aria-hidden="true" />
                    {engineLabels[engine] ?? readable(engine)}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="filter-fieldset">
              <legend>Transmission</legend>
              <div className="filter-options compact-options">
                {(available?.transmissions ?? ["automatic", "manual"]).map((transmission) => (
                  <label className="filter-option" key={transmission}>
                    <input
                      checked={draft.transmission === transmission}
                      name="transmission"
                      onChange={() =>
                        setDraft({
                          ...draft,
                          transmission:
                            draft.transmission === transmission
                              ? ""
                              : transmission,
                        })
                      }
                      type="radio"
                    />
                    <span className="custom-check" aria-hidden="true" />
                    {readable(transmission)}
                  </label>
                ))}
              </div>
            </fieldset>

            <button className="button button-primary filter-submit" type="submit">
              <FiSearch aria-hidden="true" /> Search
            </button>
            <button
              className="clear-filters"
              onClick={clearFilters}
              type="button"
            >
              <span aria-hidden="true">×</span> Clear filters
            </button>
          </form>
        </aside>

        <section className="results-section" aria-label="Available campers">
          {filtersQuery.isError && (
            <div className="notice notice-error" role="alert">
              Could not load campers. {filtersQuery.error.message}
              <button
                className="text-button"
                onClick={() => void filtersQuery.refetch()}
                type="button"
              >
                Try again
              </button>
            </div>
          )}
          {!filtersQuery.isPending && !filtersQuery.isError && campers.length === 0 && (
            <div className="empty-state">
              <EmptyCampersIllustration />
              <h3>No campers found</h3>
              <p>
                We couldn’t find any campers that match your filters.
                <br />
                Try adjusting your search or clearing some filters.
              </p>
              <div className="empty-actions">
                <button className="button button-secondary" onClick={clearFilters} type="button">
                  <span aria-hidden="true">×</span> Clear filters
                </button>
                <button className="button button-primary" onClick={clearFilters} type="button">
                  View all campers
                </button>
              </div>
            </div>
          )}
          {campers.length > 0 && (
            <>
              <div className="camper-list">
                {campers.map((camper, index) => (
                  <CamperCard
                    camper={camper}
                    key={camper.id}
                    eagerLoadImage={index === 0}
                  />
                ))}
              </div>
              {filtersQuery.hasNextPage && (
                <button
                  className="button button-secondary load-more"
                  disabled={filtersQuery.isFetchingNextPage}
                  onClick={() => void filtersQuery.fetchNextPage()}
                  type="button"
                >
                  {filtersQuery.isFetchingNextPage ? (
                    <>
                      <span className="spinner spinner-small" /> Loading…
                    </>
                  ) : (
                    "Load more"
                  )}
                </button>
              )}
              {filtersQuery.isFetchNextPageError && (
                <p className="notice notice-error" role="alert">
                  Could not load more campers.{" "}
                  <button
                    className="text-button"
                    onClick={() => void filtersQuery.fetchNextPage()}
                    type="button"
                  >
                    Try again
                  </button>
                </p>
              )}
            </>
          )}
        </section>
      </div>
      {filtersQuery.isPending && (
        <div className="loading-backdrop" role="status">
          <div className="loading-dialog">
            <span className="spinner" />
            <strong>Loading trucks...</strong>
            <span>Please wait while we fetch the best<br />travel trucks for you</span>
          </div>
        </div>
      )}
    </main>
  );
}
