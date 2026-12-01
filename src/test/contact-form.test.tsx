import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const invoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: (...a: unknown[]) => invoke(...a) } } }));
import ContactSection from "@/components/ContactSection";

const fill = () => {
  fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: "Ann" } });
  fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "ann@example.com" } });
  fireEvent.change(screen.getByLabelText("Investor Type"), { target: { value: "Family Office" } });
  fireEvent.click(screen.getByLabelText("I agree to send my details to the founder for follow up."));
};

describe("Request Investor Materials form", () => {
  beforeEach(() => invoke.mockReset());

  it("keeps the button disabled until required fields and consent are given", () => {
    render(<ContactSection />);
    expect(screen.getByRole("button", { name: "Send Request" })).toBeDisabled();
    fill();
    expect(screen.getByRole("button", { name: "Send Request" })).toBeEnabled();
  });

  it("shows success only after the save succeeds", async () => {
    invoke.mockResolvedValue({ data: { saved: true }, error: null });
    render(<ContactSection />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send Request" }));
    await screen.findByText("Request received. Perminus Nyangena will be in touch by email.");
    const [name, opts] = invoke.mock.calls[0];
    expect(name).toBe("investor-materials");
    expect(opts.body).toMatchObject({ name: "Ann", investorType: "Family Office", consent: true, website: "" });
  });

  it("shows an error and retries with a fresh submission ID", async () => {
    invoke.mockResolvedValueOnce({ data: null, error: new Error("x") }).mockResolvedValueOnce({ data: { saved: true }, error: null });
    render(<ContactSection />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send Request" }));
    await screen.findByRole("alert");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(invoke).toHaveBeenCalledTimes(2));
    expect(invoke.mock.calls[0][1].body.submissionId).not.toBe(invoke.mock.calls[1][1].body.submissionId);
  });
});
