import {
  BookOpen,
  Heart,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

const navItems = [
  { to: "/", label: "Գլխավոր", end: true },
  { to: "/teachers", label: "Դասախոսներ" },
  { to: "/languages", label: "Լեզուներ" },
  { to: "/books", label: "Գրքեր" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { count } = useFavorites();
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label="CodeShelf Academy գլխավոր էջ">
          <span className="brand-mark" aria-hidden="true">
            <BookOpen size={22} strokeWidth={2.4} />
          </span>
          <span>
            <strong>CodeShelf</strong>
            <small>ACADEMY LIBRARY</small>
          </span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Փակել մենյուն" : "Բացել մենյուն"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Հիմնական">
          <div className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `favorite-link ${isActive ? "active" : ""}`
              }
              aria-label={`Ընտրյալներ՝ ${count} գիրք`}
            >
              <Heart size={18} />
              <span>Ընտրյալներ</span>
              {count > 0 && <b>{count}</b>}
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink className="button button-small button-cream" to="/admin">
                  <ShieldCheck size={17} />
                  Կառավարում
                </NavLink>
                <button
                  className="icon-button"
                  type="button"
                  onClick={logout}
                  aria-label="Դուրս գալ"
                  title="Դուրս գալ"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <NavLink className="button button-small button-cream" to="/login">
                Մուտք
              </NavLink>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
