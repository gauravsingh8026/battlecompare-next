'use client';

import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/app/services/firebase";
import Loader from "@/app/ui/Loader";
const UserContext = createContext();

// export const useUser = () => useContext(UserContext);
export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setLoggedIn(true);
        const { displayName, email, photoURL, uid } = firebaseUser;
        setUser({ displayName: displayName || email.split('@')[0], email, photoURL:photoURL || '', uid,emailVerified:firebaseUser.emailVerified });
      } else {
        setLoggedIn(false);
        setUser({ displayName: "Guest" });
      }
    });
    return () => unsubscribe()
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
