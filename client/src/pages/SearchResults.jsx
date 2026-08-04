import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookCard, LanguageCard, TeacherCard } from "../components/Cards.jsx";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StateView.jsx";
import api, { getErrorMessage } from "../services/api.js";

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [input, setInput] = useState(query);
  const [results, setResults] = useState({
    books: [],
    teachers: [],
    languages: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError("");
    api
      .get(`/search?q=${encodeURIComponent(query)}`)
      .then(({ data }) => setResults(data))
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [query]);

  function handleSubmit(event) {
    event.preventDefault();
    const value = input.trim();
    if (value) setSearchParams({ q: value });
  }

  const total =
    results.books.length + results.teachers.length + results.languages.length;

  return (
    <>
      <section className="search-page-head">
        <div className="container">
          <p className="eyebrow">Միասնական որոնում</p>
          <h1>Ի՞նչ ես ուզում սովորել։</h1>
          <form className="hero-search search-page-form" onSubmit={handleSubmit}>
            <Search size={21} />
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Գիրք, լեզու կամ դասախոս…"
              aria-label="Որոնման հարցում"
            />
            <button type="submit">Փնտրել</button>
          </form>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {loading && <LoadingState label="Փնտրում ենք…" />}
          {error && <ErrorState message={error} />}
          {!loading && !error && query && !total && (
            <EmptyState
              title={`«${query}» հարցմամբ արդյունք չկա`}
              description="Փորձիր ավելի կարճ կամ ընդհանուր բառ։"
            />
          )}
          {!loading && !error && total > 0 && (
            <div className="search-results-groups">
              <p className="results-count">
                «{query}» հարցմամբ գտնվել է <strong>{total}</strong> արդյունք
              </p>
              {results.books.length > 0 && (
                <section>
                  <h2>Գրքեր</h2>
                  <div className="books-grid">
                    {results.books.map((book) => (
                      <BookCard key={book._id} book={book} />
                    ))}
                  </div>
                </section>
              )}
              {results.teachers.length > 0 && (
                <section>
                  <h2>Դասախոսներ</h2>
                  <div className="teachers-grid">
                    {results.teachers.map((teacher) => (
                      <TeacherCard key={teacher._id} teacher={teacher} />
                    ))}
                  </div>
                </section>
              )}
              {results.languages.length > 0 && (
                <section>
                  <h2>Լեզուներ</h2>
                  <div className="languages-grid languages-grid-page">
                    {results.languages.map((language) => (
                      <LanguageCard key={language._id} language={language} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
