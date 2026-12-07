import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";

function Contact() {
    usePageTitle("Contact");
    return (
        <>
            <PageHero
                title="Contact us"
                text="Tell us about your project. We reply the same day."
            />
            <section className="bg-background-500 pb-12 md:pb-20">
                <Container className="grid gap-6 md:grid-cols-[17fr_10fr] md:gap-10">
                    <ContactForm />
                    <ContactInfo />
                </Container>
            </section>
        </>
    );
}

export default Contact;
