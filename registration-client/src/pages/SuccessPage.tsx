import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  FiCheckCircle,
  FiUser,
  FiMail,
  FiPhone,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";
import type { RegisterResponse } from "../types/user.types";
import { formatDate, getInitials } from "../utils/formatters";
import "./SuccessPage.css";

// ─────────────────────────────────────────────────────────────
//  SuccessPage — animated confirmation card after registration
// ─────────────────────────────────────────────────────────────

interface LocationState {
  user: RegisterResponse;
}

export default function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState | null;

  // Redirect if accessed directly without state
  useEffect(() => {
    if (!state?.user) {
      navigate("/", { replace: true });
    }
  }, [state, navigate]);

  if (!state?.user) return null;

  const { user } = state;

  return (
    <main className="success-page" aria-label="Registration successful">
      <div className="success-container">
        {/* ── Animated checkmark ── */}
        <div className="success-icon-ring" aria-hidden="true">
          <FiCheckCircle className="success-check" />
        </div>

        <h1 className="success-heading">You're all set! 🎉</h1>
        <p className="success-subheading">
          Welcome to RegistrationApp, <strong>{user.firstName}</strong>. Your
          account has been created successfully.
        </p>

        {/* ── User summary card ── */}
        <div
          className="success-card"
          role="region"
          aria-label="Your account details"
        >
          {/* Avatar */}
          <div className="success-avatar" aria-hidden="true">
            {getInitials(user.fullName)}
          </div>

          <h2 className="success-card-name">{user.fullName}</h2>
          <p className="success-card-id">Account #{user.id}</p>

          <ul className="success-details">
            <li>
              <FiMail aria-hidden="true" />
              <span>{user.email}</span>
            </li>
            {user.phoneNumber && (
              <li>
                <FiPhone aria-hidden="true" />
                <span>{user.phoneNumber}</span>
              </li>
            )}
            <li>
              <FiCalendar aria-hidden="true" />
              <span>Born {formatDate(user.dateOfBirth)}</span>
            </li>
            <li>
              <FiUser aria-hidden="true" />
              <span>{user.gender}</span>
            </li>
          </ul>
        </div>

        {/* ── CTA ── */}
        <button
          className="success-cta"
          onClick={() => navigate("/")}
          aria-label="Go to dashboard"
        >
          Go to Dashboard
          <FiArrowRight aria-hidden="true" />
        </button>

        <p className="success-footnote">
          A confirmation email has been sent to <strong>{user.email}</strong>
        </p>
      </div>
    </main>
  );
}
