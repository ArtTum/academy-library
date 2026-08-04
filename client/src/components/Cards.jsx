import { ArrowUpRight, BriefcaseBusiness, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { assetUrl } from "../services/api.js";
import RatingStars from "./RatingStars.jsx";

function FallbackArtwork({ label, variant = "book" }) {
  return (
    <div className={`fallback-artwork fallback-${variant}`} aria-hidden="true">
      <span>{label?.slice(0, 2).toUpperCase() || "CS"}</span>
    </div>
  );
}

export function BookCard({ book }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const languageName =
    typeof book.language === "object" ? book.language?.name : book.language;

  return (
    <article className="book-card">
      <Link className="book-cover-wrap" to={`/books/${book._id}`}>
        {book.image ? (
          <img
            className="book-cover"
            src={assetUrl(book.image)}
            alt={`${book.title} գրքի կազմը`}
            loading="lazy"
          />
        ) : (
          <FallbackArtwork label={book.title} />
        )}
        <span className="card-kicker">{languageName || "Ծրագրավորում"}</span>
      </Link>
      <button
        className={`favorite-button ${isFavorite(book._id) ? "active" : ""}`}
        type="button"
        onClick={() => toggleFavorite(book)}
        aria-label={
          isFavorite(book._id)
            ? "Հեռացնել ընտրյալներից"
            : "Ավելացնել ընտրյալների մեջ"
        }
      >
        <Heart size={18} />
      </button>
      <div className="book-card-body">
        <p className="book-author">{book.author || "CodeShelf հրատարակություն"}</p>
        <h3>
          <Link to={`/books/${book._id}`}>{book.title}</Link>
        </h3>
        <p className="clamp-2">
          {book.shortDescription || book.description || "Գրքի նկարագրություն"}
        </p>
        <div className="card-footer-row">
          <RatingStars
            value={book.rating}
            count={book.ratingsCount ?? book.ratings?.length ?? 0}
            size={15}
          />
          <Link
            className="round-link"
            to={`/books/${book._id}`}
            aria-label={`Դիտել ${book.title}`}
          >
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TeacherCard({ teacher }) {
  return (
    <article className="teacher-card">
      <Link className="teacher-image-wrap" to={`/teachers/${teacher._id}`}>
        {teacher.image ? (
          <img
            src={assetUrl(teacher.image)}
            alt={teacher.name}
            loading="lazy"
          />
        ) : (
          <FallbackArtwork label={teacher.name} variant="person" />
        )}
        <span className="image-arrow">
          <ArrowUpRight size={20} />
        </span>
      </Link>
      <div className="teacher-card-body">
        <p className="eyebrow">{teacher.role || "Դասախոս"}</p>
        <h3>
          <Link to={`/teachers/${teacher._id}`}>{teacher.name}</Link>
        </h3>
        {teacher.workplace && (
          <p className="workplace">
            <BriefcaseBusiness size={15} />
            {teacher.workplace}
          </p>
        )}
        <div className="tag-list">
          {teacher.languages?.slice(0, 4).map((language) => (
            <span key={language}>{language}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function LanguageCard({ language }) {
  return (
    <Link
      className="language-card"
      to={`/languages/${language._id}`}
      style={{ "--language-color": language.color || "#e4674b" }}
    >
      <span className="language-monogram">
        {language.logo || language.name?.slice(0, 2)}
      </span>
      <div>
        <p className="eyebrow">Ծրագրավորման լեզու</p>
        <h3>{language.name}</h3>
        <p className="clamp-2">{language.description}</p>
      </div>
      <span className="round-link">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
