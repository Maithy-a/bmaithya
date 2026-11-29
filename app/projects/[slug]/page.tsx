import {notFound} from "next/navigation";

interface projectPageProps {
    params: { id: string }
}

export default async function ProjectPage({params}: projectPageProps) {
    const {id} = await params;

    const data = id
    // const {projectId, projectTitle} = id

    if (!data) {
        return notFound();
    }

    console.log("This Project's ID is:", data);

    return (
        <section className="main-container space-y-12">
            {data}
        </section>
    )
}
