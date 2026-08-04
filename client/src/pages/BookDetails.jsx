import {
  ArrowDownToLine,
  ArrowLeft,
  BookMarked,
  Heart,
  MessageCircle,
  Send,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import RatingStars from "../components/RatingStars.jsx";
import { ErrorState, LoadingState } from "../components/StateView.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import api, {
  assetUrl,
  getErrorMessage,
} from "../services/api.js";

export default function BookDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [book, setBook] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [comment, setComment] = useState({ author: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  async function loadPage() {
    setLoading(true);
    setError("");
    try {
      const [bookResponse, commentsResponse] = await Promise.all([
        api.get(`/books/${id}`),
        api.get(`/comments/${id}`),
      ]);
      setBook(bookResponse.data);
      setComments(commentsResponse.data.items || commentsResponse.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPage();
    // loadPage only depends on the route id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleRating(value) {
    try {
      const { data } = await api.post(`/books/${id}/rate`, { value });
      setBook((current) => ({
        ...current,
        rating: data.rating,
        ratingsCount: data.ratingsCount,
      }));
      toast.success("Շնորհակալություն գնահատականի համար");
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    }
  }

  async function handleComment(event) {
    event.preventDefault();
    if (!comment.text.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.post("/comments", {
        bookId: id,
        author: comment.author.trim() || "Անանուն ընթերցող",
        text: comment.text.trim(),
      });
      setComments((current) => [data, ...current]);
      setComment({ author: "", text: "" });
      toast.success("Մեկնաբանությունն ավելացվեց");
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingState />;
  if (error || !book)
    return <ErrorState message={error} onRetry={loadPage} />;

  const languageName =
    typeof book.language === "object" ? book.language?.name : book.language;

  return (
    <>
      <section className="book-detail-section">
        <div className="container">
          <Link className="back-link" to="/books">
            <ArrowLeft size={17} /> Բոլոր գրքերը
          </Link>
          <div className="book-detail-grid">
            <div className="book-detail-cover-column">
              <div className="book-detail-cover">
                {book.image ? (
                  <img src={assetUrl(book.image)} alt={`${book.title} կազմ`} />
                ) : (
                  <div className="large-monogram">{book.title?.slice(0, 2)}</div>
                )}
              </div>
            </div>
            <div className="book-detail-copy">
              <div className="tag-list">
                <span>{languageName || "Ծրագրավորում"}</span>
                {book.level && <span>{book.level}</span>}
              </div>
              <h1>{book.title}</h1>
              <p className="book-detail-author">
                {book.author || "Հեղինակ չի նշված"}
              </p>
              <RatingStars
                value={book.rating}
                count={book.ratingsCount ?? book.ratings?.length ?? 0}
                size={19}
              />
              <p className="lead">{book.shortDescription}</p>
              <div className="book-actions">
                {book.downloadLink && (
                  <a
                    className="button"
                    href={assetUrl(book.downloadLink)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ArrowDownToLine size={18} /> Ներբեռնել / Կարդալ
                  </a>
                )}
                <button
                  className={`button button-outline ${
                    isFavorite(book._id) ? "is-favorite" : ""
                  }`}
                  type="button"
                  onClick={() => toggleFavorite(book)}
                >
                  <Heart size={18} />
                  {isFavorite(book._id) ? "Ընտրյալ է" : "Պահպանել"}
                </button>
              </div>
              {book.teacher && (
                <Link
                  className="book-teacher"
                  to={`/teachers/${book.teacher._id}`}
                >
                  <span className="small-avatar">
                    {book.teacher.image ? (
                      <img
                        src={assetUrl(book.teacher.image)}
                        alt={book.teacher.name}
                      />
                    ) : (
                      <UserRound size={20} />
                    )}
                  </span>
                  <span>
                    <small>Խորհուրդ է տալիս</small>
                    <strong>{book.teacher.name}</strong>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container book-info-grid">
          <article className="prose">
            <p className="eyebrow">Գրքի մասին</p>
            <h2>Ինչ կսովորես</h2>
            {book.description
              ?.split("\n")
              .filter(Boolean)
              .map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
          <aside className="chapters-card">
            <BookMarked size={25} />
            <h2>Հիմնական բաժիններ</h2>
            <ol>
              {(book.chapters?.length
                ? book.chapters
                : ["Հիմնական գաղափարներ", "Գործնական օրինակներ", "Նախագիծ"]
              ).map((chapter) => (
                <li key={chapter}>{chapter}</li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container rating-panel">
          <div>
            <p className="eyebrow">Կիսվիր կարծիքով</p>
            <h2>Օգտակա՞ր էր այս գիրքը</h2>
          </div>
          <RatingStars
            value={0}
            interactive
            onChange={handleRating}
            size={28}
          />
        </div>
      </section>

      <section className="section comments-section">
        <div className="container comments-layout">
          <div>
            <div className="section-heading">
              <div>
                <p className="eyebrow">Համայնքի կարծիքը</p>
                <h2>Մեկնաբանություններ</h2>
              </div>
              <span className="comment-count">
                <MessageCircle size={18} /> {comments.length}
              </span>
            </div>
            <div className="comments-list">
              {comments.length ? (
                comments.map((item) => (
                  <article className="comment-card" key={item._id}>
                    <span className="comment-avatar">
                      {item.author?.slice(0, 1).toUpperCase()}
                    </span>
                    <div>
                      <div className="comment-heading">
                        <strong>{item.author}</strong>
                        <time dateTime={item.createdAt}>
                          {new Intl.DateTimeFormat("hy-AM", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }).format(new Date(item.createdAt))}
                        </time>
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))
              ) : (
                <p className="muted">
                  Դեռ մեկնաբանություններ չկան։ Եղիր առաջինը։
                </p>
              )}
            </div>
          </div>

          <form className="comment-form" onSubmit={handleComment}>
            <p className="eyebrow">Ավելացնել կարծիք</p>
            <h3>Կիսվիր ընթերցողների հետ</h3>
            <label>
              Անուն
              <input
                value={comment.author}
                onChange={(event) =>
                  setComment((current) => ({
                    ...current,
                    author: event.target.value,
                  }))
                }
                maxLength={80}
                placeholder="Քո անունը"
              />
            </label>
            <label>
              Մեկնաբանություն
              <textarea
                value={comment.text}
                onChange={(event) =>
                  setComment((current) => ({
                    ...current,
                    text: event.target.value,
                  }))
                }
                maxLength={1000}
                rows={5}
                placeholder="Ի՞նչ տպավորություն թողեց գիրքը։"
                required
              />
            </label>
            <button className="button" type="submit" disabled={submitting}>
              <Send size={17} />
              {submitting ? "Ուղարկվում է…" : "Հրապարակել"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
