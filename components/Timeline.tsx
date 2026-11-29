import {
    certificationsLeft,
    certificationsRight,
    education,
    experience
} from "@/constants";
import TimelineItem from "./TimelineItem";

export default function Timeline() {
    return (
        <section id="experience-education" className="container-main min-h-screen py-20">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12">
                <TimelineItem title="Experience" items={experience} />
                <TimelineItem title="Education" items={education} />

                <TimelineItem title="Certifications" items={certificationsLeft} />
                <TimelineItem items={certificationsRight} />
            </div>
        </section>
    );
}