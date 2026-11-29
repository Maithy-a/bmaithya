import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";
import { navItems } from "@/constants";
import Link from "next/link";
import Image from "next/image"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation";

export function MobileNav() {
    const [open, setOpen] = useState(false);
    const { isMobile } = useMediaQuery();
    const pathname = usePathname();

    useEffect(() => {
        if (open && isMobile) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [open, isMobile]);

    return (
        <>
            <Button
                aria-controls="mobile-menu"
                aria-expanded={open}
                aria-label="Toggle menu"
                className="md:hidden border-l h-full rounded-none bg-transparent hover:bg-white/5 border-white/10 px-6 py-5 text-white"
                onClick={() => setOpen(!open)}
            >
                {open ? (
                    <Image src="/images/close.svg" alt="Close Icon" width={28} height={28} />
                ) : (
                    <Image src="/images/menu.svg" alt="Menu Icon" width={24} height={24} />
                )}
            </Button>

            {open &&
                createPortal(
                    <div
                        className="fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden md:hidden"
                        id="mobile-menu"
                    >
                        <div
                            className={cn(
                                "data-[slot=open]:zoom-in-97 ease-out data-[slot=open]:animate-zoom-in-97 data-[slot=closed]:zoom-out-90 data-[slot=closed]:animate-zoom-out-90  overflow-y-auto transition-all",
                                "border-white/5 border-b bg-brand"
                            )}
                            data-slot={open ? "open" : "closed"}
                        >
                            <nav className="grid">
                                {navItems.map((item) => {
                                    const isActive = pathname === item.href

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className={cn(
                                                "flex items-center py-4 px-4 text-base font-medium tracking-[0.3em] transition-colors",
                                                isActive
                                                    ? "text-black font-bold bg-accent"
                                                    : "text-white border-t border-white/5 hover:bg-white/5"
                                            )}
                                        >
                                            {item.title.toUpperCase()}
                                        </Link>
                                    )
                                })}
                            </nav>

                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
