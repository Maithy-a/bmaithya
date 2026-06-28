import TimelineItem from "./TimelineItem";

interface Item {
    title: string;
    subtitle: string;
    period: string;
    description?: string;
}

interface TimelineColumnProps {
    title?: string;
    items: Item[];
}

export default function TimelineColumn({
    title,
    items,
}: TimelineColumnProps) {
    return (
        <div className="space-y-12">

            <div className="pl-6">
                <h2 className="text-pretitle text-xs font-semibold tracking-[0.2em] uppercase text-white/50">
                    {title}
                </h2>
            </div>

            <div className="relative ml-2 space-y-12 border-l-2 border-white/20 pl-8">
                {items.map((item, index) => (
                    <TimelineItem
                        key={`${item.title}-${index}`}
                        {...item}
                    />
                ))}

            </div>

        </div>
    );
}