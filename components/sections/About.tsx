import { Row } from "../Row";
import { DATA } from "@/lib/data";

export function About() {
    return (
        <Row id="about" title="About">
            <p className="max-w-[60ch] text-xl leading-relaxed md:text-[1.375rem]">
                {DATA.summary}
            </p>
        </Row>
    );
}
