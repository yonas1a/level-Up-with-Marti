import { useEffect, useRef, useState } from "react";
import { CheckIcon, CloseIcon } from "./Icons.jsx";

export default function InquiryModal({ config, onClose }) {
  const isOpen = Boolean(config);
  const [cachedConfig, setCachedConfig] = useState(config);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submittedName, setSubmittedName] = useState(null);

  const nameInputRef = useRef(null);
  const doneBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCachedConfig(config);
      lastTriggerRef.current = document.activeElement;
      setName("");
      setEmail("");
      setPhone("");
      setNote("");
      setSubmittedName(null);
      document.body.style.overflow = "hidden";

      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }

    document.body.style.overflow = "";
    if (
      lastTriggerRef.current &&
      typeof lastTriggerRef.current.focus === "function"
    ) {
      lastTriggerRef.current.focus();
      lastTriggerRef.current = null;
    }
    return undefined;
  }, [isOpen, config]);

  const activeConfig = config || cachedConfig;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;

    const firstName = name.trim().split(/\s+/)[0] || "there";
    setSubmittedName(firstName);
    window.setTimeout(() => doneBtnRef.current?.focus(), 40);
  };

  return (
    <div
      className={`modal-backdrop${isOpen ? " is-open" : ""}`}
      id="inquiry-modal"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <form className="modal-form" hidden={submittedName !== null} onSubmit={handleSubmit}>
          <p className="modal-eyebrow">{activeConfig?.eyebrow || "Level Up with Marti"}</p>
          <h2 className="modal-title" id="modal-heading">
            {activeConfig?.title || "Get started"}
          </h2>
          <p className="modal-subtitle">
            {activeConfig?.subtitle || "Leave your details and we'll follow up with next steps."}
          </p>

          <div className="field">
            <label htmlFor="modal-name">Full name</label>
            <input
              ref={nameInputRef}
              id="modal-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="modal-email">Email</label>
            <input
              id="modal-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {activeConfig?.showNote ? (
            <div className="field">
              <label htmlFor="modal-note">
                About your business <span>(optional)</span>
              </label>
              <textarea
                id="modal-note"
                name="note"
                placeholder="What do you do, or what do you want to launch?"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          ) : (
            <div className="field">
              <label htmlFor="modal-phone">
                Phone <span>(optional)</span>
              </label>
              <input
                id="modal-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="(555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          )}

          <button className="btn btn-green btn-block" type="submit">
            {activeConfig?.submitLabel || "Continue registration"}
          </button>
          <p className="modal-note">Questions? Reach out at [CONTACT EMAIL].</p>
        </form>

        <div
          className={`modal-success${submittedName !== null ? " is-visible" : ""}`}
          role="status"
          aria-live="polite"
        >
          <div className="modal-success-badge" aria-hidden="true">
            <CheckIcon />
          </div>
          <h3>Thanks, {submittedName}!</h3>
          <p>
            Your preview request for{" "}
            {activeConfig?.program || activeConfig?.title || "your selected program"} is
            ready. Before launch, connect this form to your payment link or
            inbox so registrations go straight to you.
          </p>
          <button
            ref={doneBtnRef}
            className="btn btn-green btn-block"
            type="button"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
