import { Link } from "react-router-dom";
import {
  CameraIcon,
  ChatIcon,
  CompassIcon,
  TrendingUpIcon,
} from "../components/Icons.jsx";
import { usePageMeta } from "../hooks/useSiteEffects.js";

const TICKER_ITEMS = [
  "Associate director at a top marketing agency",
  "Working on brands like Microsoft",
  "100K+ community across social media",
  "English · Life in the U.S. · Business",
  "Step-by-step guidance",
];

function TickerGroup({ hidden = false }) {
  return (
    <div className="ticker-group" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((label) => (
        <span className="ticker-item" key={label}>
          <span className="ticker-star" aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  usePageMeta(
    "Level Up with Marti — Build Your Dream Life Faster",
    "Don't waste years trying to build your dream life alone. Practical programs in English confidence, life in the U.S., and business growth."
  );

  return (
    <>
      <section className="hero hero--home">
        <div className="hero-orbs" aria-hidden="true">
          <span className="hero-orb hero-orb--one" />
          <span className="hero-orb hero-orb--two" />
        </div>
        <div className="hero-inner">
          <h1 className="hero-enter hero-enter--1">
            Don't waste years trying to
            <br className="desktop-br" /> build your <em>dream life alone.</em>
          </h1>
          <p className="hero-copy hero-enter hero-enter--2">
            We'll walk with you every step and help you get there faster.
          </p>
          <div className="hero-actions hero-enter hero-enter--3">
            <a className="btn btn-gold" href="#start">
              <span>Find where to start</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <a
            className="scroll-cue"
            href="#story"
            aria-label="Scroll to My Story"
          />
        </div>
      </section>

      <div className="ticker-band" aria-label="Highlights">
        <div className="ticker-track">
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>

      <section
        className="story-section"
        id="story"
        aria-labelledby="story-heading"
      >
        <div className="container story-grid">
          {/* TODO: Replace placeholder div with <img src="/marti.jpg" alt="Marti" /> */}
          <div className="photo-frame" data-reveal="left">
            <div
              className="photo-placeholder"
              role="img"
              aria-label="Portrait photo placeholder"
            >
              <span className="photo-placeholder-icon" aria-hidden="true">
                <CameraIcon />
              </span>
              <span>Your photo</span>
            </div>
          </div>

          <div className="story-content" data-stagger>
            <span className="eyebrow eyebrow--bronze" data-reveal>
              My story
            </span>
            <h2 id="story-heading" data-reveal>
              I came here with a big dream and <em>nobody.</em>
            </h2>
            <p data-reveal>
              No family, no relatives, no friends. Not even someone to pick me
              up from the airport. I didn't speak English, and I knew nothing
              about how life here works. So I figured it all out myself.
            </p>
            <p data-reveal>
              It cost me years, many mistakes and thousands of dollars. I worked
              hard without moving closer to my dream. I started over again and
              again. I burned out in jobs with no future, and in businesses that
              took my time, energy and money but never built wealth.
            </p>
            <p data-reveal>
              Then I decided to invest in myself, starting with my English. Step
              by step, everything changed.
            </p>
          </div>
        </div>
      </section>

      <section className="today-section" aria-labelledby="today-heading">
        <div className="container">
          <div className="today-card spotlight" data-reveal="scale">
            <h2 id="today-heading">Today</h2>
            <p>
              Today I'm an associate director at a top marketing agency, working
              on brands like Microsoft, and earning more than I could've ever
              thought. I've built multiple streams of income, including a
              business that fits the vision I have for my life, and a community
              of more than 100K people across social media. And I've done it all
              while being a wife and a mom, building friendships and a community
              I love, without burning out.
            </p>
            <p>
              I love the life I have built now. My only wish is that I had done
              it all sooner. I wish I had known what I know now, and had someone
              to guide me. It didn't have to cost me all that to get here. With
              the right information and the right guide, I could have arrived
              years sooner.
            </p>
            <p className="today-callout">
              Maybe this is you right now. You're carrying a big dream but don't
              know where to start. Or you're working hard but not seeing
              progress, with no one to guide or support you. If that's you, this
              is for you.
            </p>
            <p className="today-closing">
              Whatever is holding you back, we'll help you break through it.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-inner" data-reveal>
          <div className="mission-rule" aria-hidden="true" />
          <h2>
            I want you to have this success, in whatever form you want it,
            without paying what it cost me.
          </h2>
          <p>
            My mission is to help you excel in your career, your business or
            wherever you choose, and reach your goals as fast as possible.
          </p>
        </div>
      </section>

      <section
        className="start-section"
        id="start"
        aria-labelledby="start-heading"
      >
        <div className="container">
          <h2 className="start-heading" id="start-heading" data-reveal>
            Where do you want to start?
          </h2>
          <div className="start-grid" data-stagger>
            <Link
              className="start-card card-cream spotlight"
              to="/english"
              data-reveal
            >
              <span className="card-icon" aria-hidden="true">
                <ChatIcon />
              </span>
              <span className="eyebrow eyebrow--bronze">English</span>
              <h3>Speak English With Confidence</h3>
              <p>
                Don't let language stand between you and the life you came for.
              </p>
              <span className="card-link">
                Learn more{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>

            <Link
              className="start-card card-cream spotlight"
              to="/life-in-the-us"
              data-reveal
            >
              <span className="card-icon" aria-hidden="true">
                <CompassIcon />
              </span>
              <span className="eyebrow eyebrow--bronze">Life in the U.S.</span>
              <h3>Build a Successful Life Here</h3>
              <p>
                Nobody taught you how credit, money, school and careers work
                here. We will, step by step.
              </p>
              <span className="card-link">
                Learn more{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>

            <Link
              className="start-card card-dark spotlight"
              to="/business"
              data-reveal
            >
              <span className="card-icon" aria-hidden="true">
                <TrendingUpIcon />
              </span>
              <span className="eyebrow eyebrow--gold">Business</span>
              <h3>Build a Business That Grows</h3>
              <p>
                Stop working day and night on a business that never grows or
                builds you wealth.
              </p>
              <span className="card-link">
                Learn more{" "}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
