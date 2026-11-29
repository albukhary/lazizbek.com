import { DATA } from "@/lib/data";

export function Hero() {
    return (
        <header className="mx-auto flex min-h-[72svh] max-w-6xl md:min-h-[88svh] flex-col px-6 sm:px-10">
            <nav
                aria-label="Profiles"
                className="flex items-center justify-between py-6 text-[0.9375rem]"
            >
                <a href="#" className="font-semibold">
                    LK
                </a>
                <ul className="flex gap-6">
                    <li>
                        <a className="text-link" href={DATA.links.github} target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </li>
                    <li>
                        <a className="text-link" href={DATA.links.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                    </li>
                </ul>
            </nav>

            <div className="@container flex flex-1 flex-col justify-end pb-14 pt-16 md:pb-20">
                <p className="mb-5 text-lg text-muted md:mb-7 md:text-xl">{DATA.role}</p>

                <h1 className="display-name text-[10cqw] uppercase">
                    <span className="block">{DATA.name.first}</span>
                    <span className="block">{DATA.name.last}</span>
                </h1>

                <div className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row md:items-end md:justify-between">
                    <p className="max-w-[34ch] text-xl leading-snug md:text-2xl">{DATA.intro}</p>
                    <a
                        href={DATA.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-medium text-paper transition-opacity hover:opacity-85"
                    >
                        Message me on LinkedIn
                    </a>
                </div>
            </div>
        </header>
    );
}
