import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { TeacherCard } from "../components/Cards.jsx";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StateView.jsx";
import { useApi } from "../hooks/useApi.js";

export default function Teachers() {
  const [query, setQuery] = useState("");
  const { data, loading, error, reload } = useApi("/teachers", []);
  const teachers = useMemo(() => data?.items || data || [], [data]);
  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase("hy");
    return teachers.filter((teacher) =>
      [teacher.name, teacher.role, teacher.workplace, ...(teacher.languages || [])]
        .join(" ")
        .toLocaleLowerCase("hy")
        .includes(normalized),
    );
  }, [teachers, query]);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow">Մարդիկ, որոնք կիսվում են փորձով</p>
            <h1>Մեր դասախոսները</h1>
            <p>
              Ծանոթացիր մասնագետների փորձին, տեխնոլոգիաներին և իրական
              նախագծերին։
            </p>
          </div>
          <span className="page-hero-index">01</span>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <label className="filter-search">
              <Search size={19} />
              <span className="sr-only">Փնտրել դասախոս</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Փնտրել անունով կամ լեզվով…"
              />
            </label>
            <span>{filtered.length} դասախոս</span>
          </div>
          {loading && <LoadingState />}
          {error && <ErrorState message={error} onRetry={reload} />}
          {!loading && !error && !filtered.length && (
            <EmptyState
              title="Դասախոս չի գտնվել"
              description="Փորձիր փոխել որոնման բառը։"
            />
          )}
          <div className="teachers-grid teachers-grid-wide">
            {filtered.map((teacher) => (
              <TeacherCard key={teacher._id} teacher={teacher} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
