import { describe, test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ApplicationForm from "../components/ApplicationForm";

describe("ApplicationForm", () => {
  test("renders company, role, and status fields", () => {
    render(<ApplicationForm onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/role/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  test("shows a validation error when company and role are empty", async () => {
    const user = userEvent.setup();
    render(<ApplicationForm onSubmit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /add application/i }));

    expect(await screen.findByText(/company and role are required/i)).toBeInTheDocument();
  });

  test("submits the form with entered values", async () => {
    const handleSubmit = vi.fn().mockResolvedValue();
    const user = userEvent.setup();
    render(<ApplicationForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/company/i), "Acme Corp");
    await user.type(screen.getByLabelText(/role/i), "Frontend Developer");
    await user.click(screen.getByRole("button", { name: /add application/i }));

    await waitFor(() =>
      expect(handleSubmit).toHaveBeenCalledWith({ company: "Acme Corp", role: "Frontend Developer", status: "Applied" })
    );
  });

  test("clears the form after a successful submit", async () => {
    const handleSubmit = vi.fn().mockResolvedValue();
    const user = userEvent.setup();
    render(<ApplicationForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/company/i), "Acme Corp");
    await user.type(screen.getByLabelText(/role/i), "Frontend Developer");
    await user.click(screen.getByRole("button", { name: /add application/i }));

    await waitFor(() => expect(screen.getByLabelText(/company/i)).toHaveValue(""));
  });
});
