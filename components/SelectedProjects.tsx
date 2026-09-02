import ProjectCard from "@/components/ProjectCard";
import {selectedProjects} from "@/constants";

export default function SelectedProjects() {
    return (
        <section
            id="projects"
            className="container-main min-h-screen py-20 lg:py-28"
        >
            <div className="mb-14 max-w-3xl">
                <h2 className="text-pretitle">
                    Selected Works,
                </h2>

                <p className="font-mono text-3xl leading-tight text-white md:text-4xl">
                    Here are some of my favorite projects I&apos;ve worked on
                    lately. Feel free to check them out; they&apos;re also
                    available on my GitHub.
                </p>
            </div>

            <ul className="grid list-none grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
                {selectedProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        {...project}
                    />
                ))}
            </ul>
        </section>
    );
}