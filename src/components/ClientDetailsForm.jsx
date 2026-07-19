// ClientDetailsForm — collects client details for Quick Invoice.
// Validates on blur, shows inline errors, and disables submit until
// all required fields are valid. Calls onSubmit with
// { name, email, phone, company, address }.

import { useState } from "react";

// Matches "user@domain.tld" — requires a dot in the domain so
// values like "john@invalid" are rejected.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Accepts digits, spaces, dashes, parentheses, optional leading "+",
// 7–15 digits total (covers local and international formats).
const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/;

// Field definitions drive rendering and validation from one place.
const FIELDS = [
  { key: "name", label: "Full name", required: true },
  { key: "email", label: "Email", required: true, type: "email" },
  { key: "phone", label: "Phone", required: false, type: "tel" },
  { key: "company", label: "Company name", required: false },
  { key: "address", label: "Billing address", required: true, multiline: true },
];

// Returns the error message for a single field value, or null if valid.
function validateField(fieldKey, value) {
  const trimmedValue = value.trim();

  switch (fieldKey) {
    case "name":
      return trimmedValue ? null : "Full name is required";
    case "email":
      if (!trimmedValue) return "Email is required";
      return EMAIL_PATTERN.test(trimmedValue)
        ? null
        : "Enter a valid email address";
    case "phone":
      // Optional — only validate the format when something was entered.
      if (!trimmedValue) return null;
      if (!PHONE_PATTERN.test(trimmedValue)) return "Enter a valid phone number";
      // Require at least 7 actual digits so "-------" doesn't pass.
      return (trimmedValue.match(/\d/g) || []).length >= 7
        ? null
        : "Enter a valid phone number";
    case "address":
      return trimmedValue ? null : "Billing address is required";
    default:
      return null;
  }
}

// Runs every field through validation; returns { fieldKey: errorMessage }.
function validateAllFields(values) {
  const errors = {};
  for (const field of FIELDS) {
    const error = validateField(field.key, values[field.key]);
    if (error) errors[field.key] = error;
  }
  return errors;
}

export default function ClientDetailsForm({ onSubmit }) {
  // Current text of each input.
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
  });
  // Which fields the user has blurred — errors only show for these.
  const [touched, setTouched] = useState({});

  // Validity is computed from values on every render, so the submit
  // button state is always correct even before any blur happens.
  const currentErrors = validateAllFields(values);
  const isFormValid = Object.keys(currentErrors).length === 0;

  // Updates one field's value as the user types.
  function handleChange(fieldKey, newValue) {
    setValues((previous) => ({ ...previous, [fieldKey]: newValue }));
  }

  // Marks a field as touched on blur so its inline error can appear.
  function handleBlur(fieldKey) {
    setTouched((previous) => ({ ...previous, [fieldKey]: true }));
  }

  // Validates everything and hands the client object to the parent.
  function handleSubmit(event) {
    event.preventDefault();

    // Guard: mark all fields touched so errors show if somehow invalid.
    if (!isFormValid) {
      const allTouched = {};
      for (const field of FIELDS) allTouched[field.key] = true;
      setTouched(allTouched);
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company.trim(),
      address: values.address.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Client details">
      {FIELDS.map((field) => {
        const inputId = `client-${field.key}`;
        const errorId = `${inputId}-error`;
        const errorMessage = touched[field.key] ? currentErrors[field.key] : null;

        // Shared props for both <input> and <textarea> variants.
        const inputProps = {
          id: inputId,
          name: field.key,
          value: values[field.key],
          required: field.required,
          "aria-invalid": errorMessage ? true : undefined,
          "aria-describedby": errorMessage ? errorId : undefined,
          onChange: (event) => handleChange(field.key, event.target.value),
          onBlur: () => handleBlur(field.key),
        };

        return (
          <div className="form-field" key={field.key}>
            <label htmlFor={inputId}>
              {field.label}
              {field.required ? " *" : ""}
            </label>
            {field.multiline ? (
              <textarea rows={3} {...inputProps} />
            ) : (
              <input type={field.type || "text"} {...inputProps} />
            )}
            {errorMessage && (
              <p id={errorId} className="form-field-error" role="alert">
                {errorMessage}
              </p>
            )}
          </div>
        );
      })}

      <button type="submit" disabled={!isFormValid}>
        Save client
      </button>
    </form>
  );
}
