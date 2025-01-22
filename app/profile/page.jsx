"use client"

import { useEffect, useState } from "react"
import { User, Mail, Lock, Camera, Check, X, Verified, BadgeX } from "lucide-react"
import Link from "next/link"
import { useUser } from "../context/UserContext"



export default function ProfilePage() {
    const { user, sendVerificationMail, updateUserProfile } = useUser()
    const [isEditing, setIsEditing] = useState(false)
    const [profile, setProfile] = useState({ ...user })
    const [verificationSent, setVerificationSent] = useState(false);
   
    const resetProfile = () => {

        setProfile({ ...user });
        setIsEditing(false);
        setVerificationSent(false);
    }

    useEffect(() => { 
        resetProfile()
    },[user])

    const handleEditClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsEditing(true);
    }

    const handleVerifyClick = async (e) => { 
        e.preventDefault();
        e.stopPropagation();
        
        const result = await sendVerificationMail();
        console.log(result);
        if (result.verificationSent)
        {

            setVerificationSent(true);
        }
      
    }

    const handleVerifiedClick = (e) => { 
        e.preventDefault();
        e.stopPropagation();
        updateUserProfile(profile);
        
    }
   

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setProfile((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        updateUserProfile(profile)
        
        setIsEditing(false);
        
    }

    return (
        <div className="container mx-auto px-4 py-4 sm:py-8">
            
            <div className="theme-bg rounded-lg shadow-md p-6">
                <div className="flex flex-col md:flex-row items-center md:items-start mb-6">
                    <div className="w-32 h-32 rounded-full overflow-hidden mb-4 md:mb-0 md:mr-6">
                        <img src={profile.photoURL || "/avatar.svg"} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="theme-subtitle block mb-1">
                                        Display Name
                                    </label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            id="name"
                                            name="displayName"
                                            value={profile.displayName}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded theme-bg"
                                            required
                                        />
                                    ) : (
                                        <p className="theme-paragraph flex items-center">
                                            <User className="mr-2" size={18} />
                                                {profile.displayName} 
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="email" className="theme-subtitle block mb-1">
                                        Email
                                    </label>
                                    {isEditing && user.signUpMethod === "password" ? (
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={profile.email}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded theme-bg"
                                            readOnly={user.signUpMethod !== "password"}
                                            required
                                        />
                                    ) : (
                                       <> <p className="theme-paragraph flex items-center">
                                            <Mail className="mr-2" size={18} />
                                            {profile.email}
                                                {profile.emailVerified ? (
                                                <Verified className="ml-2 text-blue-500" size={18} />
                                            ) : (
                                                <BadgeX className="ml-2 text-red-500" size={18} />
                                                )}
                                                
                                            </p>
                                                {profile.emailVerified ||
                                                    ( !verificationSent && (
                                                        <p className="text-sm">Help us keep your account safe - <Link href='#'
                                                    onClick={handleVerifyClick }
                                                        className="theme-link-secondary">Verify your Email</Link> now!</p>
                                                    )
                                                )
                                                }
                                            </>   
                                    )}
                                </div>
                               
                            </div>
                            <div className="mt-6 flex justify-end">
                                {isEditing ? (
                                    <>
                                        <button type="submit" className="theme-btn-primary mr-2">
                                            Save
                                        </button>
                                        <button type="button" onClick={resetProfile} className="theme-btn-secondary">
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                        verificationSent ? (
                                            <div className="flex flex-col lg:flex-row items-center gap-4">
                                                <p className="text-sm mr-2">Verification email sent! Check your inbox and click the link to verify your email.</p>
                                            <div>
                                                <a href="#" onClick={handleVerifiedClick} className="theme-btn-secondary mr-2">
                                                        I've Verified
                                                    </a>
                                                <a href="#" onClick={()=>{setVerificationSent(false)}} className="theme-btn-primary">
                                                Not Now
                                                    </a>
                                            </div>
                                            </div>
                                        ) : (<a href="#" onClick={handleEditClick} className="theme-btn-primary">
                                        Edit Profile
                                    </a>)
                                )}
                            </div>
                        </form>
                    </div>
                </div>
                {/* {!isEditing && (
                    <div className="mt-6">
                        <h2 className="theme-subtitle mb-2">Actions</h2>
                        <div className="space-y-2">
                            <Link href="/change-password" className="theme-btn-game block w-full text-center">
                                <Lock className="inline-block mr-2" size={18} />
                                Change Password
                            </Link>
                            {!profile.isEmailVerified && (
                                <button className="theme-btn-game block w-full">
                                    <Mail className="inline-block mr-2" size={18} />
                                    Verify Email
                                </button>
                            )}
                            <button className="theme-btn-game block w-full">
                                <Camera className="inline-block mr-2" size={18} />
                                Update Profile Picture
                            </button>
                        </div>
                    </div>
                )} */}
            </div>
        </div>
    )
}

