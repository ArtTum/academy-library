import {
  BookOpenText,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  ImagePlus,
  LayoutDashboard,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import api, {
  assetUrl,
  getErrorMessage,
} from "../services/api.js";

const tabs = [
  { id: "overview", label: "Ակնարկ", icon: LayoutDashboard },
  { id: "books", label: "Գրքեր", icon: BookOpenText },
  { id: "teachers", label: "Դասախոսներ", icon: GraduationCap },
  { id: "languages", label: "Լեզուներ", icon: Code2 },
  { id: "resources", label: "Ռեսուրսներ", icon: FileText },
  { id: "comments", label: "Մեկնաբանություններ", icon: MessageSquareText },
];

const emptyForms = {
  books: {
    title: "",
    author: "",
    shortDescription: "",
    description: "",
    language: "",
    teacher: "",
    level: "Սկսնակ",
    image: "",
    downloadLink: "",
    chapters: "",
    featured: false,
  },
  teachers: {
    name: "",
    role: "Դասախոս",
    workplace: "",
    experience: "",
    bio: "",
    about: "",
    image: "",
    languages: "",
    projects: "",
    featured: false,
  },
  languages: {
    name: "",
    logo: "",
    color: "#e4674b",
    description: "",
    origin: "",
    usage: "",
    level: "Սկսնակ — առաջադեմ",
  },
  resources: {
    title: "",
    description: "",
    link: "",
    type: "article",
    language: "",
  },
};

function listFrom(data) {
  return data?.items || data || [];
}

function valueId(value) {
  return typeof value === "object" ? value?._id : value || "";
}

function prepareForm(type, item) {
  if (!item) return { ...emptyForms[type] };
  if (type === "books") {
    return {
      ...emptyForms.books,
      ...item,
      language: valueId(item.language),
      teacher: valueId(item.teacher),
      chapters: item.chapters?.join("\n") || "",
    };
  }
  if (type === "teachers") {
    return {
      ...emptyForms.teachers,
      ...item,
      languages: item.languages?.join(", ") || "",
      projects:
        item.projects
          ?.map((project) => `${project.title} | ${project.link || ""}`)
          .join("\n") || "",
    };
  }
  if (type === "resources") {
    return {
      ...emptyForms.resources,
      ...item,
      language: valueId(item.language),
    };
  }
  return { ...emptyForms[type], ...item };
}

function serializeForm(type, form) {
  if (type === "books") {
    return {
      ...form,
      teacher: form.teacher || null,
      chapters: form.chapters
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };
  }
  if (type === "teachers") {
    return {
      ...form,
      languages: form.languages
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      projects: form.projects
        .split("\n")
        .map((row) => {
          const [title, link] = row.split("|");
          return { title: title?.trim(), link: link?.trim() };
        })
        .filter((project) => project.title),
    };
  }
  if (type === "resources") {
    return {
      ...form,
      language: form.language || null,
    };
  }
  return form;
}

function entityTitle(type) {
  return {
    books: "գիրք",
    teachers: "դասախոս",
    languages: "լեզու",
    resources: "ռեսուրս",
  }[type];
}

function UploadField({ value, onChange, label = "Նկար" }) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    setUploading(true);
    try {
      const { data } = await api.post("/uploads/images", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onChange(data.url);
      toast.success("Նկարը վերբեռնվեց");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="admin-upload-field">
      <label>{label}</label>
      <div className="upload-control">
        <div className="upload-preview">
          {value ? (
            <img src={assetUrl(value)} alt="" />
          ) : (
            <ImagePlus size={24} />
          )}
        </div>
        <div>
          <label className="button button-outline button-small">
            <Upload size={16} />
            {uploading ? "Վերբեռնվում է…" : "Ընտրել ֆայլ"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleUpload}
              disabled={uploading}
              hidden
            />
          </label>
          <small>JPG, PNG կամ WebP, առավելագույնը 5MB</small>
        </div>
      </div>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Կամ տեղադրիր նկարի URL-ը"
      />
    </div>
  );
}

function EntityForm({
  type,
  form,
  setForm,
  languages,
  teachers,
  onSubmit,
  onClose,
  saving,
  editing,
}) {
  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="admin-modal-backdrop" role="presentation">
      <div
        className="admin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="entity-form-title"
      >
        <div className="admin-modal-head">
          <div>
            <p className="eyebrow">Բովանդակության կառավարում</p>
            <h2 id="entity-form-title">
              {editing ? "Խմբագրել" : "Ավելացնել"} {entityTitle(type)}
            </h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Փակել"
          >
            <X size={20} />
          </button>
        </div>

        <form className="admin-form" onSubmit={onSubmit}>
          {type === "books" && (
            <>
              <div className="form-grid">
                <label>
                  Վերնագիր *
                  <input
                    value={form.title}
                    onChange={(event) => update("title", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Հեղինակ *
                  <input
                    value={form.author}
                    onChange={(event) => update("author", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Լեզու *
                  <select
                    value={form.language}
                    onChange={(event) => update("language", event.target.value)}
                    required
                  >
                    <option value="">Ընտրել լեզուն</option>
                    {languages.map((language) => (
                      <option key={language._id} value={language._id}>
                        {language.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Դասախոս
                  <select
                    value={form.teacher}
                    onChange={(event) => update("teacher", event.target.value)}
                  >
                    <option value="">Չնշված</option>
                    {teachers.map((teacher) => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Մակարդակ
                  <select
                    value={form.level}
                    onChange={(event) => update("level", event.target.value)}
                  >
                    <option>Սկսնակ</option>
                    <option>Միջին</option>
                    <option>Առաջադեմ</option>
                  </select>
                </label>
                <label>
                  Ներբեռնման հղում
                  <input
                    type="url"
                    value={form.downloadLink}
                    onChange={(event) =>
                      update("downloadLink", event.target.value)
                    }
                    placeholder="https://…"
                  />
                </label>
              </div>
              <label>
                Կարճ նկարագրություն *
                <textarea
                  value={form.shortDescription}
                  onChange={(event) =>
                    update("shortDescription", event.target.value)
                  }
                  rows={2}
                  maxLength={240}
                  required
                />
              </label>
              <label>
                Լրիվ նկարագրություն *
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                  rows={6}
                  required
                />
              </label>
              <label>
                Գլուխներ՝ մեկ տողով մեկ բաժին
                <textarea
                  value={form.chapters}
                  onChange={(event) => update("chapters", event.target.value)}
                  rows={4}
                />
              </label>
              <UploadField
                value={form.image}
                onChange={(value) => update("image", value)}
                label="Գրքի կազմ"
              />
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => update("featured", event.target.checked)}
                />
                Ցուցադրել գլխավոր էջում
              </label>
            </>
          )}

          {type === "teachers" && (
            <>
              <div className="form-grid">
                <label>
                  Անուն, ազգանուն *
                  <input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Դեր
                  <input
                    value={form.role}
                    onChange={(event) => update("role", event.target.value)}
                  />
                </label>
                <label>
                  Աշխատավայր
                  <input
                    value={form.workplace}
                    onChange={(event) =>
                      update("workplace", event.target.value)
                    }
                  />
                </label>
                <label>
                  Փորձ
                  <input
                    value={form.experience}
                    onChange={(event) =>
                      update("experience", event.target.value)
                    }
                    placeholder="Օր․ 8+ տարի"
                  />
                </label>
              </div>
              <label>
                Կարճ կենսագրություն *
                <textarea
                  value={form.bio}
                  onChange={(event) => update("bio", event.target.value)}
                  rows={3}
                  required
                />
              </label>
              <label>
                Մասնագիտական պատմություն
                <textarea
                  value={form.about}
                  onChange={(event) => update("about", event.target.value)}
                  rows={5}
                />
              </label>
              <label>
                Լեզուներ՝ ստորակետով
                <input
                  value={form.languages}
                  onChange={(event) => update("languages", event.target.value)}
                  placeholder="JavaScript, React, Node.js"
                />
              </label>
              <label>
                Նախագծեր՝ «Անուն | URL», մեկ տողով մեկ նախագիծ
                <textarea
                  value={form.projects}
                  onChange={(event) => update("projects", event.target.value)}
                  rows={4}
                />
              </label>
              <UploadField
                value={form.image}
                onChange={(value) => update("image", value)}
                label="Դասախոսի լուսանկար"
              />
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) => update("featured", event.target.checked)}
                />
                Ցուցադրել գլխավոր էջում
              </label>
            </>
          )}

          {type === "languages" && (
            <>
              <div className="form-grid">
                <label>
                  Անվանում *
                  <input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Կարճ նշան
                  <input
                    value={form.logo}
                    onChange={(event) => update("logo", event.target.value)}
                    maxLength={4}
                    placeholder="JS"
                  />
                </label>
                <label>
                  Բրենդային գույն
                  <input
                    type="color"
                    value={form.color}
                    onChange={(event) => update("color", event.target.value)}
                  />
                </label>
                <label>
                  Ծագում
                  <input
                    value={form.origin}
                    onChange={(event) => update("origin", event.target.value)}
                  />
                </label>
                <label>
                  Կիրառություն
                  <input
                    value={form.usage}
                    onChange={(event) => update("usage", event.target.value)}
                  />
                </label>
                <label>
                  Մակարդակ
                  <input
                    value={form.level}
                    onChange={(event) => update("level", event.target.value)}
                  />
                </label>
              </div>
              <label>
                Նկարագրություն *
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                  rows={5}
                  required
                />
              </label>
            </>
          )}

          {type === "resources" && (
            <>
              <div className="form-grid">
                <label>
                  Վերնագիր *
                  <input
                    value={form.title}
                    onChange={(event) => update("title", event.target.value)}
                    required
                  />
                </label>
                <label>
                  Տեսակ *
                  <select
                    value={form.type}
                    onChange={(event) => update("type", event.target.value)}
                  >
                    <option value="article">Հոդված</option>
                    <option value="video">Տեսանյութ</option>
                    <option value="documentation">Փաստաթուղթ</option>
                  </select>
                </label>
                <label>
                  Լեզու
                  <select
                    value={form.language}
                    onChange={(event) => update("language", event.target.value)}
                  >
                    <option value="">Ընդհանուր</option>
                    {languages.map((language) => (
                      <option key={language._id} value={language._id}>
                        {language.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Հղում *
                  <input
                    type="url"
                    value={form.link}
                    onChange={(event) => update("link", event.target.value)}
                    required
                  />
                </label>
              </div>
              <label>
                Նկարագրություն
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                  rows={4}
                />
              </label>
            </>
          )}

          <div className="admin-form-actions">
            <button
              className="button button-outline"
              type="button"
              onClick={onClose}
            >
              Չեղարկել
            </button>
            <button className="button" type="submit" disabled={saving}>
              {saving ? "Պահպանվում է…" : "Պահպանել"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ItemIdentity({ type, item }) {
  if (type === "books") {
    return (
      <>
        <span className="admin-table-thumb">
          {item.image ? (
            <img src={assetUrl(item.image)} alt="" />
          ) : (
            <BookOpenText size={19} />
          )}
        </span>
        <span>
          <strong>{item.title}</strong>
          <small>{item.author}</small>
        </span>
      </>
    );
  }
  if (type === "teachers") {
    return (
      <>
        <span className="admin-table-thumb admin-table-avatar">
          {item.image ? (
            <img src={assetUrl(item.image)} alt="" />
          ) : (
            item.name?.slice(0, 1)
          )}
        </span>
        <span>
          <strong>{item.name}</strong>
          <small>{item.role}</small>
        </span>
      </>
    );
  }
  if (type === "languages") {
    return (
      <>
        <span
          className="admin-language-dot"
          style={{ background: item.color }}
        >
          {item.logo || item.name?.slice(0, 2)}
        </span>
        <span>
          <strong>{item.name}</strong>
          <small>{item.origin}</small>
        </span>
      </>
    );
  }
  return (
    <span>
      <strong>{item.title}</strong>
      <small>{item.type}</small>
    </span>
  );
}

export default function AdminDashboard() {
  const { admin } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [content, setContent] = useState({
    books: [],
    teachers: [],
    languages: [],
    resources: [],
    comments: [],
  });
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  async function loadContent() {
    setLoading(true);
    try {
      const [books, teachers, languages, resources, comments] =
        await Promise.all([
          api.get("/books"),
          api.get("/teachers"),
          api.get("/languages"),
          api.get("/resources"),
          api.get("/comments"),
        ]);
      setContent({
        books: listFrom(books.data),
        teachers: listFrom(teachers.data),
        languages: listFrom(languages.data),
        resources: listFrom(resources.data),
        comments: listFrom(comments.data),
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadContent();
  }, []);

  const activeItems = useMemo(
    () => content[activeTab] || [],
    [activeTab, content],
  );
  const filteredItems = useMemo(() => {
    const needle = query.toLocaleLowerCase("hy");
    return activeItems.filter((item) =>
      JSON.stringify(item).toLocaleLowerCase("hy").includes(needle),
    );
  }, [activeItems, query]);

  function openForm(type, item = null) {
    setModal({ type, item });
    setForm(prepareForm(type, item));
  }

  async function handleSave(event) {
    event.preventDefault();
    const { type, item } = modal;
    setSaving(true);
    try {
      const payload = serializeForm(type, form);
      if (item) await api.put(`/${type}/${item._id}`, payload);
      else await api.post(`/${type}`, payload);
      toast.success(`${item ? "Փոփոխությունը" : "Նոր գրառումը"} պահպանվեց`);
      setModal(null);
      await loadContent();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(type, item) {
    const label =
      item.title || item.name || item.author || "այս գրառումը";
    if (!window.confirm(`Վստա՞հ ես, որ ուզում ես ջնջել «${label}»-ը։`)) return;
    try {
      await api.delete(`/${type}/${item._id}`);
      setContent((current) => ({
        ...current,
        [type]: current[type].filter((entry) => entry._id !== item._id),
      }));
      toast.success("Գրառումը ջնջվեց");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  const stats = [
    {
      label: "Գրքեր",
      value: content.books.length,
      icon: BookOpenText,
      color: "coral",
    },
    {
      label: "Դասախոսներ",
      value: content.teachers.length,
      icon: GraduationCap,
      color: "green",
    },
    {
      label: "Լեզուներ",
      value: content.languages.length,
      icon: Code2,
      color: "gold",
    },
    {
      label: "Մեկնաբանություններ",
      value: content.comments.length,
      icon: MessageSquareText,
      color: "blue",
    },
  ];

  return (
    <section className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <p className="eyebrow">Կառավարման վահանակ</p>
          <h2>CodeShelf</h2>
        </div>
        <nav aria-label="Ադմին բաժիններ">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={activeTab === id ? "active" : ""}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setQuery("");
              }}
            >
              <Icon size={18} />
              {label}
              {id !== "overview" && <span>{content[id]?.length || 0}</span>}
            </button>
          ))}
        </nav>
        <div className="admin-profile">
          <span>{admin?.email?.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>Ադմին</strong>
            <small>{admin?.email}</small>
          </div>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <div>
            <p className="eyebrow">
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </p>
            <h1>
              {activeTab === "overview"
                ? "Բարի վերադարձ"
                : "Բովանդակության կառավարում"}
            </h1>
          </div>
          {activeTab !== "overview" && activeTab !== "comments" && (
            <button
              className="button"
              type="button"
              onClick={() => openForm(activeTab)}
            >
              <Plus size={18} /> Ավելացնել
            </button>
          )}
        </header>

        {loading ? (
          <div className="admin-loading">Բեռնում ենք տվյալները…</div>
        ) : activeTab === "overview" ? (
          <>
            <div className="admin-stats">
              {stats.map(({ icon: Icon, ...stat }) => (
                <article className={`admin-stat stat-${stat.color}`} key={stat.label}>
                  <span>
                    <Icon size={22} />
                  </span>
                  <div>
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="admin-overview-grid">
              <article className="admin-panel">
                <div className="admin-panel-head">
                  <div>
                    <p className="eyebrow">Վերջին տվյալները</p>
                    <h2>Նոր ավելացված գրքեր</h2>
                  </div>
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => setActiveTab("books")}
                  >
                    Բոլորը
                  </button>
                </div>
                <div className="admin-compact-list">
                  {content.books.slice(0, 5).map((book) => (
                    <div key={book._id}>
                      <ItemIdentity type="books" item={book} />
                      <span>{book.rating?.toFixed?.(1) || "0.0"} ★</span>
                    </div>
                  ))}
                </div>
              </article>
              <article className="admin-panel admin-welcome-panel">
                <span>
                  <LayoutDashboard size={25} />
                </span>
                <h2>Ամեն ինչ մեկ վայրում</h2>
                <p>
                  Կառավարիր գրքերը, դասախոսներին, լեզուներն ու համայնքի
                  մեկնաբանությունները։
                </p>
                <button
                  className="button button-light"
                  type="button"
                  onClick={() => openForm("books")}
                >
                  <Plus size={17} /> Ավելացնել գիրք
                </button>
              </article>
            </div>
          </>
        ) : (
          <article className="admin-panel">
            <div className="admin-toolbar">
              <label className="filter-search">
                <Search size={18} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Փնտրել ցանկում…"
                />
              </label>
              <span>{filteredItems.length} գրառում</span>
            </div>

            {activeTab === "comments" ? (
              <div className="admin-comments-list">
                {filteredItems.map((comment) => (
                  <div key={comment._id}>
                    <span className="comment-avatar">
                      {comment.author?.slice(0, 1).toUpperCase()}
                    </span>
                    <div>
                      <strong>{comment.author}</strong>
                      <small>
                        {comment.bookId?.title ||
                          comment.resourceId?.title ||
                          "Անհայտ նյութ"}
                      </small>
                      <p>{comment.text}</p>
                    </div>
                    <button
                      className="icon-button icon-danger"
                      type="button"
                      onClick={() => handleDelete("comments", comment)}
                      aria-label="Ջնջել մեկնաբանությունը"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Անվանում</th>
                      <th>Տեղեկություն</th>
                      <th>Թարմացվել է</th>
                      <th aria-label="Գործողություններ" />
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <div className="admin-item-identity">
                            <ItemIdentity type={activeTab} item={item} />
                          </div>
                        </td>
                        <td>
                          {activeTab === "books" &&
                            (item.language?.name || "Չնշված")}
                          {activeTab === "teachers" &&
                            (item.workplace || "Չնշված")}
                          {activeTab === "languages" &&
                            `${item.booksCount || 0} գիրք`}
                          {activeTab === "resources" && (
                            <a href={item.link} target="_blank" rel="noreferrer">
                              Բացել <ExternalLink size={14} />
                            </a>
                          )}
                        </td>
                        <td>
                          {new Intl.DateTimeFormat("hy-AM").format(
                            new Date(item.updatedAt || item.createdAt || Date.now()),
                          )}
                        </td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              className="icon-button"
                              type="button"
                              onClick={() => openForm(activeTab, item)}
                              aria-label="Խմբագրել"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              className="icon-button icon-danger"
                              type="button"
                              onClick={() => handleDelete(activeTab, item)}
                              aria-label="Ջնջել"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>
        )}
      </div>

      {modal && (
        <EntityForm
          type={modal.type}
          form={form}
          setForm={setForm}
          languages={content.languages}
          teachers={content.teachers}
          onSubmit={handleSave}
          onClose={() => setModal(null)}
          saving={saving}
          editing={Boolean(modal.item)}
        />
      )}
    </section>
  );
}
