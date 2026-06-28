import {
    certificationsLeft,
    certificationsRight,
    education,
    experience
} from "@/constants";
import TimelineColumn from "./TimelineColumn";


export default function Timeline() {
    return (
        <section id="experience-education" className="container-main min-h-screen py-20">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12">
                <TimelineColumn title="Experience" items={experience} />
                <TimelineColumn title="Education" items={education} />

                <TimelineColumn title="Certifications" items={certificationsLeft} />
                <TimelineColumn items={certificationsRight} />
            </div>
        </section>
    );
}