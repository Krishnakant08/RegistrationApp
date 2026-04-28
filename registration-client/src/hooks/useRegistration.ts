import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerUser } from '../api/userApi';
import { registrationSchema, type RegistrationFormData } from '../utils/validators';
import type { RegisterResponse } from '../types/user.types';

// ─────────────────────────────────────────────────────────────
//  Custom hook — encapsulates all form + submission logic
// ─────────────────────────────────────────────────────────────
export const useRegistration = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<string[]>([]);

  const form = useForm<RegistrationFormData>({
    resolver: yupResolver(registrationSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber: '',
      dateOfBirth: '',
      gender: undefined,
    },
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    setServerErrors([]);

    try {
      const response = await registerUser({
        firstName:       data.firstName,
        lastName:        data.lastName,
        email:           data.email,
        password:        data.password,
        confirmPassword: data.confirmPassword,
        phoneNumber:     data.phoneNumber || undefined,
        dateOfBirth:     data.dateOfBirth,
        gender:          data.gender as 'Male' | 'Female' | 'Other',
      });

      if (response.status && response.data) {
        navigate('/success', { state: { user: response.data as RegisterResponse } });
      } else {
        setServerError(response.message || 'Registration failed.');
        if (response.errors?.length) setServerErrors(response.errors);
      }
    } catch (err: unknown) {
      const apiErr = err as { message?: string; errors?: string[] };
      setServerError(apiErr?.message ?? 'An unexpected error occurred.');
      if (apiErr?.errors?.length) setServerErrors(apiErr.errors);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isSubmitting,
    serverError,
    serverErrors,
    onSubmit: form.handleSubmit(onSubmit),
  };
};
