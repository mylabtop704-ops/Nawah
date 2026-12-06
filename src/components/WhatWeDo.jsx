import devImg from "../assets/images/icon-web.webp";
import uiuxImg from "../assets/images/icon-uiux.webp";
import launchImg from "../assets/images/icon-launch.webp";
import Container from "./Container";

const services = [
    {
        title: "Website Development",
        text: "Fast, clean websites built around your business and your customers.",
        image: devImg,
    },
    {
        title: "UI/UX design",
        text: "Clear interfaces and easy experiences for web and mobile apps.",
        image: uiuxImg,
    },
    {
        title: "From idea to launch",
        text: "We take the design all the way to a working, polished site.",
        image: launchImg,
    },
];

function WhatWeDo() {
    return (
        <section className="bg-background-500 px-6 pb-12 md:pb-20">
            <Container>
                <h2 className="text-[28px] font-bold text-primary-500 md:text-[40px]">
                    What we do
                </h2>
                <p className="mt-2 text-base text-primary-500">
                    Design that looks good and works well.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {services.map((service) => (
                        <article
                            key={service.title}
                            className="rounded-3xl border border-primary-500/20 bg-white p-6"
                        >
                            <img
                                src={service.image}
                                alt={service.title}
                                className="mx-auto h-28 w-28 rounded-full object-cover"
                            />
                            <h3 className="mt-6 text-xl font-semibold text-primary-500">
                                {service.title}
                            </h3>
                            <p className="mt-2 text-sm text-text-500">
                                {service.text}
                            </p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default WhatWeDo;
