"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const isCatalog = pathname.startsWith("/catalog");

  return (
    <header className={`site-header${isCatalog ? " site-header-catalog" : ""}`}>
      <div className="header-inner">
        <Link aria-label="TravelTrucks home" className="brand" href="/">
          <span className="brand-primary">Travel</span>
          <span className="brand-secondary">Trucks</span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          <Link aria-current={!isCatalog ? "page" : undefined} href="/">
            Home
          </Link>
          <Link aria-current={isCatalog ? "page" : undefined} href="/catalog">
            Catalog
          </Link>
        </nav>
        <span aria-hidden="true" className="header-spacer" />
      </div>
    </header>
  );
}
