import { getPasswordStrength, strengthColors, strengthLabels } from '../utils/validators';
import '../styles/components.css';

// ─────────────────────────────────────────────────────────────
//  PasswordStrengthBar — visual strength indicator (5 segments)
// ─────────────────────────────────────────────────────────────

interface PasswordStrengthBarProps {
  password: string;
}

const TOTAL_SEGMENTS = 5;

const PasswordStrengthBar = ({ password }: PasswordStrengthBarProps) => {
  const score = getPasswordStrength(password);

  if (!password) return null;

  const color = strengthColors[score];
  const label = strengthLabels[score];

  return (
    <div className="strength-bar-wrapper" aria-live="polite" aria-label={`Password strength: ${label}`}>
      <div className="strength-bar-segments">
        {Array.from({ length: TOTAL_SEGMENTS }).map((_, i) => (
          <div
            key={i}
            className="strength-bar-segment"
            style={{ background: i < score ? color : undefined }}
          />
        ))}
      </div>
      <div className="strength-bar-meta">
        <span className="strength-bar-label" style={{ color }}>
          {label}
        </span>
        <span className="strength-bar-hint">
          {score < 4 ? 'Add symbols, numbers & mixed case' : 'Great password!'}
        </span>
      </div>
    </div>
  );
};

export default PasswordStrengthBar;
