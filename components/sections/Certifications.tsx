import { Row } from "../Row";
import { DATA } from "@/lib/data";

export function Certifications() {
    return (
        <Row id="certifications" title="Certifications">
            <ul className="divide-y divide-rule border-y border-rule">
                {DATA.certifications.map((cert) => (
                    <li
                        key={cert.link}
                        className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                    >
                        <div>
                            <p className="text-lg font-medium leading-snug">{cert.name}</p>
                            <p className="text-[0.9375rem] text-muted">{cert.issuer}</p>
                        </div>
                        <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link shrink-0 text-[0.9375rem]"
                            aria-label={`Verify ${cert.name} on Credly`}
                        >
                            Verify on Credly
                        </a>
                    </li>
                ))}
            </ul>
        </Row>
    );
}
