import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { LanguageCard } from "../components/Cards.jsx";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StateView.jsx";
import { useApi } from "../hooks/useApi.js";

export default function Languages() {
  const [query, setQuery] = useState("");
  const { data, loading, error, reload } = useApi("/languages", []);
  const languages = useMemo(() => data?.items || data || [], [data]);
  const filtered = useMemo(
    () =>
      languages.filter((language) =>
        `${language.name} ${language.description} ${language.usage}`
          .toLocaleLowerCase("hy")
          .includes(query.toLocaleLowerCase("hy")),
      ),
    [languages, query],
  );

  return (
    <>
      <section className="page-hero page-hero-coral">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Տեխնոլոգիաների քարտեզ</p>
            <h1>Ծրագրավորման լեզուներ</h1>
            <p>
              Բացահայտիր լեզուների ծագումը, կիրառության ոլորտներն ու լավագույն
              գրքերը։
            </p>
          </div>
          <span className="page-hero-index">02</span>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <label className="filter-search">
              <Search size={19} />
              <span className="sr-only">Փնտրել լեզու</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Փնտրել լեզու…"
              />
            </label>
            <span>{filtered.length} լեզու</span>
          </div>
          {loading && <LoadingState />}
          {error && <ErrorState message={error} onRetry={reload} />}
          {!loading && !error && !filtered.length && (
            <EmptyState title="Լեզու չի գտնվել" />
          )}
          <div className="languages-grid languages-grid-page">
            {filtered.map((language) => (
              <LanguageCard key={language._id} language={language} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
