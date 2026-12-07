import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { api } from '../api/client';
import { title } from '../config/site';
import { Form } from '../components/Form';

export function Auth({ mode }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const fields =
    mode === 'register'
      ? ['full_name', 'email', 'mobile_number', 'password']
      : mode === 'forgot'
      ? ['email']
      : mode === 'reset'
      ? ['token', 'password']
      : ['identity', 'password'];

  // Customer login validation.
  const validateLogin = (data) => {
    const errors = {};

    const identity = String(data.identity || '').trim();
    const password = String(data.password || '');

    if (!identity) {
      errors.identity = 'Email or mobile number is required.';
    } else if (identity.includes('@')) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(identity)) {
        errors.identity = 'Please enter a valid email address.';
      }
    } else {
      const mobilePattern = /^[6-9]\d{9}$/;

      if (!mobilePattern.test(identity)) {
        errors.identity =
          'Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.';
      }
    }

    if (!password.trim()) {
      errors.password = 'Password is required.';
    }

    return errors;
  };

  return (
    <main className="auth">
      <div className="auth-brand">
        <Brand />
      </div>

      <h1>
        {title(mode)}
        {mode === 'admin' ? ' login' : ''}
      </h1>

      <Form
        key={mode}
        fields={fields}
        button={mode === 'admin' ? 'Sign in' : title(mode)}
        validate={mode === 'login' ? validateLogin : undefined}
        onSave={async data => {
          setMessage('');

          const result = await api(
            '/auth/' + (mode === 'admin' ? 'admin/login' : mode),
            'POST',
            data
          );

          if (result.token) {
            sessionStorage.setItem(
              'gvr-session',
              JSON.stringify(result)
            );

            navigate(
              result.role === 'ADMIN' ? '/admin' : '/customer'
            );
          } else if (mode === 'register' || mode === 'reset') {
            navigate('/login');
          } else {
            setMessage(
              result.message || 'Unable to process your request.'
            );
          }
        }}
      />

      {message && <p className="error">{message}</p>}

      <p>
        <Link to="/register">Create account</Link>
        {' · '}
        <Link to="/forgot">Forgot password</Link>
        {' · '}
        <Link to="/reset">Reset code</Link>
      </p>
    </main>
  );
}