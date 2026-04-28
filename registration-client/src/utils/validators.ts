import * as yup from "yup";

// ─────────────────────────────────────────────────────────────
//  Password strength scoring utility
// ─────────────────────────────────────────────────────────────
export const getPasswordStrength = (password: string): number => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  if (password.length >= 12) score++;
  return score; // 0–5
};

export const strengthLabels = [
  "",
  "Weak",
  "Fair",
  "Good",
  "Strong",
  "Very Strong",
] as const;
export const strengthColors = [
  "",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
] as const;

// ─────────────────────────────────────────────────────────────
//  Yup schema — mirrors backend FluentValidation rules exactly
// ─────────────────────────────────────────────────────────────
const today = new Date();
today.setHours(0, 0, 0, 0);

const minDob = new Date(today);
minDob.setFullYear(minDob.getFullYear() - 18);

export const registrationSchema = yup.object({
  firstName: yup
    .string()
    .required("First name is required.")
    .max(100, "First name must not exceed 100 characters."),

  lastName: yup
    .string()
    .required("Last name is required.")
    .max(100, "Last name must not exceed 100 characters."),

  email: yup
    .string()
    .required("Email is required.")
    .email("Please provide a valid email address.")
    .max(255, "Email must not exceed 255 characters."),

  password: yup
    .string()
    .required("Password is required.")
    .min(8, "Password must be at least 8 characters.")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter.")
    .matches(/[0-9]/, "Must contain at least one digit.")
    .matches(/[^a-zA-Z0-9]/, "Must contain at least one special character."),

  confirmPassword: yup
    .string()
    .required("Please confirm your password.")
    .oneOf([yup.ref("password")], "Passwords do not match."),

  phoneNumber: yup
    .string()
    .optional()
    .transform((v: string) => (v === "" ? undefined : v))
    .matches(/^\+?[1-9]\d{6,14}$/, {
      message: "Enter a valid international phone number (e.g. +919876543210).",
      excludeEmptyString: true,
    }),

  dateOfBirth: yup
    .string()
    .required("Date of birth is required.")
    .test("is-18", "You must be at least 18 years old.", (val) => {
      if (!val) return false;
      const dob = new Date(val);
      return dob <= minDob;
    }),

  gender: yup
    .string()
    .required("Please select a gender.")
    .oneOf(["Male", "Female", "Other"], "Invalid gender selected."),
});

export type RegistrationFormData = yup.InferType<typeof registrationSchema>;
