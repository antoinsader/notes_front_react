import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getRequest, postRequest } from "../api/requests";

import NotSignedIn from "./NotSignedIn/NotSignedIn";

export default function ProtectedRoute({ children }) {
  const { loading, user, setUser, setLoading, loggedOut } = useAuth();

  useEffect(() => {
    const getUser = async () => {
      try {
        setLoading(true);
        const data = await postRequest({
          route: "auth/me",
          body: {},
          disableHandleError: true,
        });
        setUser(data);
      } catch (err) {
        if (err?.message?.includes("400")) {
          setUser(null);
        }
        console.error("Not authenticated or failed get user from api: ", err);
      } finally {
        setLoading(false);
      }
    };
    if(!loggedOut){
      getUser();
    }
  }, []);

  
  if (loading) return <div> Authenticating, please wait a moment...</div>;
  
  if (user) return  <> {children} </>;
  
  return  <NotSignedIn />;
}
