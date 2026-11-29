import Image from "next/image";
import Link from "next/link";

const heroImage = "/home-hero.jpg";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          alt=""
          className="hero-image"
          fill
          loading="eager"
          sizes="100vw"
          src={heroImage}
          unoptimized
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>Campers of your dreams</h1>
          <p className="hero-description">
            You can find everything you want in our catalog
          </p>
          <Link className="button button-primary hero-button" href="/catalog">
            View Now
          </Link>
        </div>
      </section>
    </main>
  );
}
