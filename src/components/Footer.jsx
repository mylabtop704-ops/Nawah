import logo from "../assets/logo.svg";
import Container from "./Container";

function Footer() {
    return (
        <footer className="bg-background-500">
            <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
                <img src={logo} alt="Nawah Soft" className="h-10" />
                <p className="text-xs text-text-500">
                    © {new Date().getFullYear()} Nawah Soft
                </p>
            </Container>
        </footer>
    );
}

export default Footer;
