
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Button from "./Button";
import Container from "./Container";
import logo from "../assets/logo.svg";

const navigation = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500";

const linkClass = ({ isActive }) =>
    `relative select-none rounded-sm py-1 text-sm font-medium transition-colors lg:text-base ${focusRing} ${
        isActive ? "text-primary-500" : "text-text-500"
    }`;

function NavItem({ item, onClick }) {
    return (
        <NavLink to={item.to} onClick={onClick} className={linkClass}>
            {({ isActive }) => (
                <>
                    {item.label}
                    <span
                        aria-hidden="true"
                        className={`absolute -bottom-2 left-0 h-[3px] w-8 rounded-full bg-linear-to-r from-secondary-500 to-accent-500 transition-opacity ${
                            isActive ? "opacity-100" : "opacity-0"
                        }`}
                    />
                </>
            )}
        </NavLink>
    );
}

function Navbar() {
    const { pathname } = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const onKeyDown = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header
            className={`sticky top-0 z-40 bg-background-500 transition-shadow duration-300 ${
                scrolled ? "shadow-[0_4px_20px_rgba(14,76,92,0.12)]" : ""
            }`}
        >
            <Container
                as="nav"
                className="flex items-center justify-between py-4 md:py-7"
                aria-label="Main navigation"
            >
                <NavLink to="/" className={`rounded-sm ${focusRing}`}>
                    <img src={logo} alt="Nawah Soft" className="h-10 md:h-11" />
                </NavLink>

                <div className="hidden items-center gap-8 md:flex lg:gap-12">
                    {navigation.map((item) => (
                        <NavItem key={item.to} item={item} />
                    ))}
                </div>

                <div className="hidden md:block">
                    <Button to="/contact" size="lg">
                        Start a project
                    </Button>
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    className="flex flex-col gap-1.5 rounded-sm p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 md:hidden"
                >
                    <span className="block h-0.5 w-6 bg-primary-500" />
                    <span className="block h-0.5 w-6 bg-primary-500" />
                    <span className="block h-0.5 w-6 bg-primary-500" />
                </button>
            </Container>

            {isOpen && (
                <div
                    id="mobile-menu"
                    className="flex flex-col gap-5 px-6 pb-6 md:hidden"
                >
                    {navigation.map((item) => (
                        <NavItem
                            key={item.to}
                            item={item}
                            onClick={() => setIsOpen(false)}
                        />
                    ))}

                    <Button
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="w-fit"
                    >
                        Start a project
                    </Button>
                </div>
            )}
        </header>
    );
}

export default Navbar;
