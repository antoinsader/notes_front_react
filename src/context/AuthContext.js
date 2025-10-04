import { createContext, useState, useContext, useEffect } from "react";
import { getRequest, postRequest, setAuthRef } from "../api/requests";
import { LOCAL_STORAGE_KEYS } from "../config";
import { Navigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  const logout = async () => {
    try {
      [LOCAL_STORAGE_KEYS.token].forEach((k) => localStorage.removeItem(k));
      await postRequest({
        route: "auth/logout",
        disableHandleError: true,
      });

      setLoggedOut(true);
      Navigate({ to: "/login" });
    } catch (err) {
      console.error("Logout error", err);
    } finally {
      setUser(null);
      window.location.href = "/";
    }
  };

  setAuthRef(logout);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        logout,
        loading,
        setLoading,
        setLoggedOut,
        loggedOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
