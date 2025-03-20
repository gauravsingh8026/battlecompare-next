import React from "react";
import { forwardRef } from "react";

const Button = forwardRef(
    (
        {
            variant = "default",
            size = "default",
            className = "",
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles =
            "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:outline-none hover:ring-2 hover:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:bg-muted";

        const variantStyles = {
            default: "bg-primary text-primary-foreground",
            "right": "bg-green-500",
            "wrong": "bg-gray-500",
            outline: "border border-input bg-background ",
            "right-outline": "border border-input bg-green-500",
            "wrong-outline": "border border-input bg-gray-500"
        };

        const sizeStyles = {
            default: "h-10 py-2 px-4",
            sm: "h-9 px-3 text-sm",
            lg: "h-11 px-8 text-lg",
        };

        const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

        return (
            <button className={combinedClassName} ref={ref} {...props}>
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
