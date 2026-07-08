import axios from "axios";
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config/Auth.api";

const AuthContext = createContext();

const client = axios.create({
  baseURL: API_URL,
});

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const normalizeToken = (token) => {
    if (!token || token === "null" || token === "undefined") {
      localStorage.removeItem("token");
      return null;
    }

    const trimmed = token.trim();
    if (trimmed.toLowerCase().startsWith("bearer ")) {
      return trimmed.slice(7).trim();
    }

    return trimmed;
  };

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const token = normalizeToken(localStorage.getItem("token"));
    return !!token;
  });

  useEffect(() => {
    const token = normalizeToken(localStorage.getItem("token"));
    setIsLoggedIn(!!token);

    // Listen for storage changes (e.g., logout in another tab)
    const handleStorageChange = () => {
      const updatedToken = normalizeToken(localStorage.getItem("token"));
      setIsLoggedIn(!!updatedToken);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Register
  const register = async ( username, email , password) => {
    try {
      const response = await client.post("/register", {
      
        username,
        email,
        password,
      });

      if (response.status === 201) {
        if (response.data?.token) {
          localStorage.setItem("token", response.data.token);
          setIsLoggedIn(true);
        }
        return response.data;
      }

      throw new Error("Registration failed");
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await client.post("/login", {
        email,
        password,
      });

      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);

        setIsLoggedIn(true);

        navigate("/");

        return response.data;
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);