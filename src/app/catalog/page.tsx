import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Camper Catalog | TravelTrucks",
  description:
    "Browse and filter camper vans for rent. Find the right vehicle for your next trip with TravelTrucks.",
};

export default function CatalogPage() {
  return <CatalogClient />;
}
