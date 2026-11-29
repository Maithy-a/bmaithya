import ProjectCard from "@/components/ProjectCard";
import {selectedProjects} from "@/constants";

export default function SelectedProjects() {

    const hasProjects = selectedProjects && selectedProjects.length > 0;

    return (
        <section
            id="projects"
            className="container-main min-h-screen py-20 lg:py-28 border-b"
        >
            <div className="mb-14 max-w-3xl">
                <h2 className="text-pretitle tracking-widest">
                    Selected Works,
                </h2>

                <p className="font-mono text-3xl leading-tight text-white md:text-4xl">
                    Here are some of my favorite projects I&apos;ve worked on
                    lately. Feel free to check them out; they&apos;re also
                    available on my GitHub.
                </p>
            </div>

            {hasProjects ? (
                <ul className="grid list-none grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
                    {selectedProjects.map((project) => (
                        <ProjectCard
                            key={project.slug}
                            {...project}
                            projectLink={`/projects/${project.slug}`}
                        />
                    ))}
                </ul>
            ) : (
                <div
                    className="flex min-h-50 flex-col items-center justify-center rounded-lg border border-brand-accent border-dashed p-8 text-center">
                    <p className="font-mono text-xl text-brand-foreground">
                        No projects available yet.
                    </p>
                    <p className="mt-2 text-sm text-white/50">
                        Check back soon or visit my GitHub for recent updates.
                    </p>
                </div>
            )}
        </section>
    );
}