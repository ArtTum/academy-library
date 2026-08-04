import { ArrowLeft, CalendarDays, MapPin, Wrench } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BookCard } from "../components/Cards.jsx";
import { ErrorState, LoadingState } from "../components/StateView.jsx";
import { useApi } from "../hooks/useApi.js";

export default function LanguageDetails() {
  const { id } = useParams();
  const { data: language, loading, error, reload } = useApi(`/languages/${id}`);

  if (loading) return <LoadingState />;
  if (error || !language)
    return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <section
        className="language-detail-hero"
        style={{ "--language-color": language.color || "#e4674b" }}
      >
        <div className="container">
          <Link className="back-link back-link-light" to="/languages">
            <ArrowLeft size={17} /> Բոլոր լեզուները
          </Link>
          <div className="language-title-row">
            <span className="language-hero-monogram">
              {language.logo || language.name?.slice(0, 2)}
            </span>
            <div>
              <p className="eyebrow">Ծրագրավորման լեզու</p>
              <h1>{language.name}</h1>
              <p>{language.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container language-detail-layout">
          <aside className="language-facts">
            <p className="eyebrow">Համառոտ տեղեկություն</p>
            <div className="fact-item">
              <CalendarDays size={20} />
              <div>
                <strong>Ծագում</strong>
                <span>{language.origin || "Տվյալը շուտով"}</span>
              </div>
            </div>
            <div className="fact-item">
              <MapPin size={20} />
              <div>
                <strong>Կիրառություն</strong>
                <span>{language.usage || "Բազմաթիվ ոլորտներում"}</span>
              </div>
            </div>
            <div className="fact-item">
              <Wrench size={20} />
              <div>
                <strong>Մակարդակ</strong>
                <span>{language.level || "Սկսնակ — առաջադեմ"}</span>
              </div>
            </div>
          </aside>
          <div>
            <div className="section-heading">
              <div>
                <p className="eyebrow">Սովորիր ճիշտ աղբյուրից</p>
                <h2>{language.name} գրքեր</h2>
              </div>
            </div>
            {language.books?.length ? (
              <div className="books-grid books-grid-compact">
                {language.books.map((book) => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>
            ) : (
              <p className="muted">Այս լեզվի գրքերը շուտով կավելացվեն։</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
