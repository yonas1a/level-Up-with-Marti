import { Link } from "react-router-dom";

export default function Footer({ isHome = false }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        {isHome ? (
          <span>
            Level Up with Marti · Bridgepoint Hub · Brightstar Marketing
            Solutions
          </span>
        ) : (
          <Link className="back-link" to="/">
            ← Back to home
          </Link>
        )}
        {/* TODO: Replace with a mailto: link and your real contact email */}
        <span className="footer-email">[CONTACT EMAIL]</span>
      </div>
    </footer>
  );
}
