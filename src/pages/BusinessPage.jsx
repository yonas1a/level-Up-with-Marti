import { DollarIcon, GlobeIcon, LayersIcon } from "../components/Icons.jsx";
import { usePageMeta } from "../hooks/useSiteEffects.js";

export default function BusinessPage({ onOpenModal }) {
  usePageMeta(
    "Build a Business That Grows — Level Up with Marti",
    "Learn how to market your business, price it right, and build it to last. Join the next class with Level Up with Marti."
  );

  return (
    <>
      <section className="hero hero--business">
        <div className="hero-orbs" aria-hidden="true">
          <span className="hero-orb hero-orb--one" />
          <span className="hero-orb hero-orb--two" />
        </div>
        <div className="hero-inner">
          <span className="eyebrow eyebrow--gold hero-enter hero-enter--1">
            <span className="eyebrow-dot" aria-hidden="true" />
            Build a business that grows
          </span>
          <h1 className="hero-enter hero-enter--2">
            Stop breaking your back for a
            <br className="desktop-br" /> business that <em>doesn't grow.</em>
          </h1>
          <p className="hero-copy hero-enter hero-enter--3">
            Whether you own a small business or dream of starting one, this
            program is for you. Learn how to market it, price it right and build
            it so it grows and gives you the life you started it for.
          </p>
          <div className="hero-actions hero-enter hero-enter--4">
            <button
              className="btn btn-gold"
              type="button"
              onClick={() =>
                onOpenModal({
                  eyebrow: "Build a Business That Grows",
                  title: "Join the next class",
                  subtitle:
                    "Leave your details and we'll share upcoming dates and how to reserve your seat.",
                  submitLabel: "Save my spot",
                  program: "Business — Next class",
                  showNote: true,
                })
              }
            >
              <span>Join the next class</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        className="benefits-section"
        aria-labelledby="business-benefits-heading"
      >
        <div className="container">
          <h2
            className="section-title section-title--wide"
            id="business-benefits-heading"
            data-reveal
          >
            Working hard isn't the problem. Nobody showed you how business works
            here.
          </h2>
          <div className="benefits-grid" data-stagger>
            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <GlobeIcon />
              </span>
              <h3>Market it right</h3>
              <p>
                Reach customers beyond the people who already know you.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <DollarIcon />
              </span>
              <h3>Price it right</h3>
              <p>
                Stop working more for less, and charge what your work is worth.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <LayersIcon />
              </span>
              <h3>Build it to last</h3>
              <p>
                Turn a business that pays bills into one that builds wealth.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="panel-section" aria-labelledby="brightstar-heading">
        <div className="container">
          <div className="cream-panel callout-row" data-reveal="scale">
            <div className="callout-copy">
              <h2 id="brightstar-heading">Want a team to do it for you?</h2>
              <p>
                Brightstar Marketing Solutions is the marketing team behind your
                business, so you can focus on your craft.
              </p>
            </div>

            {/* TODO: Replace button with an <a className="btn btn-green" href="https://your-brightstar-url"> once ready */}
            <button
              className="btn btn-green"
              type="button"
              onClick={() =>
                onOpenModal({
                  eyebrow: "Brightstar Marketing Solutions",
                  title: "Work with Brightstar",
                  subtitle:
                    "Tell us a bit about your business and the Brightstar team will follow up. You can also replace this button with your Brightstar website URL.",
                  submitLabel: "Send inquiry",
                  program: "Brightstar Marketing Solutions",
                  showNote: true,
                })
              }
            >
              <span>Visit Brightstar</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
