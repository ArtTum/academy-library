import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BookCard } from "../components/Cards.jsx";
import { ErrorState, LoadingState } from "../components/StateView.jsx";
import { useApi } from "../hooks/useApi.js";
import { assetUrl } from "../services/api.js";

export default function TeacherDetails() {
  const { id } = useParams();
  const { data: teacher, loading, error, reload } = useApi(`/teachers/${id}`);

  if (loading) return <LoadingState />;
  if (error || !teacher)
    return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <section className="detail-hero teacher-detail-hero">
        <div className="container">
          <Link className="back-link" to="/teachers">
            <ArrowLeft size={17} /> Բոլոր դասախոսները
          </Link>
          <div className="teacher-detail-grid">
            <div className="detail-image-frame">
              {teacher.image ? (
                <img src={assetUrl(teacher.image)} alt={teacher.name} />
              ) : (
                <div className="large-monogram">{teacher.name?.slice(0, 2)}</div>
              )}
            </div>
            <div className="teacher-detail-copy">
              <p className="eyebrow">{teacher.role || "Դասախոս"}</p>
              <h1>{teacher.name}</h1>
              <div className="detail-meta">
                {teacher.workplace && (
                  <span>
                    <BriefcaseBusiness size={18} /> {teacher.workplace}
                  </span>
                )}
                {teacher.experience && (
                  <span>
                    <Clock3 size={18} /> {teacher.experience}
                  </span>
                )}
              </div>
              <p className="lead">{teacher.bio}</p>
              <div className="tag-list tag-list-large">
                {teacher.languages?.map((language) => (
                  <span key={language}>{language}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-content-grid">
          <div>
            <p className="eyebrow">Մասնագիտական ճանապարհ</p>
            <h2>Փորձ և մոտեցում</h2>
            <p className="prose">{teacher.about || teacher.bio}</p>
          </div>
          <div>
            <p className="eyebrow">Ընտրված աշխատանքներ</p>
            <h2>Նախագծեր</h2>
            <div className="project-list">
              {teacher.projects?.length ? (
                teacher.projects.map((project) => (
                  <a
                    href={project.link}
                    key={project._id || project.title}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight size={19} />
                  </a>
                ))
              ) : (
                <p className="muted">Նախագծերը շուտով կավելացվեն։</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {teacher.books?.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Առաջարկված ընթերցանություն</p>
                <h2>{teacher.name}-ի գրքերը</h2>
              </div>
            </div>
            <div className="books-grid">
              {teacher.books.map((book) => (
                <BookCard book={book} key={book._id} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
