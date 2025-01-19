import React, { useState } from "react";

const Avatar = ({ imageUrl, name, size = "40", className = "" }) => {
    const [imageError, setImageError] = useState(false);
    const initials = name
        ? name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
        : "?";

    return (
        <div
            className={`rounded-full bg-themebg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-inset-2 focus:ring-primary ${className}`}
            style={{ width: `${size}px`, height: `${size}px` }}
        >
            {imageUrl && !imageError ? (
                <img
                    src={imageUrl}
                    alt={name || "Avatar"}
                    className={`w-[90%] h-[90%] rounded-full object-cover`}
                    onError={() => setImageError(true)}
                />
            ) : (
                    <span className="text-lg text-foreground `w-[90%] h-[90%] rounded-full flex justify-center items-center">{initials}</span>
            )}
        </div>
    );
};

export default Avatar;
