I'll provide you with an example of how to implement Firebase authentication in a Next.js application using the App Router. This example will cover setting up Firebase, creating a sign-in form, and handling authentication state.



First, let's set up Firebase in our project. Create a file called `firebase.ts` in the root of your project:

```typescript project="Next.js Firebase Auth" file="firebase.ts" type="code"
import { initializeApp, getApp, getApps } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp()
export const auth = getAuth(app)
export const db = getFirestore(app)

// For development, connect to the Firebase emulators
if (process.env.NODE_ENV === 'development') {
  connectAuthEmulator(auth, 'http://localhost:9099')
  connectFirestoreEmulator(db, 'localhost', 8080)
}
```

Next, create a Firebase context to manage authentication state. Create a file called `AuthContext.tsx` in the `app` directory:

```tsx project="Next.js Firebase Auth" file="app/AuthContext.tsx" type="react"
'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged, User } from 'firebase/auth'

interface AuthContextType {
  user: User | null
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
```

Now, let's create a sign-in form. Create a file called `SignInForm.tsx` in the `app` directory:

```tsx project="Next.js Firebase Auth" file="app/SignInForm.tsx" type="react"
'use client'

import React, { useState } from 'react'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from './AuthContext'

export default function SignInForm() {
  const { user, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err: any) {
      setError(err.message)
    }
  }

  if (loading) return <div>Loading...</>

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold">Sign In</h2>
      {error && <p className="text-red-500">{error}</p>}
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Button type="submit">Sign In</Button>
    </form>
  )
}
```

Now, let's create a page that uses our sign-in form. Create a file called `page.tsx` in the `app` directory:

```tsx project="Next.js Firebase Auth" file="app/page.tsx" type="react"
import SignInForm from './SignInForm'
import { AuthProvider, useAuth } from './AuthContext'

export default function Home() {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  )
}

function MainContent() {
  const { user, loading } = useAuth()

  if (loading) return <div>Loading...</div>

  if (user) {
    return <div>Welcome, {user.email}</div>
  }

  return <SignInForm />
}
```

Finally, let's create a server action to handle secure operations. Create a file called `actions.ts` in the `app` directory:

```typescript project="Next.js Firebase Auth" file="app/actions.ts" type="code"
'use server'

import { auth } from '../firebase'
import { getAuth } from 'firebase/auth'

export async function getUserData() {
  const user = getAuth().currentUser

  if (!user) {
    throw new Error('User not authenticated')
  }

  // Here you would typically fetch user data from your database
  return {
    email: user.email,
    uid: user.uid,
  }
}
```

To use this server action, you can create a client component that calls it:

```tsx project="Next.js Firebase Auth" file="app/UserData.tsx" type="react"
'use client'

import React, { useState, useEffect } from 'react'
import { getUserData } from './actions'

export default function UserData() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await getUserData()
        setData(userData)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchData()
  }, [])

  if (error) return <div>Error: {error}</div>
  if (!data) return <div>Loading...</div>

  return (
    <div>
      <h2>User Data</h2>
      <p>Email: {data.email}</p>
      <p>UID: {data.uid}</p>
    </div>
  )
}
```

This example demonstrates how to set up Firebase authentication in a Next.js application using the App Router. It includes:

1. Firebase configuration and initialization
2. A context provider for managing authentication state
3. A sign-in form component
4. A main page that uses the sign-in form and displays user information
5. A server action for secure operations

Remember to install the necessary dependencies:

```bash
npm install firebase
```

Also, make sure to set up your Firebase project and add the necessary environment variables to your `.env.local` file:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

This example provides a basic implementation of Firebase authentication in a Next.js app. You can expand on this by adding features like sign-up, password reset, and more secure server actions as needed.