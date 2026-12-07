import Hero from "../components/Hero";
import WhatWeDo from "../components/WhatWeDo";
import AboutUs from "../components/AboutUs";
import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";
function Home() {
    usePageTitle("Home");
    return (
        <div>
            <Hero />
            <WhatWeDo />
            <AboutUs />
            <CTA />
        </div>
    );
}

export default Home;
