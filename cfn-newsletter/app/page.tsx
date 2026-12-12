import { NewsletterForm } from "@/components/newsletter-form";

const TICKER =
  "Build Your Own World – Find Your Sonic Identity – Let Them See With Your Eyes – ";

export default function HomePage() {
  return (
    <main className="page">
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker">
          <span>{TICKER.repeat(4)}</span>
          <span>{TICKER.repeat(4)}</span>
        </div>
      </div>

      <section className="panel">
        <header className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/header.png" alt="" />
          <h1 className="eyebrow">Come From Nothing Newsletter</h1>
          <p className="lede">
            Join our inner circle. Choose your path to stay connected with the
            latest updates tailored to you.
          </p>
        </header>

        <NewsletterForm />

        <p className="foot">
          Come From Nothing Entertainment ·{" "}
          <a href="https://comefromnothing.com" rel="noreferrer">
            comefromnothing.com
          </a>
        </p>
      </section>

      <div className="ticker-wrap alt" aria-hidden="true">
        <div className="ticker">
          <span>{TICKER.repeat(4)}</span>
          <span>{TICKER.repeat(4)}</span>
        </div>
      </div>
    </main>
  );
}
