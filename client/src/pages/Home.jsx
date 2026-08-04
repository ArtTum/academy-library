import {
  ArrowRight,
  BookOpenText,
  Code2,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookCard, LanguageCard, TeacherCard } from "../components/Cards.jsx";
import { ErrorState, LoadingState } from "../components/StateView.jsx";
import api, { getErrorMessage } from "../services/api.js";

const highlights = [
  {
    icon: BookOpenText,
    number: "01",
    title: "Ընտրված գրքեր",
    text: "Հայերեն և օտարալեզու լավագույն նյութերը՝ սկսնակից մինչև փորձառու։",
    to: "/books",
    color: "coral",
  },
  {
    icon: GraduationCap,
    number: "02",
    title: "Փորձառու դասախոսներ",
    text: "Ծանոթացիր մասնագետների փորձին, ճանապարհին և իրական նախագծերին։",
    to: "/teachers",
    color: "green",
  },
  {
    icon: Code2,
    number: "03",
    title: "Լեզուներ ու ուղիներ",
    text: "Հասկացիր յուրաքանչյուր լեզվի պատմությունը, կիրառությունն ու ռեսուրսները։",
    to: "/languages",
    color: "gold",
  },
];

function getItems(response) {
  return response.data.items || response.data;
}

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [content, setContent] = useState({
    books: [],
    teachers: [],
    languages: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get("/books?limit=4&featured=true"),
      api.get("/teachers?limit=3&featured=true"),
      api.get("/languages?limit=4"),
    ])
      .then(([books, teachers, languages]) => {
        if (active) {
          setContent({
            books: getItems(books),
            teachers: getItems(teachers),
            languages: getItems(languages),
          });
        }
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <>
      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-label">
              <Sparkles size={16} />
              Քո տեխնոլոգիական աճի գրադարանը
            </div>
            <h1>
              Սովորիր ծրագրավորում՝
              <em> ճիշտ գրքերով </em>
              և փորձառու մարդկանցից։
            </h1>
            <p>
              Բացահայտիր ծրագրավորման լեզուներ, վստահելի գրքեր և մասնագետներ,
              որոնք կօգնեն քեզ հաջորդ քայլն անել։
            </p>
            <form className="hero-search" onSubmit={handleSearch}>
              <Search size={21} aria-hidden="true" />
              <label className="sr-only" htmlFor="home-search">
                Փնտրել
              </label>
              <input
                id="home-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Փնտրիր գիրք, լեզու կամ դասախոս…"
              />
              <button type="submit">Փնտրել</button>
            </form>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>Ա</span>
                <span>Ն</span>
                <span>Մ</span>
              </div>
              <span>
                <strong>500+ սովորող</strong> արդեն գտել է իր հաջորդ ռեսուրսը
              </span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Գիտելիքի քարտադարան">
            <div className="shelf-card shelf-card-back">
              <Code2 size={32} />
              <span>LEARN</span>
            </div>
            <div className="shelf-card shelf-card-middle">
              <GraduationCap size={32} />
              <span>BUILD</span>
            </div>
            <div className="shelf-card shelf-card-front">
              <span className="shelf-topline">ACADEMY GUIDE / 01</span>
              <BookOpenText size={54} />
              <h2>Գիտելիքը սկսվում է ճիշտ էջից։</h2>
              <div className="shelf-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="floating-note">
              <Sparkles size={17} />
              Սկսիր այսօր
            </div>
          </div>
        </div>
      </section>

      <section className="section highlights-section">
        <div className="container">
          <div className="highlights-grid">
            {highlights.map(({ icon: Icon, ...item }) => (
              <Link
                className={`highlight-card highlight-${item.color}`}
                to={item.to}
                key={item.title}
              >
                <span className="highlight-number">{item.number}</span>
                <span className="highlight-icon">
                  <Icon size={25} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <span className="text-link">
                  Բացահայտել <ArrowRight size={17} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}

      {!loading && !error && (
        <>
          <section className="section section-soft">
            <div className="container">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Ընթերցանության ընտրանի</p>
                  <h2>Գրքեր, որոնցից արժե սկսել</h2>
                </div>
                <Link className="text-link" to="/books">
                  Բոլոր գրքերը <ArrowRight size={18} />
                </Link>
              </div>
              <div className="books-grid">
                {content.books.map((book) => (
                  <BookCard key={book._id} book={book} />
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Սովորիր փորձից</p>
                  <h2>Ծանոթացիր մեր դասախոսներին</h2>
                </div>
                <Link className="text-link" to="/teachers">
                  Բոլոր դասախոսները <ArrowRight size={18} />
                </Link>
              </div>
              <div className="teachers-grid">
                {content.teachers.map((teacher) => (
                  <TeacherCard key={teacher._id} teacher={teacher} />
                ))}
              </div>
            </div>
          </section>

          <section className="section languages-showcase">
            <div className="container">
              <div className="section-heading section-heading-light">
                <div>
                  <p className="eyebrow">Ընտրիր ուղղություն</p>
                  <h2>Ո՞ր լեզվով ես ուզում ստեղծել։</h2>
                </div>
                <Link className="text-link" to="/languages">
                  Բոլոր լեզուները <ArrowRight size={18} />
                </Link>
              </div>
              <div className="languages-grid">
                {content.languages.map((language) => (
                  <LanguageCard key={language._id} language={language} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section className="section cta-section">
        <div className="container">
          <div className="cta-card">
            <div>
              <p className="eyebrow">Քո հաջորդ քայլը</p>
              <h2>Ընտրիր մեկ գիրք։ Սկսիր մեկ գլխից։</h2>
              <p>
                Մեծ արդյունքները կառուցվում են փոքր, հետևողական քայլերից։
              </p>
            </div>
            <Link className="button button-light" to="/books">
              Գտնել իմ գիրքը <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
