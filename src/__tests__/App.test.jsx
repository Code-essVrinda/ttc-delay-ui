import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

//mock the api so no real network in tests
vi.mock("../api", () => ({
  API_BASE: "http://test",
  checkHealth: vi.fn().mockResolvedValue({ status: "ok" }),
  predictDelay: vi.fn().mockResolvedValue({
    low_min: 3, most_likely_min: 7, high_min: 19,
    note: "range is right about 9 times out of 10",
  }),
  fetchLiveAlerts: vi.fn().mockResolvedValue({
    ok: true, as_of: "now", counts: { total: 0, incidents: 0 }, alerts: [],
  }),
}));

import App from "../App";
import * as api from "../api";

describe("<App />", () => {
  it("renders the title and the predict button", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /predict when your ttc subway delay/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /predict delay/i })).toBeInTheDocument();
  });

  it("station options change with the selected line", () => {
    const { container } = render(<App />);
    fireEvent.change(container.querySelector('select[name="line"]'), {
      target: { value: "BD" },
    });
    const stations = [...container.querySelector('select[name="station"]').options].map(
      (o) => o.value
    );
    expect(stations).toContain("KIPLING");   // Line 2 station
    expect(stations).not.toContain("UNION"); // Line 1-only station
  });

  it("shows a prediction after submitting", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /predict delay/i }));
    expect(await screen.findByText(/3 to 19/)).toBeInTheDocument();
    expect(screen.getByText(/most likely/i)).toBeInTheDocument();
    expect(api.predictDelay).toHaveBeenCalledTimes(1);
  });
});
