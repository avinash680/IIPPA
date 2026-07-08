import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";;
import { useAuth } from "../../context/AuthContext";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoutMessage, setLogoutMessage] = useState("");
  const { isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    setLogoutMessage("✓ Logged out successfully!");
    setTimeout(() => {
      logout();
      setLogoutMessage("");
    }, 500);
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Membership", path: "/membership" },
    { name: "Programs", path: "/programs" },
    { name: "Resources", path: "/resources" },
    { name: "News & Events", path: "/news-events" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <img
              src="/src/assets/media/IIPPS.png"
              alt="Logo"
              className="w-14 h-14 object-contain"
            />

            <div className="hidden xl:block leading-tight">
              <h2 className="text-sm font-bold text-slate-800">
                INTERNATIONAL IP
              </h2>
              <h2 className="text-sm font-bold text-slate-800">
                PRACTITIONERS ASSOCIATION
              </h2>
              <p className="text-[11px] text-gray-500">
                Advancing IP Practice. Supporting Innovation.
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative text-[15px] font-medium transition duration-300 ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-700 hover:text-blue-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
{/* Auth Buttons */}
<div className="hidden lg:flex items-center gap-3 shrink-0">
  {isLoggedIn ? (
    <div className="flex items-center gap-3">
      {logoutMessage && (
        <span className="text-sm font-semibold text-green-600">{logoutMessage}</span>
      )}
      <button
        onClick={handleLogout}
        className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-red-700 hover:shadow-xl"
      >
        Logout
      </button>
    </div>
  ) : (
    <>
      <NavLink
        to="/login"
        className="rounded-full border border-blue-600 px-6 py-2.5 text-sm font-semibold text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white"
      >
        Login
      </NavLink>

      <NavLink
        to="/register"
        className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-xl"
      >
        Sign Up
      </NavLink>
    </>
  )}
</div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-700"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-screen border-t" : "max-h-0"
        }`}
      >
        <div className="bg-white px-5 py-5 space-y-4">

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block font-medium ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

         <div className="pt-4 space-y-3">
  {isLoggedIn ? (
    <div>
      {logoutMessage && (
        <p className="text-sm font-semibold text-green-600 text-center mb-2">{logoutMessage}</p>
      )}
      <button
        onClick={() => {
          handleLogout();
          setTimeout(() => setMenuOpen(false), 500);
        }}
        className="block w-full text-center rounded-full bg-red-600 py-3 font-semibold text-white hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  ) : (
    <>
      <NavLink
        to="/login"
        onClick={() => setMenuOpen(false)}
        className="block w-full text-center rounded-full border border-blue-600 py-3 font-semibold text-blue-600 hover:bg-blue-50"
      >
        Login
      </NavLink>

      <NavLink
        to="/register"
        onClick={() => setMenuOpen(false)}
        className="block w-full text-center rounded-full bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Sign Up
      </NavLink>
    </>
  )}

          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;