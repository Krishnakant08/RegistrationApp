import { Controller } from 'react-hook-form';
import { FiShield, FiCheck, FiLock, FiUser, FiMail } from 'react-icons/fi';
import InputField from '../components/InputField';
import SelectField from '../components/SelectField';
import PasswordStrengthBar from '../components/PasswordStrengthBar';
import { useRegistration } from '../hooks/useRegistration';
import '../styles/registration.css';
import '../styles/components.css';

// ─────────────────────────────────────────────────────────────
//  RegistrationPage
// ─────────────────────────────────────────────────────────────

const GENDER_OPTIONS = [
  { value: 'Male',   label: 'Male'   },
  { value: 'Female', label: 'Female' },
  { value: 'Other',  label: 'Other'  },
];

const FEATURES = [
  { icon: <FiShield />, text: 'Enterprise-grade security & data encryption' },
  { icon: <FiCheck />,  text: 'GDPR-compliant user data management' },
  { icon: <FiUser />,   text: 'Role-based access control built-in' },
  { icon: <FiLock />,   text: 'BCrypt password hashing at rest' },
];

export default function RegistrationPage() {
  const { form, isSubmitting, serverError, serverErrors, onSubmit } = useRegistration();
  const { register, formState: { errors }, watch, control } = form;

  const passwordValue = watch('password') ?? '';
  const today = new Date();
  today.setFullYear(today.getFullYear() - 18);
  const maxDob = today.toISOString().split('T')[0];

  return (
    <main className="reg-page">
      {/* ── Left branding panel ── */}
      <aside className="reg-left" aria-label="Brand information">
        <div className="reg-left-inner">
          {/* Logo */}
          <div className="reg-brand-logo" aria-hidden="true">
            <FiShield />
          </div>
          <p className="reg-brand-name">RegistrationApp</p>
          <p className="reg-tagline">
            The enterprise platform for secure user management.<br />
            Trusted by teams worldwide.
          </p>

          {/* Illustration */}
          <div className="reg-illustration" aria-hidden="true">
            <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Abstract enterprise dashboard illustration */}
              <rect x="20" y="30" width="280" height="160" rx="12" fill="rgba(30,58,95,0.7)" stroke="rgba(59,130,246,0.3)" strokeWidth="1"/>
              <rect x="36" y="50" width="80" height="8" rx="4" fill="rgba(59,130,246,0.5)"/>
              <rect x="36" y="66" width="120" height="6" rx="3" fill="rgba(148,163,184,0.3)"/>
              <rect x="36" y="80" width="100" height="6" rx="3" fill="rgba(148,163,184,0.25)"/>
              <rect x="36" y="100" width="240" height="1" fill="rgba(148,163,184,0.15)"/>
              {/* Card row */}
              <rect x="36" y="112" width="70" height="52" rx="8" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.25)" strokeWidth="1"/>
              <rect x="116" y="112" width="70" height="52" rx="8" fill="rgba(99,102,241,0.12)" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/>
              <rect x="196" y="112" width="70" height="52" rx="8" fill="rgba(34,197,94,0.1)" stroke="rgba(34,197,94,0.2)" strokeWidth="1"/>
              {/* Card inner icons */}
              <circle cx="71" cy="132" r="10" fill="rgba(59,130,246,0.4)"/>
              <rect x="47" y="152" width="48" height="5" rx="2.5" fill="rgba(148,163,184,0.3)"/>
              <circle cx="151" cy="132" r="10" fill="rgba(99,102,241,0.4)"/>
              <rect x="127" y="152" width="48" height="5" rx="2.5" fill="rgba(148,163,184,0.3)"/>
              <circle cx="231" cy="132" r="10" fill="rgba(34,197,94,0.4)"/>
              <rect x="207" y="152" width="48" height="5" rx="2.5" fill="rgba(148,163,184,0.3)"/>
            </svg>
          </div>

          {/* Feature list */}
          <ul className="reg-features" aria-label="Platform features">
            {FEATURES.map((f) => (
              <li key={f.text}>
                {f.icon}
                {f.text}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ── Right form panel ── */}
      <section className="reg-right">
        <div className="reg-form-wrapper">
          <header className="reg-header">
            <h1>Create your account</h1>
            <p>
              Already have an account?{' '}
              <a href="/login" aria-label="Sign in to your account">Sign in</a>
            </p>
          </header>

          <form
            className="reg-form"
            onSubmit={onSubmit}
            noValidate
            aria-label="User registration form"
          >
            {/* ── Personal info ── */}
            <p className="reg-section-label">Personal Information</p>

            <div className="reg-row">
              <InputField
                label="First Name"
                required
                placeholder="John"
                autoComplete="given-name"
                aria-label="First name"
                error={errors.firstName?.message}
                {...register('firstName')}
              />
              <InputField
                label="Last Name"
                required
                placeholder="Doe"
                autoComplete="family-name"
                aria-label="Last name"
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>

            <InputField
              label="Email Address"
              type="email"
              required
              placeholder="john.doe@example.com"
              autoComplete="email"
              aria-label="Email address"
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="reg-row">
              <InputField
                label="Date of Birth"
                type="date"
                required
                max={maxDob}
                aria-label="Date of birth"
                error={errors.dateOfBirth?.message}
                {...register('dateOfBirth')}
              />

              <Controller
                control={control}
                name="gender"
                render={({ field }) => (
                  <SelectField
                    label="Gender"
                    required
                    placeholder="Select gender"
                    options={GENDER_OPTIONS}
                    aria-label="Gender"
                    error={errors.gender?.message}
                    {...field}
                  />
                )}
              />
            </div>

            <InputField
              label="Phone Number"
              type="tel"
              placeholder="+919876543210"
              autoComplete="tel"
              aria-label="Phone number (optional)"
              error={errors.phoneNumber?.message}
              {...register('phoneNumber')}
            />

            {/* ── Security ── */}
            <p className="reg-section-label">Security</p>

            <div>
              <InputField
                label="Password"
                required
                showPasswordToggle
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                aria-label="Password"
                error={errors.password?.message}
                {...register('password')}
              />
              <PasswordStrengthBar password={passwordValue} />
            </div>

            <InputField
              label="Confirm Password"
              required
              showPasswordToggle
              placeholder="Repeat your password"
              autoComplete="new-password"
              aria-label="Confirm password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            {/* ── Server errors ── */}
            {(serverError || serverErrors.length > 0) && (
              <div className="reg-error-banner" role="alert" aria-live="assertive">
                {serverError && <p><FiShield aria-hidden="true" /> {serverError}</p>}
                {serverErrors.length > 0 && (
                  <ul>
                    {serverErrors.map((e, i) => <li key={i}>{e}</li>)}
                  </ul>
                )}
              </div>
            )}

            {/* ── Submit ── */}
            <button
              type="submit"
              className="reg-submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              aria-label={isSubmitting ? 'Creating account, please wait' : 'Create account'}
            >
              {isSubmitting ? (
                <>
                  <span className="btn-spinner" aria-hidden="true" />
                  Creating account…
                </>
              ) : (
                <>
                  <FiUser aria-hidden="true" />
                  Create Account
                </>
              )}
            </button>

            <p className="reg-footer-note">
              By creating an account, you agree to our{' '}
              <a href="/terms">Terms of Service</a> and{' '}
              <a href="/privacy">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
