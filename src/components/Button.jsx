import { Link } from "react-router-dom";

const variants = {
    primary: "bg-primary-500 text-white focus-visible:outline-primary-500",
    outline:
        "border border-primary-500 text-primary-500 focus-visible:outline-primary-500",
    gold: "bg-accent-500 text-primary-700 focus-visible:outline-white",
};

const sizes = {
    md: "px-5 py-2 text-sm",
    lg: "h-[54px] px-8 text-base lg:px-12",
};

function Button({
    to,
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...props
}) {
    const classes = `inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${sizes[size]} ${variants[variant]} ${className}`;

    if (to) {
        return (
            <Link to={to} className={classes} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button type="button" className={classes} {...props}>
            {children}
        </button>
    );
}

export default Button;
