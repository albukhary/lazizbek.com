export const DATA = {
    name: { first: "Lazizbek", last: "Kahramonov" },
    role: "DevOps engineer & SRE",
    intro:
        "I build and run infrastructure for distributed systems, on AWS and on\u2011premise.",
    summary:
        "4+ years in IT, focused on DevOps and cloud engineering: building and operating scalable, reliable infrastructure for distributed systems across AWS and on-premise environments. Most of my work is automation, observability, CI/CD and the day-to-day discipline of keeping production healthy.",
    links: {
        linkedin: "https://linkedin.com/in/lazizbekkahramonov",
        github: "https://github.com/albukhary",
    },
    // Ordered like a delivery pipeline: from a commit to a service in production.
    pipeline: [
        {
            stage: "Code",
            detail: "Services, internal tools and automation.",
            tools: ["Python", "Go", "Java", "Bash", "FastAPI", "Django"],
        },
        {
            stage: "Build",
            detail: "Version control, CI and packaging.",
            tools: [
                "Git",
                "SVN",
                "GitLab CI",
                "GitHub Actions",
                "Jenkins",
                "Maven",
                "Gradle",
                "Docker",
                "Podman",
            ],
        },
        {
            stage: "Provision",
            detail: "Infrastructure as code and secrets.",
            tools: ["AWS", "Terraform", "Ansible", "HashiCorp Vault"],
        },
        {
            stage: "Run",
            detail: "Orchestration and the hosts underneath.",
            tools: ["Kubernetes", "Helm", "Linux"],
        },
        {
            stage: "Store",
            detail: "Relational, document, cache and object storage.",
            tools: [
                "PostgreSQL",
                "MySQL",
                "MSSQL Server",
                "Oracle",
                "MongoDB",
                "Redis",
                "Valkey",
                "MinIO",
            ],
        },
        {
            stage: "Serve",
            detail: "Traffic, edge and transport security.",
            tools: [
                "NGINX",
                "HAProxy",
                "Cloudflare",
                "Akamai",
                "DNS",
                "SSL/TLS",
                "VPN",
                "Networking",
            ],
        },
        {
            stage: "Observe",
            detail: "Metrics, logs, alerting and security monitoring.",
            tools: ["Prometheus", "Grafana", "Loki", "Zabbix", "Wazuh"],
        },
    ],
    certifications: [
        {
            name: "AWS Certified Solutions Architect – Associate",
            issuer: "Amazon Web Services",
            link: "https://www.credly.com/badges/70dad0eb-26b9-4382-b805-328aea0ade98",
        },
        {
            name: "HashiCorp Certified: Terraform Associate (003)",
            issuer: "HashiCorp",
            link: "https://www.credly.com/badges/e7260cff-aba4-470b-abae-7a8ff70422e6",
        },
        {
            name: "AWS Knowledge: Architecting",
            issuer: "Amazon Web Services",
            link: "https://www.credly.com/badges/8fadfe8d-6323-44c0-b5e7-3c09a135304b",
        },
    ],
};
