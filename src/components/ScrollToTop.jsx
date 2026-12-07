import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const RESPECT_REDUCED_MOTION = true;

function animateToTop() {
    const startY = window.scrollY;
    if (startY <= 1) return Promise.resolve();

    const duration = Math.min(900, 350 + startY * 0.12);
    const startTime = performance.now();

    return new Promise((resolve) => {
        const step = (now) => {
            const t = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
            window.scrollTo({
                top: startY * (1 - eased),
                left: 0,
                behavior: "instant",
            });
            if (t < 1) requestAnimationFrame(step);
            else resolve();
        };
        requestAnimationFrame(step);
    });
}

function ScrollToTop() {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    useEffect(() => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );

        const onClick = (event) => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            )
                return;

            const link = event.target.closest("a");
            if (
                !link ||
                link.target === "_blank" ||
                link.hasAttribute("download")
            )
                return;

            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname) return;
            if (window.scrollY < 50) return;
            if (RESPECT_REDUCED_MOTION && reduceMotion.matches) return;

            event.preventDefault();
            event.stopPropagation();

            animateToTop().then(() =>
                navigate(url.pathname + url.search + url.hash),
            );
        };

        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, [navigate]);

    return null;
}

export default ScrollToTop;
