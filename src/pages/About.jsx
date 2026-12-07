import OurStory from "../components/OurStory";
import Values from "../components/Values";
import Team from "../components/Team";
import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";

function About() {
    usePageTitle("About");
    return (
        <>
            <PageHero
                title="About Nawah Soft"
                text="A small team that makes websites clear, modern and easy to use."
            />
            <OurStory />
            <Values />
            <Team />
            <CTA />
        </>
    );
}

export default About;
