export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const logout = () => {
  localStorage.removeItem('token');
};

// utils/auth.ts

export const checkToken = (): boolean => {
const token = localStorage.getItem('token');
return !!token; // Double negation to convert to boolean
};
