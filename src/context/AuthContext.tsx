// src/context/AuthContext.tsx
"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import jwt from 'jsonwebtoken';

interface User {
  userId: number;
  email: string;
  name: string;
}

interface DecodedToken extends User {
  exp: number;
}

export interface AuthContextProps {
  isLoggedIn: boolean;
  user: User | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextProps>({
  isLoggedIn: false,
  user: null,
  login: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const checkTokenExpiration = () => {
    const token = localStorage.getItem('token');
    if (token) {
      const decodedToken = jwt.decode(token) as DecodedToken | null;
      if (decodedToken && decodedToken.exp) {
        const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
        if (decodedToken.exp < currentTime) {
          // Token expired
          logout();
          return;
        }
        // Token is valid
        setIsLoggedIn(true);
        setUser(decodedToken);
      } else {
        // Token is invalid
        logout();
      }
    } else {
      // No token found
      logout();
    }
  };

  
  useEffect(() => {
    // Check token on mount
    checkTokenExpiration();

    // Set up token check interval
    const intervalId = setInterval(checkTokenExpiration, 30 * 1000); // Check every 30 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    const decodedToken = jwt.decode(token) as DecodedToken;
    setIsLoggedIn(true);
    setUser(decodedToken);
    console.log(decodedToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};