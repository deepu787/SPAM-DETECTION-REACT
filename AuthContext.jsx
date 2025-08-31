// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Load login state from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  // ✅ Login function
  const login = (email, password) => {
    // default admin
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("loggedInUser", JSON.stringify({ email }));
      setIsLoggedIn(true);
      navigate("/home");
      return;
    }

    // check registered users
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setIsLoggedIn(true);
      navigate("/home");
    } else {
      alert("Invalid email or password!");
    }
  };

  // ✅ Signup function
  const signup = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // check if already exists
    if (users.find((u) => u.email === email)) {
      alert("User already exists!");
      return;
    }

    // save new user
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    navigate("/");
  };

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
