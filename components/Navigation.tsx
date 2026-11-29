"use client"

import Link from "next/link"
import {usePathname} from "next/navigation"
import {cn} from "@/lib/utils"
import {navItems} from "@/constants"
import {Button} from "./ui/button"
import {MobileNav} from "./MobileNav"

export default function Navigation() {
    const pathname = usePathname()

    return (
        <header className="sticky top-0 z-50 w-full">
            <nav className="nav-bar font-sans bg-brand">
                <Button
                    asChild
                    className="tracking-widest h-full rounded-none bg-transparent hover:bg-white/5 border-r border-white/10 px-6 py-5 text-white">
                    <Link href="/">
                        BMAITHYA
                    </Link>
                </Button>

                {navItems.map((item) => {
                    const isActive = pathname === item.href

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "hidden md:flex h-full items-center justify-center border-r border-white/30 py-5 text-xs font-medium tracking-widest transition-colors duration-300 last:border-r-0",
                                isActive
                                    ? "bg-white font-bold text-brand"
                                    : "text-white/80 hover:bg-white/5"
                            )}
                        >
                            {item.title.toUpperCase()}
                        </Link>
                    )
                })}

                <MobileNav/>
            </nav>
        </header>
    )
}
