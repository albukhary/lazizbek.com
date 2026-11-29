import { Row } from "../Row";
import { DATA } from "@/lib/data";

export function Footer() {
    return (
        <footer>
            <Row id="contact" title="Contact">
                <p className="max-w-[44ch] text-xl leading-relaxed md:text-[1.375rem]">
                    The fastest way to reach me is a message on{" "}
                    <a className="text-link" href={DATA.links.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    . Code and side projects live on{" "}
                    <a className="text-link" href={DATA.links.github} target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    .
                </p>
                <p className="mt-16 text-sm text-muted">
                    © {new Date().getFullYear()} {DATA.name.first} {DATA.name.last}
                </p>
            </Row>
        </footer>
    );
}
