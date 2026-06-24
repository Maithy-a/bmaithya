import HeroSocials from "./HeroSocials";

interface HeroProps {
    name?: string;
    role?: string;
    description?: string;
}

export default function Hero({
    name,
    role,
    description,
}: HeroProps) {
    return (
        <section className="container-main relative flex flex-col justify-center min-h-[calc(100vh-4rem)] space-y-4">
            <article className="max-w-4xl space-y-4">
                <h1 className="text-pretitle with-line">
                    {name}
                </h1>

                <h2 className="text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
                    {role}
                </h2>

                <p className="max-w-3xl tracking-wider text-gray-300 md:text-lg">
                    {description}
                </p>
            </article>

            <div className="mt-8 w-full md:w-auto md:absolute md:right-12 md:bottom-24 md:mt-0 z-10">
                <HeroSocials
                    socials={[
                        {
                            label: "GitHub",
                            href: "https://github.com/maithy-a",
                        },
                        {
                            label: "LinkedIn",
                            href: "https://www.linkedin.com/in/maithy-a/",
                        },
                        {
                            label: "Instagram",
                            href: "https://www.instagram.com/maithy.a_/",
                        },
                        {
                            label: "Twitter",
                            href: "https://x.com",
                        },
                    ]}
                />
            </div>
        </section>
    );
}