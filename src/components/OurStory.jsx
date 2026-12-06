import storyImg from "../assets/images/our-story.svg";
import Container from "./Container";

function OurStory() {
    return (
        <section className="bg-background-500 px-6 py-12 md:py-20">
            <Container className="grid items-center gap-10 md:grid-cols-2">
                <div>
                    <h2 className="text-[28px] font-bold text-primary-500 md:text-[32px]">
                        Our story
                    </h2>
                    <p className="mt-4 max-w-md text-base text-text-500">
                        Nawah Soft designs and builds websites and UI/UX
                        experiences for businesses across the Gulf. We keep
                        ideas simple, work closely with every client and care
                        about the details people actually use.
                    </p>
                </div>

                <div className="relative justify-self-center md:justify-self-end">
                    {/* الخلفية العضوية */}
                    <div className="absolute -right-6 -top-8 h-[85%] w-[90%] rounded-tl-[120px] rounded-br-[60px] rounded-tr-[20px] rounded-bl-[80px] bg-secondary-500/15" />
                    <img
                        src={storyImg}
                        alt="Nawah Soft work preview"
                        className="relative w-full max-w-sm"
                    />
                </div>
            </Container>
        </section>
    );
}

export default OurStory;
