import ServiceRow from "../components/ServiceRow";
import CTA from "../components/CTA";
import devImg from "../assets/images/service-web.webp";
import uiuxImg from "../assets/images/service-uiux.webp";
import launchImg from "../assets/images/service-launch.webp";
import PageHero from "../components/PageHero";
import Container from "../components/Container";
import usePageTitle from "../hooks/usePageTitle";

const services = [
    {
        title: "Website Development",
        text: "Fast, clean websites built around your business and your customers.",
        points: [
            "Custom layouts",
            "Mobile-first design",
            "Clear content structure",
        ],
        image: devImg,
        badge: true,
    },
    {
        title: "UI/UX design",
        text: "Clear interfaces and easy experiences for web and mobile apps.",
        points: ["User flows", "Wireframes and prototypes", "Design systems"],
        image: uiuxImg,
    },
    {
        title: "From idea to launch",
        text: "We take the design all the way to a working, polished site.",
        points: [
            "Build and testing",
            "Launch support",
            "Simple updates after launch",
        ],
        image: launchImg,
        badge: true,
    },
];

function Services() {
    usePageTitle("Services");
    return (
        <>
            <PageHero
                title="Our services"
                text="Websites and UI/UX design, from the first idea to launch day."
            />

            <section className="bg-background-500 px-6 pb-12 md:pb-20">
                <Container className="flex flex-col gap-16 md:gap-24">
                    {services.map((service, index) => (
                        <ServiceRow
                            key={service.title}
                            {...service}
                            reverse={index % 2 === 1}
                        />
                    ))}
                </Container>
            </section>

            <CTA />
        </>
    );
}

export default Services;
