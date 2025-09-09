import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // user object or null

  // On mount, check localStorage for saved user
  useEffect(() => {
    const savedUser = localStorage.getItem("yogaUser");
    const loggedIn = localStorage.getItem("yogaLoggedIn");
    if (savedUser && loggedIn) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Login function
  const login = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("yogaUser"));

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem("yogaLoggedIn", "true");
      setUser(savedUser);
      return true;  // success
    } else {
      return false; // fail
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("yogaUser");
    localStorage.removeItem("yogaLoggedIn");
    setUser(null);
  };

  // Register function (for your sign-up flow)
  const register = (userData) => { 
    //console.log('userData',userData);
    // Add empty bookedClasses array to new users
    const newUser = { ...userData, bookedClasses: [] };
    localStorage.setItem("yogaUser", JSON.stringify(newUser));
    setUser(null); // Registered but not logged in yet
  };

  const bookClass = (classId) => {
    if (!user) return;

    // Avoid duplicates
    const updatedUser = {
      ...user,
      bookedClasses: [...(user.bookedClasses || []), classId],
    };

    localStorage.setItem("yogaUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, bookClass }}>
      {children}
    </AuthContext.Provider>
  );
}