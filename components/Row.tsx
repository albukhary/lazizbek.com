interface RowProps {
    id: string;
    title: string;
    children: React.ReactNode;
}

/** A page section: heading in the left column, content on the right, separated by a rule. */
export function Row({ id, title, children }: RowProps) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className="mx-auto max-w-6xl px-6 sm:px-10"
        >
            <div className="grid gap-6 border-t border-rule py-14 md:grid-cols-12 md:gap-10 md:py-20">
                <h2
                    id={`${id}-title`}
                    className="text-xl font-semibold leading-tight md:col-span-4 md:text-2xl"
                >
                    {title}
                </h2>
                <div className="md:col-span-8">{children}</div>
            </div>
        </section>
    );
}
