interface Item {
    title: string;
    subtext: string;
    period: string;
    description?: string;
}

interface TimelineItemProps {
    title?: string;
    items: Item[];
}

export default function TimelineItem({ title, items }: TimelineItemProps) {
    return (
        <div className="space-y-12">
            {title && (
                <div className="pl-6">
                    <h2 className="text-pretitle text-xs font-semibold tracking-[0.2em] uppercase text-white/50">
                        {title}
                    </h2>
                </div>
            )}

            <div className="relative ml-2 space-y-12 border-l-2 border-white/20 pl-8">
                {items.map((item, index) => (
                    <article key={`${item.title}${index}`} className="relative">
                        <span className="absolute -left-10 top-0 flex h-3.5 w-3.5 rounded-full bg-brand-accent" />

                        <div className="space-y-2">
                            <h3 className="text-2xl font-semibold font-sans tracking-tight leading-none text-white">
                                {item.title}
                            </h3>

                            <p className="text-base font-medium text-brand-foreground">
                                {item.subtext}
                            </p>

                            <p className="font-mono text-xs tracking-wider uppercase text-white/40">
                                {item.period}
                            </p>

                            {item.description && (
                                <p className="max-w-xl pt-2 font-mono text-sm leading-relaxed tracking-wider wrap-break-word text-gray-300 md:text-base">
                                    {item.description}
                                </p>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}