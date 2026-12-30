import {
  CardIcon,
  GraduationCapIcon,
  TrendingUpIcon,
} from "../components/Icons.jsx";
import { usePageMeta } from "../hooks/useSiteEffects.js";

export default function LifeInUSPage({ onOpenModal }) {
  usePageMeta(
    "Build a Successful Life Here — Level Up with Marti",
    "Learn how to build strong credit, save and invest early, make your background count, and land better pay in the U.S. Try the first 2 classes for $25."
  );

  return (
    <>
      <section className="hero hero--life">
        <div className="hero-orbs" aria-hidden="true">
          <span className="hero-orb hero-orb--one" />
          <span className="hero-orb hero-orb--two" />
        </div>
        <div className="hero-inner">
          <span className="eyebrow eyebrow--gold hero-enter hero-enter--1">
            <span className="eyebrow-dot" aria-hidden="true" />
            Build a successful life here
          </span>
          <h1 className="hero-enter hero-enter--2">
            Nobody taught you how to
            <br className="desktop-br" /> build a successful life here.
            <br className="desktop-br" /> <em>We will.</em>
          </h1>
          <p className="hero-copy hero-enter hero-enter--3">
            How to build strong credit. How to save and invest early. How to
            make your education and experience from back home work for you, get
            into the right school, and land a job with better pay and a bigger
            future. We teach you and walk with you step by step, so you reach
            your goals years faster.
          </p>
          <div className="hero-actions hero-enter hero-enter--4">
            <a className="btn btn-gold" href="#pricing">
              <span>Try the first 2 classes for $25</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="benefits-section"
        aria-labelledby="life-benefits-heading"
      >
        <div className="container">
          <h2
            className="section-title section-title--wide"
            id="life-benefits-heading"
            data-reveal
          >
            You shouldn't have to learn it all through mistakes that cost you
            years.
          </h2>
          <div className="benefits-grid" data-stagger>
            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <CardIcon />
              </span>
              <h3>Your money, working for you</h3>
              <p>
                Build strong credit, set up the right accounts, and start saving
                and investing early.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <GraduationCapIcon />
              </span>
              <h3>Your background, counted here</h3>
              <p>
                Make your education and experience from back home work for you,
                and choose the right school or industry.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <TrendingUpIcon />
              </span>
              <h3>A bigger future</h3>
              <p>
                Go after better pay with a clear plan, and do each step with us
                until it's done.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="panel-section"
        id="pricing"
        aria-labelledby="pricing-heading"
      >
        <div className="container">
          <div className="cream-panel pricing-panel" data-reveal="scale">
            <div className="pricing-copy">
              <h2 id="pricing-heading">Stop losing years. Start building.</h2>
              <p>
                By the end, your finances are in place, your credit is growing,
                and you're already on your way to the school, career or business
                you came here for.
              </p>
            </div>

            <div className="pricing-options">
              <div className="price-card price-card--row">
                <span className="price-label">First 2 classes</span>
                <span className="price-amount">$25</span>
              </div>

              <div className="price-card price-card--stacked">
                <span className="price-label">
                  3 months, step by step with us
                </span>
                <span className="price-amount">$600</span>
              </div>

              <button
                className="btn btn-green btn-block"
                type="button"
                onClick={() =>
                  onOpenModal({
                    eyebrow: "Life in the U.S.",
                    title: "Register for $25",
                    subtitle:
                      "Try the first 2 classes for $25. Leave your details to save your seat and receive class details.",
                    submitLabel: "Continue registration",
                    program: "Life in the U.S. — First 2 classes ($25)",
                  })
                }
              >
                <span>Register for $25</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
