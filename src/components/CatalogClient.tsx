"use client";

import Image from "next/image";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { BsMap } from "react-icons/bs";
import { IoCloseOutline } from "react-icons/io5";
import { getAvailableFilters, getCampers } from "@/lib/api";
import { getFeatureLabel } from "@/lib/format";
import type { CamperFilters } from "@/lib/types";
import CamperCard from "@/components/CamperCard";

const emptyFilters: CamperFilters = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};

const fallbackOptions = {
  form: ["alcove", "panel_van", "integrated", "semi_integrated"],
  engine: ["diesel", "petrol", "hybrid", "electric"],
  transmission: ["automatic", "manual"],
};

type OptionKey = keyof typeof fallbackOptions;

function FilterGroup({
  legend,
  name,
  options,
  value,
  onSelect,
}: {
  legend: string;
  name: OptionKey;
  options: string[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <fieldset className="filter-fieldset">
      <legend>{legend}</legend>
      <ul className="filter-options">
        {options.map((option) => (
          <li key={option}>
            <label className="filter-option">
              <input
                checked={value === option}
                name={name}
                onChange={() => onSelect(option)}
                onClick={() => value === option && onSelect("")}
                type="radio"
                value={option}
              />
              <span className="custom-radio" aria-hidden="true" />
              {getFeatureLabel(option)}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export default function CatalogClient() {
  const [draft, setDraft] = useState<CamperFilters>(emptyFilters);
  const [filters, setFilters] = useState<CamperFilters>(emptyFilters);
  const campersQuery = useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: ({ pageParam }) => getCampers(pageParam, filters),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });
  const availableQuery = useQuery({
    queryKey: ["camper-filters"],
    queryFn: getAvailableFilters,
  });

  const campers =
    campersQuery.data?.pages.flatMap((page) => page.campers) ?? [];
  const available = availableQuery.data;
  const isLoadingResults =
    campersQuery.isPending ||
    (campersQuery.isPlaceholderData && campersQuery.isFetching);

  function setOption(key: OptionKey, value: string) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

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
      <h1 className="sr-only">Camper catalog</h1>
      <div className="catalog-layout">
        <aside className="filters-panel">
          <form onSubmit={applyFilters}>
            <label className="field-label" htmlFor="location">
              Location
            </label>
            <div className="location-input">
              <BsMap aria-hidden="true" />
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
                Filter options could not be loaded.{" "}
                {availableQuery.error.message}
              </p>
            )}

            <h2 className="filter-heading">Filters</h2>

            <FilterGroup
              legend="Camper form"
              name="form"
              onSelect={(value) => setOption("form", value)}
              options={available?.forms ?? fallbackOptions.form}
              value={draft.form}
            />
            <FilterGroup
              legend="Engine"
              name="engine"
              onSelect={(value) => setOption("engine", value)}
              options={available?.engines ?? fallbackOptions.engine}
              value={draft.engine}
            />
            <FilterGroup
              legend="Transmission"
              name="transmission"
              onSelect={(value) => setOption("transmission", value)}
              options={available?.transmissions ?? fallbackOptions.transmission}
              value={draft.transmission}
            />

            <button
              className="button button-primary filter-submit"
              type="submit"
            >
              Search
            </button>
            <button
              className="button button-secondary filter-clear"
              onClick={clearFilters}
              type="button"
            >
              <IoCloseOutline aria-hidden="true" /> Clear filters
            </button>
          </form>
        </aside>

        <section className="results-section" aria-label="Available campers">
          {campersQuery.isError && !campersQuery.isFetchNextPageError && (
            <div className="notice notice-error" role="alert">
              Could not load campers. {campersQuery.error.message}
              <button
                className="text-button"
                onClick={() => void campersQuery.refetch()}
                type="button"
              >
                Try again
              </button>
            </div>
          )}
          {campersQuery.isSuccess && campers.length === 0 && (
            <div className="empty-state">
              <Image
                alt=""
                className="empty-illustration"
                height={463}
                loading="eager"
                sizes="(max-width: 760px) 85vw, 488px"
                src="/no-campers.png"
                unoptimized
                width={488}
              />
              <h2>No campers found</h2>
              <p>
                We couldn’t find any campers that match your filters.
                <br />
                Try adjusting your search or clearing some filters.
              </p>
              <div className="empty-actions">
                <button
                  className="button button-secondary"
                  onClick={clearFilters}
                  type="button"
                >
                  <IoCloseOutline aria-hidden="true" /> Clear filters
                </button>
                <button
                  className="button button-primary"
                  onClick={clearFilters}
                  type="button"
                >
                  View all campers
                </button>
              </div>
            </div>
          )}
          {campers.length > 0 && (
            <>
              <ul className="camper-list">
                {campers.map((camper, index) => (
                  <li key={camper.id}>
                    <CamperCard camper={camper} eagerLoadImage={index === 0} />
                  </li>
                ))}
              </ul>
              {campersQuery.hasNextPage && (
                <button
                  className="button button-secondary load-more"
                  disabled={campersQuery.isFetchingNextPage}
                  onClick={() => void campersQuery.fetchNextPage()}
                  type="button"
                >
                  {campersQuery.isFetchingNextPage ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="spinner spinner-small"
                      />{" "}
                      Loading…
                    </>
                  ) : (
                    "Load more"
                  )}
                </button>
              )}
              {campersQuery.isFetchNextPageError && (
                <p className="notice notice-error" role="alert">
                  Could not load more campers.{" "}
                  <button
                    className="text-button"
                    onClick={() => void campersQuery.fetchNextPage()}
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
      {isLoadingResults && (
        <div className="loading-backdrop" role="status">
          <div className="loading-dialog">
            <span aria-hidden="true" className="spinner" />
            <strong>Loading trucks...</strong>
            <span>
              Please wait while we fetch the best
              <br />
              travel trucks for you
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
