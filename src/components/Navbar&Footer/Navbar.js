import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import gambar from "../../Asset/Logo.png";
import "./css/Navbar.css";

function Navbar() {
  const [params] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(params.get("q") || "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {} // mode privat: tema tetap berganti, hanya tidak diingat
    setTheme(next);
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    // kata kunci di URL: hasil tetap ada saat di-refresh atau link dibagikan
    navigate(`/search-results?q=${encodeURIComponent(q)}`);
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev); // contoh jika pakai React state
  };

  return (
    <div className="navbar">
      <div className="navbar-top">
        <div className="navbar-logo">
          <Link to="/">
            <img src={gambar} alt="Logo Pasar Lokal" className="logo-image" />
          </Link>
        </div>
        <div
          className={`menu-toggle ${menuOpen ? "open" : "close"}`}
          onClick={toggleMenu}
        >
          <i className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`}></i>
        </div>
      </div>

      <ul className={menuOpen ? "active" : ""}>
        <li>
          <Link to="/">
            <i className="bx bx-home icon"></i> Beranda
          </Link>
        </li>
        <li>
          <Link to="/Daftar">
            <i className="bx bx-store icon"></i> Daftar Pasar
          </Link>
        </li>
        <li>
          <Link to="/FAQ">
            <i className="bx bx-comment-detail"></i> FAQ Pasar
          </Link>
        </li>
        <li>
          <Link to="/kontak">
            <i className="bx bx-phone icon"></i> Kontak
          </Link>
        </li>
      </ul>

      <form className="navbar-search" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Cari pasar..."
          value={searchQuery}
          onChange={handleSearch}
        />
        <button type="submit">Cari</button>
      </form>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
        title={theme === "dark" ? "Mode terang" : "Mode gelap"}
      >
        <i className={`bx ${theme === "dark" ? "bx-sun" : "bx-moon"}`}></i>
      </button>
    </div>
  );
}

export default Navbar;
