import simpleImg from "../assets/images/icon-web.webp";
import clearImg from "../assets/images/icon-uiux.webp";
import reliableImg from "../assets/images/icon-launch.webp";
import Container from "./Container";

const values = [
    {
        title: "Simple",
        text: "We remove what is not needed.",
        image: simpleImg,
    },
    {
        title: "Clear",
        text: "Every page has one job and does it well.",
        image: clearImg,
    },
    {
        title: "Reliable",
        text: "We deliver on time and keep you updated.",
        image: reliableImg,
    },
];

function Values() {
    return (
        <section className="bg-white px-6 py-12 md:py-16">
            <Container>
                <h2 className="text-[28px] font-bold text-primary-500 md:text-[32px]">
                    What we value
                </h2>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {values.map((value) => (
                        <article
                            key={value.title}
                            className="flex flex-col items-center rounded-2xl border border-primary-500/20 bg-white px-6 py-8 text-center"
                        >
                            <img
                                src={value.image}
                                alt=""
                                className="h-14 w-14 rounded-full object-cover"
                            />
                            <h3 className="mt-4 text-base font-semibold text-primary-500">
                                {value.title}
                            </h3>
                            <p className="mt-2 text-sm text-text-500">
                                {value.text}
                            </p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Values;
