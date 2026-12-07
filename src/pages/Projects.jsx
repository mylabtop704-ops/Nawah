
import usePageTitle from "../hooks/usePageTitle";
import ProjectsComponent from "../components/Projects";

function Projects() {
    usePageTitle("Projects");

    return <ProjectsComponent />;
}

export default Projects;
