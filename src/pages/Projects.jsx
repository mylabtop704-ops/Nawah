import usePageTitle from "../hooks/usePageTitle";

function Projects() {
    usePageTitle("Projects");
    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
            <h1 className="text-4xl font-bold text-slate-950">Our Projects</h1>
            <p className="mt-4 text-lg text-slate-600">
                Explore selected work and upcoming projects from our team.
            </p>
        </main>
    );
}

export default Projects;
