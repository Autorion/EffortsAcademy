import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "../components/Header";

afterEach(cleanup);

describe("Mobile navigation", () => {
  it("exposes its open state, expands a submenu and closes on Escape", () => {
    render(<MemoryRouter><Header /></MemoryRouter>);
    const toggle = screen.getByRole("button", { name: "Toggle menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const submenu = screen.getByRole("button", { name: "Toggle Services submenu" });
    fireEvent.click(submenu);
    expect(submenu).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("navigation", { name: "Mobile navigation" })).getByRole("link", { name: "1st – 4th Standard Coaching" })).toHaveAttribute("href", "/services#coaching-1-4");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });
});
