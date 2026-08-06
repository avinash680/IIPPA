
import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/media/GIPPA.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { isLoggedIn, logout, user } = useAuth();
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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

  // Tries common field names your backend might use for the logged-in user's name
  const firstName =
    user?.firstName ||
    user?.first_name ||
    user?.name?.split(" ")[0] ||
    user?.username ||
    user?.email?.split("@")[0] ||
    "Account";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo"
              className="w-14 h-14 object-contain"
            />
            <div className="hidden xl:block leading-tight">
              <h2 className="text-sm font-bold text-slate-800">
                Global IP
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
                    isActive ? "text-[#0f2d5c]" : "text-gray-700 hover:text-[#0f2d5c]"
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
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition-all duration-300 hover:border-[#0f2d5c] hover:text-[#0f2d5c]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f2d5c] text-xs font-bold text-white">
                    {firstName.charAt(0).toUpperCase()}
                  </span>
                  <span>{firstName}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                    <NavLink
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                    >
                      <User size={16} />
                      My Profile
                    </NavLink>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="rounded-full border border-[#0f2d5c] px-6 py-2.5 text-sm font-semibold text-[#0f2d5c] transition-all duration-300 hover:bg-[#0f2d5c] hover:text-white"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-full bg-[#d4a02d] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#b5891d] hover:shadow-xl"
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
                `block font-medium ${isActive ? "text-blue-600" : "text-gray-700"}`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="pt-4 space-y-3">
            {isLoggedIn ? (
              <div className="rounded-xl border border-gray-100 p-3">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {firstName.charAt(0).toUpperCase()}
                  </span>
                  <span className="font-semibold text-gray-800">{firstName}</span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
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