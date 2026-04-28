import { forwardRef } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import '../styles/components.css';

// ─────────────────────────────────────────────────────────────
//  SelectField — accessible dropdown
// ─────────────────────────────────────────────────────────────

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  required?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, required, options, placeholder, id, ...rest }, ref) => {
    const selectId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    const hasError = Boolean(error);

    return (
      <div className="field-wrapper">
        <label htmlFor={selectId} className="field-label">
          {label}
          {required && <span className="required-star" aria-hidden="true">*</span>}
        </label>

        <div className="select-wrapper">
          <select
            ref={ref}
            id={selectId}
            aria-required={required}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${selectId}-error` : undefined}
            className={`field-select${hasError ? ' field-select--error' : ''}${!rest.value ? ' field-select--placeholder' : ''}`}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {hasError && (
          <span id={`${selectId}-error`} className="field-error" role="alert">
            <FiAlertCircle aria-hidden="true" />
            {error}
          </span>
        )}
      </div>
    );
  }
);

SelectField.displayName = 'SelectField';
export default SelectField;
