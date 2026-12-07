import Button from "../components/Button";
import Container from "../components/Container";
import usePageTitle from "../hooks/usePageTitle";

function NotFound() {
    usePageTitle("Page not found");

    return (
        <section className="bg-background-500 px-6 py-16 text-center md:py-28">
            <Container>
                <p className="text-[96px] font-bold leading-none text-primary-500 md:text-[160px]">
                    404
                </p>
                <div className="mx-auto mt-4 h-1 w-48 rounded-full bg-linear-to-r from-secondary-500 to-accent-500" />
                <h1 className="mt-8 text-[28px] font-bold text-primary-500 md:text-[40px]">
                    Page not found
                </h1>
                <p className="mx-auto mt-3 max-w-md text-base text-text-500">
                    The page you are looking for does not exist or has been
                    moved.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button to="/">Back to home</Button>
                    <Button to="/contact" variant="outline">
                        Contact us
                    </Button>
                </div>
            </Container>
        </section>
    );
}

export default NotFound;
