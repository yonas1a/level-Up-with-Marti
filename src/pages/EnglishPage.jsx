import { MicIcon, PhoneIcon, StarIcon } from "../components/Icons.jsx";
import { usePageMeta } from "../hooks/useSiteEffects.js";

const STEPS = [
  {
    num: "1",
    title: "Register for $25",
    copy: "Your first month, no commitment.",
  },
  {
    num: "2",
    title: "Take your assessment",
    copy: "We place you in the right group.",
  },
  {
    num: "3",
    title: "Follow your plan",
    copy: "3 to 6 months of live classes, from $120 a month.",
  },
  {
    num: "4",
    title: "Keep growing",
    copy: "Graduates stay in our practice community.",
  },
];

export default function EnglishPage({ onOpenModal }) {
  usePageMeta(
    "Speak English With Confidence — Level Up with Marti",
    "Learn to speak English with confidence at work, in business and in everyday life. Start your first month for $25."
  );

  return (
    <>
      <section className="hero hero--english">
        <div className="hero-orbs" aria-hidden="true">
          <span className="hero-orb hero-orb--one" />
          <span className="hero-orb hero-orb--two" />
        </div>
        <div className="hero-inner">
          <span className="eyebrow eyebrow--gold hero-enter hero-enter--1">
            <span className="eyebrow-dot" aria-hidden="true" />
            Speak English with confidence
          </span>
          <h1 className="hero-enter hero-enter--2">
            Your dream is big. Don't let
            <br className="desktop-br" /> <em>English hold it back.</em>
          </h1>
          <p className="hero-copy hero-enter hero-enter--3">
            Maybe you understand more than you can say. You stay quiet in
            meetings, avoid phone calls, or wait for someone to speak for you.
            Not anymore. Here you won't just learn English. You'll learn to
            speak it with confidence at work, in business and in everyday life.
          </p>
          <div className="hero-actions hero-enter hero-enter--4">
            <a className="btn btn-gold" href="#how-it-works">
              <span>Start your first month for $25</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="benefits-section"
        aria-labelledby="english-benefits-heading"
      >
        <div className="container">
          <h2
            className="section-title"
            id="english-benefits-heading"
            data-reveal
          >
            Most classes teach you rules. Then you freeze, thinking about
            everything you might get wrong.
          </h2>
          <div className="benefits-grid" data-stagger>
            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <MicIcon />
              </span>
              <h3>Confidence first</h3>
              <p>
                We teach what helps you speak, not details that make you doubt
                yourself.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <StarIcon />
              </span>
              <h3>Theater and improv</h3>
              <p>
                Practice that gets you out of your head and talking, in a room
                where it's safe to try.
              </p>
            </article>

            <article className="benefit-card spotlight" data-reveal>
              <span className="card-icon" aria-hidden="true">
                <PhoneIcon />
              </span>
              <h3>English for your whole life</h3>
              <p>
                Speak up at work, sell in your business, nail the interview and
                handle every call yourself.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="panel-section"
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
      >
        <div className="container">
          <div className="cream-panel" data-reveal="scale">
            <h2 id="how-it-works-heading">How it works</h2>
            <div className="steps-grid" data-stagger>
              {STEPS.map((step) => (
                <div className="step-item" key={step.num} data-reveal>
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              ))}
            </div>

            <button
              className="btn btn-green"
              type="button"
              onClick={() =>
                onOpenModal({
                  eyebrow: "Speak English With Confidence",
                  title: "Register for $25",
                  subtitle:
                    "Your first month, no commitment. Leave your details to save your spot and get your assessment link.",
                  submitLabel: "Continue registration",
                  program: "English — First month ($25)",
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
      </section>
    </>
  );
}
