import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";

const FavoritesContext = createContext(null);
const STORAGE_KEY = "academy_favorite_books";

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readFavorites);

  function toggleFavorite(book) {
    setFavoriteIds((current) => {
      const exists = current.includes(book._id);
      const next = exists
        ? current.filter((id) => id !== book._id)
        : [...current, book._id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      toast.success(
        exists
          ? "Գիրքը հեռացվեց ընտրյալներից"
          : "Գիրքն ավելացվեց ընտրյալների մեջ",
      );
      return next;
    });
  }

  const value = useMemo(
    () => ({
      favoriteIds,
      count: favoriteIds.length,
      isFavorite: (id) => favoriteIds.includes(id),
      toggleFavorite,
    }),
    [favoriteIds],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context)
    throw new Error("useFavorites must be used inside FavoritesProvider");
  return context;
}
