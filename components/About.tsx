"use client"
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";

interface AboutProps {
    label: string;
    heading?: string;
    article: string;
    imageUrl: string;
    imageAlt: string;
    buttonLabel: string;
    buttonUrl: string;
}


export default function About({ label, heading, article, imageUrl, imageAlt, buttonLabel, buttonUrl }: AboutProps) {
    return (
        <section id="about" className="min-h-screen container-main flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center w-full">

                <div className="md:col-span-5 flex justify-center">
                    <div className="relative group w-full aspect-square md:max-w-none md:aspect-4/5 overflow-hidden ">
                        <Image
                            src={imageUrl}
                            alt={imageAlt}
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-500 ease-in-out scale-102 hover:scale-105"
                            sizes="(max-w-768px) 100vw, 33vw"
                            priority
                        />
                        <div className="absolute inset-0 border-2 border-brand-accent/20 m-3 pointer-events-none group-hover:border-brand-accent/50 transition-colors duration-300" />
                    </div>
                </div>

                <div className="md:col-span-7 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-pretitle with-line">{label}</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            {heading}
                        </h3>
                    </div>

                    <div className="space-y-4 font-mono tracking-wider text-gray-400 text-base md:text-lg leading-relaxed">
                        <p>
                            {article}
                        </p>
                    </div>

                    <div className="pt-4">
                        <Link
                            href={buttonUrl}
                            download="Bonface_Maithya_CV.pdf"
                            className="inline-flex items-center gap-4 justify-center px-9 py-4 rounded-none font-mono text-sm uppercase tracking-wider text-brand font-semibold bg-brand-accent hover:bg-brand-accent/90 transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-brand-accent/10"
                        >
                            <Download size={20} />
                            {buttonLabel}
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}