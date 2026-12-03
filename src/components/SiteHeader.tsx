"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const isCatalog = pathname.startsWith("/catalog");

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <Image
            alt="TravelTrucks"
            height={15}
            priority
            src="/logo.svg"
            unoptimized
            width={136}
          />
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
