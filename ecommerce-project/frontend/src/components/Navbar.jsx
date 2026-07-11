import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const { getCartCount, token, logout } = useContext(ShopContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink = ({ isActive }) =>
    `text-sm tracking-wide transition-colors ${
      isActive ? "text-ink font-semibold" : "text-ink/60 hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <Link to="/" className="font-display text-2xl tracking-wide">
          NOVA
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={navLink} end>Home</NavLink>
          <NavLink to="/collection" className={navLink}>Shop</NavLink>
          <NavLink to="/about" className={navLink}>About</NavLink>
          <NavLink to="/contact" className={navLink}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-5">
          <Link to="/cart" className="relative text-sm">
            Cart
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-3 bg-clay text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {getCartCount()}
              </span>
            )}
          </Link>

          {token ? (
            <div className="hidden md:flex items-center gap-4 text-sm">
              <Link to="/orders" className="text-ink/60 hover:text-ink">Orders</Link>
              <button onClick={logout} className="text-ink/60 hover:text-ink">
                Log out
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:block text-sm text-ink/60 hover:text-ink">
              Log in
            </Link>
          )}

          <button
            className="md:hidden text-sm"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            Menu
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-1 px-6 pb-4 border-t border-line">
          <NavLink to="/" className={navLink} end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/collection" className={navLink} onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" className={navLink} onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" className={navLink} onClick={() => setMenuOpen(false)}>Contact</NavLink>
          {token ? (
            <>
              <NavLink to="/orders" className={navLink} onClick={() => setMenuOpen(false)}>Orders</NavLink>
              <button className="text-left text-sm text-ink/60 py-1" onClick={logout}>Log out</button>
            </>
          ) : (
            <NavLink to="/login" className={navLink} onClick={() => setMenuOpen(false)}>Log in</NavLink>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
