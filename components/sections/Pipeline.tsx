import { Row } from "../Row";
import { DATA } from "@/lib/data";

export function Pipeline() {
    return (
        <Row id="stack" title="From commit to production">
            <p className="mb-10 max-w-[60ch] text-muted">
                The tools I work with, in the order a change meets them on its way to
                users.
            </p>
            <ol className="relative">
                {DATA.pipeline.map((step, i) => {
                    const last = i === DATA.pipeline.length - 1;
                    return (
                        <li key={step.stage} className="relative grid grid-cols-[1.75rem_1fr] gap-x-4">
                            {/* stage marker and the line to the next stage */}
                            <div aria-hidden className="relative flex justify-center">
                                <span className="relative z-10 mt-[0.45rem] size-3 rounded-full bg-pass ring-4 ring-paper" />
                                {!last && (
                                    <span className="absolute top-[0.45rem] bottom-0 w-px bg-rule" />
                                )}
                            </div>

                            <div className={`grid gap-x-8 gap-y-3 sm:grid-cols-[11rem_1fr] ${last ? "" : "pb-9"}`}>
                                <div>
                                    <h3 className="text-lg font-semibold leading-tight">{step.stage}</h3>
                                    <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{step.detail}</p>
                                </div>
                                <ul className="flex flex-wrap content-start gap-x-5 gap-y-1.5 pt-0.5">
                                    {step.tools.map((tool) => (
                                        <li key={tool} className="whitespace-nowrap">
                                            {tool}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </Row>
    );
}
