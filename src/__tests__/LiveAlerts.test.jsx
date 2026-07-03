import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("../api", () => ({ fetchLiveAlerts: vi.fn() }));

import LiveAlerts from "../LiveAlerts";
import { fetchLiveAlerts } from "../api";

const incident = {
  kind: "incident", id: "1", line: "YU", station: "UNION", bound: "N",
  code: "SUEAS",
  header: "Delays northbound at Union while we respond to an emergency alarm.",
  confidence: "matched",
  prediction: {
    low_min: 3, high_min: 7, most_likely_min: 4,
    remaining_low_min: 3, remaining_high_min: 7,
    started_at: "8:00 PM", likely_clear_by: "8:04 PM", latest_clear_by: "8:07 PM",
    likely_passed: false, latest_passed: false,
  },
};

describe("<LiveAlerts />", () => {
  it("renders an incident with its reason and prediction", async () => {
    fetchLiveAlerts.mockResolvedValue({
      ok: true, as_of: "now", counts: { total: 1, incidents: 1 }, alerts: [incident],
    });
    render(<LiveAlerts />);
    expect(await screen.findByText(/Station emergency alarm/i)).toBeInTheDocument();
    expect(screen.getByText(/3 to 7 min/)).toBeInTheDocument();
    expect(screen.getByText(/Delays northbound at Union/i)).toBeInTheDocument();
  });

  it("shows a friendly message when there are no disruptions", async () => {
    fetchLiveAlerts.mockResolvedValue({
      ok: true, as_of: "now", counts: { total: 0, incidents: 0 }, alerts: [],
    });
    render(<LiveAlerts />);
    expect(await screen.findByText(/No current disruptions/i)).toBeInTheDocument();
  });

  it("shows an error when the feed fails to load", async () => {
    fetchLiveAlerts.mockRejectedValue(new Error("boom"));
    render(<LiveAlerts />);
    expect(await screen.findByText(/Couldn't load live alerts/i)).toBeInTheDocument();
  });
});
