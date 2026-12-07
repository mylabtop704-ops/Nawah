import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "./BackToTop";

function Layout({ children }) {
    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:block focus:bg-primary-500 focus:px-6 focus:py-3 focus:text-center focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:-outline-offset-4 focus:outline-white"
            >
                Skip to content
            </a>
            <Navbar />
            <main id="main" className="flex-1 motion-safe:animate-page-in">
                {children}
            </main>
            <Footer />
            <BackToTop />
        </div>
    );
}

export default Layout;
