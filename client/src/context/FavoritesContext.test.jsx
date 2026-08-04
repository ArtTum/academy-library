import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { FavoritesProvider, useFavorites } from "./FavoritesContext.jsx";

function FavoriteHarness() {
  const { count, isFavorite, toggleFavorite } = useFavorites();
  const book = { _id: "book-1", title: "Test Book" };
  return (
    <>
      <span>count:{count}</span>
      <span>{isFavorite(book._id) ? "saved" : "not-saved"}</span>
      <button type="button" onClick={() => toggleFavorite(book)}>
        toggle
      </button>
    </>
  );
}

describe("FavoritesContext", () => {
  beforeEach(() => localStorage.clear());

  it("adds and removes a favorite while persisting the id", async () => {
    const user = userEvent.setup();
    render(
      <FavoritesProvider>
        <FavoriteHarness />
      </FavoritesProvider>,
    );

    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(screen.getByText("count:1")).toBeInTheDocument();
    expect(screen.getByText("saved")).toBeInTheDocument();
    expect(localStorage.getItem("academy_favorite_books")).toContain("book-1");

    await user.click(screen.getByRole("button", { name: "toggle" }));
    expect(screen.getByText("count:0")).toBeInTheDocument();
    expect(screen.getByText("not-saved")).toBeInTheDocument();
  });
});
