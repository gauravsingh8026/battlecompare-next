import React from "react";
import Link from "next/link";

const ReplaceWithLinks = ({ text }) => {
    // Define replacement mappings for keywords to URLs
    const replacements = {
        "log in": <Link href="/login" className="theme-link-secondary">log in</Link>,
        "sign up": <Link href="/signup" className="theme-link-secondary">sign up</Link>,
    };

    // Split text into parts to identify keywords
    const renderText = () => {
        const words = text.split(/(log in|sign up)/gi); // Split on "log in" or "sign up" (case-insensitive)

        return words.map((word, index) => {
            const trimmedWord = word.toLowerCase().trim(); // Normalize the word for matching
            return replacements[trimmedWord] ? (
                <React.Fragment key={index}>{replacements[trimmedWord]}</React.Fragment>
            ) : (
                <React.Fragment key={index}>{word}</React.Fragment>
            );
        });
    };

    return <span className="theme-paragraph">{renderText()}</span>;
};

export default ReplaceWithLinks;
