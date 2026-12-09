import React, { createContext, useContext } from 'react';

const AuthContext = createContext({
  user: null,
  session: null,
  loading: false,
  signOut: async () => {},
  sendEmailOtp: async () => ({}),
  verifyEmailOtp: async () => ({}),
  isAuthenticated: true
});

export function AuthProvider({ children }) {
  return (
    <AuthContext.Provider
      value={{
        user: null,
        session: null,
        loading: false,
        signOut: async () => {},
        sendEmailOtp: async () => ({}),
        verifyEmailOtp: async () => ({}),
        isAuthenticated: true
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
