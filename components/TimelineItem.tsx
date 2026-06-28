interface TimelineItemProps {
    title: string;
    subtitle: string;
    period: string;
    description?: string;
}

export default function TimelineItem({
    title,
    subtitle,
    period,
    description,
}: TimelineItemProps) {
    return (
        <article className="relative">
            <span className="absolute -left-10 top-0 flex h-3.5 w-3.5 rounded-full bg-brand-accent" />

            <div className="space-y-2">
                <h3 className="text-2xl font-semibold font-sans tracking-tight leading-none text-white">
                    {title}
                </h3>

                <p className="text-base font-medium text-brand-foreground">
                    {subtitle}
                </p>

                <p className="font-mono text-xs tracking-wider uppercase text-white/40">
                    {period}
                </p>

                {description && (
                    <p className="max-w-xl pt-2 font-mono text-sm leading-relaxed tracking-wider wrap-break-word text-gray-300 md:text-base">
                        {description}
                    </p>
                )}
            </div>
        </article>
    );
}