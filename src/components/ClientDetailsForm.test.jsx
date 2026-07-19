// Tests for ClientDetailsForm — required-field errors, email validation,
// submit enable/disable behavior, and successful submit payload.

import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ClientDetailsForm from "./ClientDetailsForm";

// Fills in every required field with valid values.
async function fillRequiredFields(user) {
  await user.type(screen.getByLabelText(/full name/i), "John Doe");
  await user.type(screen.getByLabelText(/email/i), "john@example.com");
  await user.type(
    screen.getByLabelText(/billing address/i),
    "12 Allen Avenue, Ikeja, Lagos"
  );
}

describe("ClientDetailsForm", () => {
  test("shows required-field errors on blur when fields are left empty", async () => {
    render(<ClientDetailsForm onSubmit={jest.fn()} />);

    // Blur each required field without typing anything.
    fireEvent.blur(screen.getByLabelText(/full name/i));
    fireEvent.blur(screen.getByLabelText(/email/i));
    fireEvent.blur(screen.getByLabelText(/billing address/i));

    expect(screen.getByText("Full name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Billing address is required")).toBeInTheDocument();
  });

  test("rejects an invalid email with an inline error and keeps submit disabled", async () => {
    const user = userEvent.setup();
    render(<ClientDetailsForm onSubmit={jest.fn()} />);

    // Valid everything except the email.
    await user.type(screen.getByLabelText(/full name/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "john@invalid");
    await user.type(screen.getByLabelText(/billing address/i), "12 Allen Ave");
    fireEvent.blur(screen.getByLabelText(/email/i));

    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /save client/i })).toBeDisabled();
  });

  test("error message is linked to its input via aria-describedby", async () => {
    render(<ClientDetailsForm onSubmit={jest.fn()} />);

    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.blur(emailInput);

    const errorMessage = screen.getByText("Email is required");
    expect(emailInput).toHaveAttribute("aria-describedby", errorMessage.id);
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
  });

  test("submit button is disabled until all required fields are valid", async () => {
    const user = userEvent.setup();
    render(<ClientDetailsForm onSubmit={jest.fn()} />);

    const submitButton = screen.getByRole("button", { name: /save client/i });
    expect(submitButton).toBeDisabled();

    await fillRequiredFields(user);
    expect(submitButton).toBeEnabled();

    // Making a required field invalid again disables the button.
    await user.clear(screen.getByLabelText(/full name/i));
    expect(submitButton).toBeDisabled();
  });

  test("invalid phone shows an error but empty phone is accepted", async () => {
    const user = userEvent.setup();
    render(<ClientDetailsForm onSubmit={jest.fn()} />);

    const phoneInput = screen.getByLabelText(/phone/i);
    await user.type(phoneInput, "abc");
    fireEvent.blur(phoneInput);
    expect(screen.getByText("Enter a valid phone number")).toBeInTheDocument();

    // Clearing the optional field removes the error.
    await user.clear(phoneInput);
    fireEvent.blur(phoneInput);
    expect(
      screen.queryByText("Enter a valid phone number")
    ).not.toBeInTheDocument();
  });

  test("submits the client object when all fields are valid", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    render(<ClientDetailsForm onSubmit={handleSubmit} />);

    await fillRequiredFields(user);
    await user.type(screen.getByLabelText(/phone/i), "+234 801 234 5678");
    await user.type(screen.getByLabelText(/company name/i), "Acme Ltd");
    await user.click(screen.getByRole("button", { name: /save client/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      name: "John Doe",
      email: "john@example.com",
      phone: "+234 801 234 5678",
      company: "Acme Ltd",
      address: "12 Allen Avenue, Ikeja, Lagos",
    });
  });
});
