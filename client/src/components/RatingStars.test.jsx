import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RatingStars from "./RatingStars.jsx";

describe("RatingStars", () => {
  it("renders five accessible rating buttons and reports the choice", () => {
    const onChange = vi.fn();
    render(<RatingStars interactive onChange={onChange} />);

    const buttons = screen.getAllByRole("button", { name: /Գնահատել/ });
    expect(buttons).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: "Գնահատել 4" }));
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it("shows the rounded visual rating and count", () => {
    const { container } = render(<RatingStars value={4.4} count={12} />);
    expect(container.querySelectorAll(".filled")).toHaveLength(4);
    expect(screen.getByText("4.4 (12)")).toBeInTheDocument();
  });
});
