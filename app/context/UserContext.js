'use client';

import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/app/services/firebase";
import Loader from "@/app/ui/Loader";
import {
  updateProfile,
  updateEmail,
  sendEmailVerification,
} from "firebase/auth";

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

  const setuserInContext = (currentUser) => {
    
    const { displayName, email, photoURL, uid } = currentUser;
    setUser({
      displayName: displayName || email.split("@")[0],
      email,
      photoURL: photoURL || "",
      uid,
      emailVerified: currentUser.emailVerified,
      signUpMethod: currentUser.providerData[0].providerId,
    });
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setLoggedIn(true);
        setuserInContext(firebaseUser);
      } else {
        setLoggedIn(false);
        setUser({ displayName: "Guest" });
      }
    });
    return () => unsubscribe()
  }, []);

  async function updateUserProfile({ displayName, email }) {
    try {
      const firebaseUser = auth.currentUser;

      if (!firebaseUser) {
        console.error("No user is currently signed in.");
        return;
      }

      // Reload the user to get the latest data from Firebase
      await firebaseUser.reload();

      // Check if email is verified and log the status
      if (firebaseUser.emailVerified) {
        console.log("Email is verified.");
      } else {
        console.log("Email is not verified yet.");
      }

      // Update displayName if provided and different
      if (displayName && firebaseUser.displayName !== displayName) {
        await updateProfile(firebaseUser, { displayName });
        console.log("Profile updated successfully");
      }

      // Update email if provided and different
      if (
        email &&
        user.signUpMethod === "password" &&
        firebaseUser.email !== email
      ) {
        await updateEmail(firebaseUser, email);
        console.log("Email updated successfully");
      }

      // Update the user context with the latest data
      setuserInContext(auth.currentUser);
      console.log("User context updated with the latest information.");
    } catch (error) {
      console.error("Error updating user profile:", error);
    }
  }


  
  async function sendVerificationMail() { 
    const firebaseUser = auth.currentUser;
    
    if (firebaseUser && !firebaseUser.emailVerified) {
      return await sendEmailVerification(firebaseUser).then((response) => {
        console.info(response);
        console.log("Verification email sent");
        return { verificationSent: true };
      }).catch((error) => {
        console.error("Error sending verification email", error);
        return { verificationSent: false,message:error.message === 'auth/too-many-requests' ? 'Too many requests. Try again later.' : error.message };
      });
    }
    else {
      return { verificationSent: false, message: "Email already verified" };
    }
  }


  if (loggedIn === null) {
    return <Loader />;
  }

  const signOut = () => {
    setUser({ displayName: "Guest" });
    setLoggedIn(false);
    auth.signOut();
  };


  return (
    <UserContext.Provider
      value={{
        user,
        updateUserProfile,
        sendVerificationMail,
        loggedIn,
        signOut,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
