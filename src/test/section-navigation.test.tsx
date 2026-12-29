import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import { ScrollToTop } from "@/components/subsite/shared";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

const scrollIntoView = vi.fn();
const scrollTo = vi.fn();

function mount(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <ScrollToTop />
      <Link to="/#contact">Contact</Link>
      <Link to="/#payments">Try again</Link>
      <Link to="/about">About</Link>
      <section id="contact" />
      <section id="payments" />
    </MemoryRouter>,
  );
}

describe("section navigation", () => {
  beforeAll(() => Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, writable: true, value: scrollIntoView }));
  afterAll(() => { delete (Element.prototype as Partial<Element>).scrollIntoView; });
  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 1; });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    vi.spyOn(window, "scrollTo").mockImplementation(scrollTo);
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(scrollIntoView);
    scrollIntoView.mockClear();
    scrollTo.mockClear();
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it("opens contact after navigating from the shop", () => {
    mount("/shop");
    fireEvent.click(screen.getByRole("link", { name: "Contact" }));
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("contact"));
  });

  it("opens contact on the home page and on repeated clicks", () => {
    mount("/");
    const link = screen.getByRole("link", { name: "Contact" });
    fireEvent.click(link);
    fireEvent.click(link);
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
    expect(scrollIntoView.mock.contexts.every(target => target === document.getElementById("contact"))).toBe(true);
  });

  it("opens payments from a return page without overriding it with a top scroll", () => {
    mount("/payment-confirmation");
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole("link", { name: "Try again" }));
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("payments"));
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("opens a section on direct entry, including encoded IDs", () => {
    mount("/#%63ontact");
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("contact"));
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("falls back to the top for missing or malformed fragments and ordinary pages", () => {
    mount("/#%invalid");
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole("link", { name: "About" }));
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });
});