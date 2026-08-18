import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import ApplicationList from "../components/ApplicationList";
import * as applicationService from "../services/applicationService";

vi.mock("../services/applicationService");

const mockApplications = [
  { _id: "1", company: "Acme Corp", role: "Frontend Developer", status: "Applied" },
  { _id: "2", company: "Beta Inc", role: "Backend Developer", status: "Interview" },
];

describe("ApplicationList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("shows a loading state, then renders fetched applications", async () => {
    applicationService.getApplications.mockResolvedValueOnce(mockApplications);
    render(<ApplicationList refreshKey={0} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Acme Corp")).toBeInTheDocument();
      expect(screen.getByText("Beta Inc")).toBeInTheDocument();
    });
  });

  test("renders an empty state when there are no applications", async () => {
    applicationService.getApplications.mockResolvedValueOnce([]);
    render(<ApplicationList refreshKey={0} />);

    expect(await screen.findByText(/no applications yet/i)).toBeInTheDocument();
  });

  test("renders an error message when the fetch fails", async () => {
    applicationService.getApplications.mockRejectedValueOnce(new Error("Network error"));
    render(<ApplicationList refreshKey={0} />);

    expect(await screen.findByText(/failed to load applications/i)).toBeInTheDocument();
  });

  test("re-fetches when refreshKey changes", async () => {
    applicationService.getApplications.mockResolvedValue(mockApplications);
    const { rerender } = render(<ApplicationList refreshKey={0} />);

    await waitFor(() => expect(applicationService.getApplications).toHaveBeenCalledTimes(1));

    rerender(<ApplicationList refreshKey={1} />);

    await waitFor(() => expect(applicationService.getApplications).toHaveBeenCalledTimes(2));
  });
});
