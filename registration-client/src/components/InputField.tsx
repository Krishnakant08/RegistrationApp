import { forwardRef, useState } from "react";
import type { InputHTMLAttributes } from "react";
import { FiAlertCircle, FiEye, FiEyeOff } from "react-icons/fi";
import "../styles/components.css";

// ─────────────────────────────────────────────────────────────
//  InputField — accessible text / email / password / date field
// ─────────────────────────────────────────────────────────────

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    { label, error, required, showPasswordToggle, type = "text", id, ...rest },
    ref,
  ) => {
    const [showPw, setShowPw] = useState(false);
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    const resolvedType = showPasswordToggle
      ? showPw
        ? "text"
        : "password"
      : type;
    const hasError = Boolean(error);

    return (
      <div className="field-wrapper">
        <label htmlFor={inputId} className="field-label">
          {label}
          {required && (
            <span className="required-star" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <div className={showPasswordToggle ? "field-input-wrapper" : undefined}>
          <input
            ref={ref}
            id={inputId}
            type={resolvedType}
            aria-required={required}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${inputId}-error` : undefined}
            className={`field-input${hasError ? " field-input--error" : ""}`}
            {...rest}
          />

          {showPasswordToggle && (
            <button
              type="button"
              className="field-toggle-btn"
              onClick={() => setShowPw((p) => !p)}
              aria-label={showPw ? "Hide password" : "Show password"}
              tabIndex={-1}
            >
              {showPw ? <FiEyeOff /> : <FiEye />}
            </button>
          )}
        </div>

        {hasError && (
          <span id={`${inputId}-error`} className="field-error" role="alert">
            <FiAlertCircle aria-hidden="true" />
            {error}
          </span>
        )}
      </div>
    );
  },
);

InputField.displayName = "InputField";
export default InputField;
