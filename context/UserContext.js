import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";
import Loader from "../components/Loader";
const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(null);
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedIn(true);
        const { displayName, email, photoURL, uid } = user;
        setUser({ displayName: displayName || email, email, photoURL, uid });
      } else {
        setLoggedIn(false);
        setUser({ displayName: "Guest" });
      }
    });
  }, []);
  if (loggedIn === null) {
    return <Loader />;
  }

  const signOut = () => {
    setUser({ displayName: "Guest" });
    setLoggedIn(false);
    auth.signOut();
  };

  
  return (
    <UserContext.Provider value={{ user, setUser, loggedIn, signOut }}>
      {children}
    </UserContext.Provider>
  );
};
