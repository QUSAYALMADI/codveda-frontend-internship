import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>Code<span className="brand-accent">Kids</span></span>
        </Link>
        <p>Small steps today. Big ideas tomorrow.</p>
        <span className="copyright">© {new Date().getFullYear()} CodeKids</span>
      </div>
    </footer>
  );
}