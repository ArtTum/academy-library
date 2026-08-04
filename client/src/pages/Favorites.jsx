import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { BookCard } from "../components/Cards.jsx";
import { ErrorState, LoadingState } from "../components/StateView.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useApi } from "../hooks/useApi.js";

export default function Favorites() {
  const { favoriteIds } = useFavorites();
  const { data, loading, error, reload } = useApi("/books", []);
  const books = data?.items || data || [];
  const favorites = books.filter((book) => favoriteIds.includes(book._id));

  return (
    <>
      <section className="page-hero page-hero-favorites">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Քո անձնական դարակը</p>
            <h1>Ընտրյալ գրքեր</h1>
            <p>Պահպանիր հետաքրքիր գրքերը և վերադարձիր դրանց ցանկացած պահի։</p>
          </div>
          <Heart className="page-hero-icon" size={72} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          {loading && <LoadingState />}
          {error && <ErrorState message={error} onRetry={reload} />}
          {!loading && !error && !favorites.length && (
            <div className="favorites-empty">
              <span>
                <Heart size={35} />
              </span>
              <h2>Քո դարակը դեռ դատարկ է</h2>
              <p>
                Գրքերի քարտերի վրա սեղմիր սրտիկը՝ դրանք այստեղ պահելու համար։
              </p>
              <Link className="button" to="/books">
                Բացահայտել գրքերը
              </Link>
            </div>
          )}
          <div className="books-grid">
            {favorites.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
