import React, { useState } from 'react';
import { session } from '../api/client';
import { title, enums, bools, jsonFields, numeric } from '../config/site';
import { ContentMediaPicker } from './ContentMediaPicker';
import { ReferencePicker } from './ReferencePicker';
import { featureList } from './ServiceCard';

export function Form({
  fields,
  initial = {},
  onSave,
  button = 'Save',
  attachments = false,
  resource,
  validate
}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const [media, setMedia] = useState(initial.attachments || []);
  const [uploading, setUploading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const change = (k, v) => {
    const updatedValues = { ...values, [k]: v };

    setValues(updatedValues);
    setError('');

    if (validate) {
      const validationErrors = validate(updatedValues);

      setErrors(old => ({
        ...old,
        [k]: validationErrors[k] || ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);

      if (Object.values(validationErrors).some(Boolean)) {
        return;
      }
    }

    setBusy(true);

    try {
      const payload = {};

      for (const k of fields) {
        let v = values[k];

        if (k === 'features') {
          payload[k] = featureList(v);
          continue;
        }

        if (v === undefined || v === '') continue;

        if (jsonFields.includes(k) && typeof v === 'string') {
          v = JSON.parse(v);
        }

        if (numeric(k)) {
          v = Number(v);
        }

        payload[k] = v;
      }

      if (attachments) {
        payload.media_ids = media.map(m => m.id);
      }

      await onSave(payload);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="fields">
        {fields.map(k => (
          <label key={k}>
            {title(k)}

            {k === 'features' ? (
              <textarea
                rows={5}
                placeholder="One feature per line"
                value={
                  Array.isArray(values[k])
                    ? values[k].join('\n')
                    : values[k] ?? ''
                }
                onChange={e => change(k, e.target.value)}
              />
            ) : session()?.role === 'ADMIN' &&
              [
                'media_id',
                'customer_id',
                'project_id',
                'service_id',
                'product_id',
                'page_id',
                'news_id',
                'category_id'
              ].includes(k) ? (
              <ReferencePicker
                resource={resource}
                field={k}
                value={values[k]}
                onChange={v => change(k, v)}
              />
            ) : enums[k] ? (
              <select
                value={values[k] ?? ''}
                onChange={e => change(k, e.target.value)}
              >
                <option value="">Select</option>
                {enums[k].map(v => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            ) : bools.includes(k) ? (
              <select
                value={String(values[k] ?? '')}
                onChange={e => change(k, e.target.value === 'true')}
              >
                <option value="">Default</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            ) : [
                'description',
                'content',
                'message',
                'review_text',
                'admin_reply',
                'admin_remarks',
                'eligibility',
                'benefits',
                'application_process',
                'summary',
                ...jsonFields
              ].includes(k) ? (
              <textarea
                value={
                  typeof values[k] === 'object'
                    ? JSON.stringify(values[k])
                    : values[k] ?? ''
                }
                onChange={e => change(k, e.target.value)}
              />
            ) : k === 'password' ? (
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={values[k] ?? ''}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  onChange={e => change(k, e.target.value)}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.58 10.58a2 2 0 0 0 2.83 2.83" />
                      <path d="M9.88 5.09A10.94 10.94 0 0 1 12 4.9c5 0 9.27 3.11 11 7.1a11.8 11.8 0 0 1-3.05 4.25" />
                      <path d="M6.61 6.61A11.8 11.8 0 0 0 1 12c1.73 3.99 6 7.1 11 7.1a10.9 10.9 0 0 0 5.39-1.39" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            ) : (
              <input
                type={
                  numeric(k)
                    ? 'number'
                    : k.endsWith('_date') || k.startsWith('effective_')
                    ? 'date'
                    : 'text'
                }
                step="any"
                value={values[k] ?? ''}
                onChange={e => change(k, e.target.value)}
              />
            )}

            {errors[k] && (
              <small className="error">{errors[k]}</small>
            )}
          </label>
        ))}
      </div>

      {attachments && (
        <ContentMediaPicker
          value={media}
          onChange={setMedia}
          onBusy={setUploading}
        />
      )}

      {error && <p className="error">{error}</p>}

      <button disabled={busy || uploading}>
        {busy ? 'Saving...' : button}
      </button>
    </form>
  );
}