import { BookOpen, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark">
              <BookOpen size={22} />
            </span>
            <span>
              <strong>CodeShelf</strong>
              <small>ACADEMY LIBRARY</small>
            </span>
          </Link>
          <p>
            Մեկ վայրում հավաքված գիտելիք, փորձ և հայկական ծրագրավորման
            համայնք։
          </p>
        </div>

        <div>
          <h3>Բացահայտիր</h3>
          <div className="footer-links">
            <Link to="/books">Գրքեր</Link>
            <Link to="/teachers">Դասախոսներ</Link>
            <Link to="/languages">Լեզուներ</Link>
            <Link to="/favorites">Ընտրյալներ</Link>
          </div>
        </div>

        <div>
          <h3>Կապ</h3>
          <div className="footer-contact">
            <span>
              <MapPin size={17} /> Երևան, Հայաստան
            </span>
            <a href="tel:+37410123456">
              <Phone size={17} /> +374 10 12 34 56
            </a>
            <a href="mailto:hello@codeshelf.am">
              <Mail size={17} /> hello@codeshelf.am
            </a>
          </div>
        </div>

        <div>
          <h3>Հետևիր մեզ</h3>
          <div className="social-links">
            <a href="https://instagram.com" aria-label="Instagram">
              <Instagram size={19} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              <Facebook size={19} />
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} CodeShelf Academy</span>
        <span>Ստեղծված է սովորելու սիրով։</span>
      </div>
    </footer>
  );
}
