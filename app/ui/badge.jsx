

export function Badge({ variant = "default", className = "", children }) {
    const variantStyles = {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    }

    return (
        <div
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none ${variantStyles[variant]} ${className}`}
        >
            {children}
        </div>
    )
}

