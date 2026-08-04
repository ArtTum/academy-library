import { BookOpen, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(form);
      toast.success("Բարի վերադարձ");
      navigate(location.state?.from || "/admin", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, "Սխալ email կամ գաղտնաբառ։"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="login-section">
      <div className="login-art">
        <div className="login-art-content">
          <span className="brand-mark brand-mark-large">
            <BookOpen size={28} />
          </span>
          <p className="eyebrow">CodeShelf Administration</p>
          <h1>Գիտելիքը լավ կառավարում է պահանջում։</h1>
          <p>
            Ավելացրու նոր գրքեր, թարմացրու տվյալները և պահպանիր համայնքի
            բովանդակության որակը։
          </p>
        </div>
      </div>
      <div className="login-panel">
        <form className="login-form" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">Պաշտպանված տարածք</p>
            <h2>Ադմինի մուտք</h2>
            <p>Մուտքագրիր կառավարման տվյալները։</p>
          </div>
          <label>
            Էլ․ հասցե
            <span className="input-with-icon">
              <Mail size={18} />
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                placeholder="admin@codeshelf.am"
                autoComplete="email"
                required
              />
            </span>
          </label>
          <label>
            Գաղտնաբառ
            <span className="input-with-icon">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                placeholder="Առնվազն 8 նիշ"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Թաքցնել գաղտնաբառը" : "Ցույց տալ գաղտնաբառը"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>
          <button className="button button-full" type="submit" disabled={submitting}>
            {submitting ? "Մուտք ենք գործում…" : "Մուտք գործել"}
          </button>
          <p className="login-note">
            Մուտքը նախատեսված է միայն հաստատված ադմինների համար։
          </p>
        </form>
      </div>
    </section>
  );
}
