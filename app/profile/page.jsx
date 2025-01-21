"use client"

import { useState } from "react"
import { User, Mail, Lock, Camera, Check, X } from "lucide-react"
import Link from "next/link"
import { useUser } from "../context/UserContext"


export default function ProfilePage() {
    const {user} = useUser()
    const [isEditing, setIsEditing] = useState(false)

    const [profile, setProfile] = useState({...user})

    const [newPassword, setNewPassword] = useState("")

    const handleEditClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsEditing(true);
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setProfile((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Here you would typically send the updated profile to your backend
        console.log("Updated profile:", profile)
        console.log("New password:", newPassword)
        setIsEditing(false)
    }

    return (
        <div className="container mx-auto px-4 py-8">
            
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
                                        Name
                                    </label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            id="name"
                                            name="displayName"
                                            value={profile.displayName}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded theme-bg"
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
                                    {isEditing ? (
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={profile.email}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border rounded theme-bg"
                                        />
                                    ) : (
                                        <p className="theme-paragraph flex items-center">
                                            <Mail className="mr-2" size={18} />
                                            {profile.email}
                                                {profile.emailVerified ? (
                                                <Check className="ml-2 text-green-500" size={18} />
                                            ) : (
                                                <X className="ml-2 text-red-500" size={18} />
                                            )}
                                        </p>
                                    )}
                                </div>
                                {isEditing && (
                                    <>
                                        <div>
                                            <label htmlFor="avatar" className="theme-subtitle block mb-1">
                                                Avatar URL
                                            </label>
                                            <input
                                                type="text"
                                                id="avatar"
                                                name="avatar"
                                                value={profile.photoURL}
                                                onChange={handleInputChange}
                                                className="w-full p-2 border rounded theme-bg"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="newPassword" className="theme-subtitle block mb-1">
                                                New Password
                                            </label>
                                            <input
                                                type="password"
                                                id="newPassword"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                className="w-full p-2 border rounded theme-bg"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="mt-6 flex justify-end">
                                {isEditing ? (
                                    <>
                                        <button type="submit" className="theme-btn-primary mr-2">
                                            Save
                                        </button>
                                        <button type="button" onClick={() => setIsEditing(false)} className="theme-btn-secondary">
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <a href="#" onClick={handleEditClick} className="theme-btn-primary">
                                        Edit Profile
                                    </a>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
                {!isEditing && (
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
                )}
            </div>
        </div>
    )
}

