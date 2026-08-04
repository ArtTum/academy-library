import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookCard } from "../components/Cards.jsx";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StateView.jsx";
import { useApi } from "../hooks/useApi.js";

export default function Books() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [language, setLanguage] = useState("");
  const [sort, setSort] = useState("newest");
  const { data, loading, error, reload } = useApi("/books", []);
  const books = useMemo(() => data?.items || data || [], [data]);

  const languages = useMemo(
    () =>
      [
        ...new Set(
          books
            .map((book) =>
              typeof book.language === "object"
                ? book.language?.name
                : book.language,
            )
            .filter(Boolean),
        ),
      ].sort(),
    [books],
  );

  const filtered = useMemo(() => {
    const needle = query.toLocaleLowerCase("hy").trim();
    return books
      .filter((book) => {
        const languageName =
          typeof book.language === "object"
            ? book.language?.name
            : book.language;
        const searchable = [
          book.title,
          book.author,
          book.shortDescription,
          languageName,
        ]
          .join(" ")
          .toLocaleLowerCase("hy");
        return (
          (!needle || searchable.includes(needle)) &&
          (!language || languageName === language)
        );
      })
      .sort((a, b) => {
        if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sort === "title") return a.title.localeCompare(b.title, "hy");
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });
  }, [books, language, query, sort]);

  function handleQuery(event) {
    const value = event.target.value;
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value) next.set("search", value);
    else next.delete("search");
    setSearchParams(next, { replace: true });
  }

  return (
    <>
      <section className="page-hero page-hero-gold">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Կարդա։ Փորձիր։ Կառուցիր։</p>
            <h1>Ծրագրավորման գրքեր</h1>
            <p>
              Ընտրված գրքեր՝ հստակ նկարագրությամբ, ընթերցողների գնահատականներով
              և օգտակար նյութերով։
            </p>
          </div>
          <span className="page-hero-index">03</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="books-filter-bar">
            <label className="filter-search">
              <Search size={19} />
              <span className="sr-only">Փնտրել գիրք</span>
              <input
                value={query}
                onChange={handleQuery}
                placeholder="Փնտրել վերնագրով կամ հեղինակով…"
              />
            </label>
            <label className="select-control">
              <span className="sr-only">Լեզու</span>
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="">Բոլոր լեզուները</option>
                {languages.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="select-control select-with-icon">
              <SlidersHorizontal size={17} />
              <span className="sr-only">Դասավորել</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="newest">Նորերը սկզբում</option>
                <option value="rating">Բարձր գնահատական</option>
                <option value="title">Այբբենական</option>
              </select>
            </label>
          </div>
          <div className="results-count">
            Գտնվել է <strong>{filtered.length}</strong> գիրք
          </div>
          {loading && <LoadingState />}
          {error && <ErrorState message={error} onRetry={reload} />}
          {!loading && !error && !filtered.length && (
            <EmptyState
              title="Գիրք չի գտնվել"
              description="Փորձիր փոխել որոնման կամ ֆիլտրի արժեքը։"
            />
          )}
          <div className="books-grid">
            {filtered.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
