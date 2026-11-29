import Image from "next/image";
import { PlusIcon } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
    projectTitle: string;
    projectType: string;
    imageUrl: string;
    imageAlt: string;
    projectLink: string;
}

export default function ProjectCard({ projectTitle, projectType, imageUrl, imageAlt, projectLink }: ProjectCardProps) {
    return (
        <li className="group relative min-h-36">
            <Link href={projectLink}
                className="relative block min-h-36 w-full pl-32 text-white transition-colors duration-500 sm:pl-40 cursor-pointer"
            >
                <div className="absolute left-0 top-0 h-28 w-28 overflow-hidden sm:h-36 sm:w-36">
                    <Image
                        src={imageUrl}
                        alt={imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div
                        className="absolute inset-0 flex items-center justify-center bg-white/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <span className="font-sans text-4xl font-light text-brand">
                            <PlusIcon />
                        </span>
                    </div>
                </div>

                <div
                    className="relative min-h-36 border-t border-white/70 pt-5 before:absolute before:left-0 before:-top-px before:h-[1.5px] before:w-0 before:bg-brand-accent before:transition-all before:duration-500 group-hover:before:w-full">
                    <p className="mb-1 font-sans text-brand-foreground">
                        {projectType}.
                    </p>

                    <h3 className="font-mono text-xl text-white transition-colors duration-500 group-hover:text-brand-accent md:text-2xl">
                        {projectTitle}
                    </h3>
                </div>
            </Link>
        </li>
    );
}