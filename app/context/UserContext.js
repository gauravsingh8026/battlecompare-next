'use client';

import React, { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/app/services/firebase";
import Loader from "@/app/ui/Loader";
import { updateProfile, updateEmail } from "firebase/auth";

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

  const setuserInContext = async (currentUser) => {
    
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
  const firebaseUser = auth.currentUser;
     
     if (firebaseUser) {
       if (displayName && firebaseUser.displayName !== displayName) { 
          updateProfile(firebaseUser,{
            displayName,
            
          }).then(() => {
            console.log("Profile updated successfully");
            setuserInContext(firebaseUser);
          }).catch((error) => {
            console.error("Error updating profile:", error);
          });
       }
       if (email && firebaseUser.providerId === 'password' && firebaseUser.email !== email) {
         updateEmail(firebaseUser, email).then(() => {
           console.log("Email updated successfully");
           setuserInContext(firebaseUser);
         }).catch((error) => {
           console.error("Error updating email:", error);
         });
       }
       
      //  await firebaseUser.reload().then((fireUser) => {
      //  });
      
    }
   }
  
  function sendEmailVerification() { 
  const firebaseUser = auth.currentUser;

    if (firebaseUser && !firebaseUser.emailVerified) {
      return sendEmailVerification(firebaseUser).then(() => {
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
        sendEmailVerification,
        loggedIn,
        signOut,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
