import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Clock3,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";

const services = {
    "website-development": {
        title: "Website & Web Application Development",
        description:
            "Professional, responsive and scalable websites and web applications designed around your business requirements.",
        overview:
            "We develop modern business websites and web applications that help organizations establish their digital presence, improve customer engagement and streamline online operations.",
        scope: [
            "Business and corporate website development",
            "Responsive website design",
            "Custom web application development",
            "Landing pages and portfolio websites",
            "Website maintenance and improvements",
            "SEO-friendly technical implementation",
        ],
        process: [
            "Requirement discussion and planning",
            "UI/UX design and approval",
            "Development and integration",
            "Testing and quality checks",
            "Deployment and handover",
        ],
        timeline:
            "Project timelines depend on the number of pages, features, integrations and overall requirements.",
        pricing:
            "Pricing is provided after understanding the project scope, functionality and technical requirements.",
        faqs: [
            {
                question: "Will my website work on mobile devices?",
                answer:
                    "Yes. Responsive layouts are considered during development to support mobile, tablet and desktop screens.",
            },
            {
                question: "Can I update website content later?",
                answer:
                    "Content management and update options can be discussed based on your website requirements.",
            },
            {
                question: "Do you provide website maintenance?",
                answer:
                    "Yes. Maintenance and ongoing technical support can be discussed as part of the project.",
            },
        ],
    },

    "custom-software-development": {
        title: "Custom Software Development",
        description:
            "Custom software applications and business management systems developed to address specific operational requirements.",
        overview:
            "We build tailored software solutions for businesses that need functionality beyond standard off-the-shelf applications.",
        scope: [
            "Business management software",
            "Custom administrative applications",
            "Workflow and process automation",
            "Database-driven applications",
            "Third-party API integrations",
            "Existing software improvements",
        ],
        process: [
            "Business requirement analysis",
            "Solution architecture and planning",
            "Software development",
            "Testing and validation",
            "Deployment and technical handover",
        ],
        timeline:
            "Development timelines depend on application complexity, modules and integrations.",
        pricing:
            "Custom quotations are prepared after evaluating the required modules and functionality.",
        faqs: [
            {
                question: "Can software be developed for our specific workflow?",
                answer:
                    "Yes. Requirements are evaluated to design software around your organization's operational processes.",
            },
            {
                question: "Can existing software be improved?",
                answer:
                    "Existing applications can be assessed for enhancements, maintenance and additional functionality.",
            },
        ],
    },

    "mobile-app-development": {
        title: "Mobile Application Development",
        description:
            "Mobile application development focused on usability, functionality and business requirements.",
        overview:
            "We help businesses plan and develop mobile applications that support customer engagement, internal operations and digital services.",
        scope: [
            "Android application development",
            "iOS application development",
            "Mobile application UI/UX",
            "Backend and API integration",
            "Database integration",
            "Application testing and maintenance",
        ],
        process: [
            "Application requirement analysis",
            "Feature planning and UI/UX",
            "Application development",
            "Device and functionality testing",
            "Deployment and handover",
        ],
        timeline:
            "Timeline depends on supported platforms, application features and integrations.",
        pricing:
            "Pricing is determined after reviewing the application requirements and development scope.",
        faqs: [
            {
                question: "Can you develop Android and iOS applications?",
                answer:
                    "Platform requirements can be discussed during project planning.",
            },
            {
                question: "Can the application connect to an existing website?",
                answer:
                    "Yes. API and backend integrations can be planned depending on the existing system.",
            },
        ],
    },

    "ai-automation": {
        title: "AI & Automation Solutions",
        description:
            "AI-powered applications, intelligent workflows and automation solutions for business operations.",
        overview:
            "We explore practical applications of artificial intelligence and automation to reduce repetitive work, improve workflows and support business productivity.",
        scope: [
            "AI-powered application development",
            "Business process automation",
            "AI chatbot and assistant solutions",
            "API and workflow integrations",
            "Document processing automation",
            "Custom AI-based solutions",
        ],
        process: [
            "Identify automation opportunities",
            "Evaluate feasibility and requirements",
            "Design the solution",
            "Development and integration",
            "Testing and implementation",
        ],
        timeline:
            "Timeline depends on the automation workflow, AI capabilities and external integrations.",
        pricing:
            "Project cost depends on complexity, AI provider usage, integrations and infrastructure requirements.",
        faqs: [
            {
                question: "Can AI automate our existing business processes?",
                answer:
                    "Potential workflows can be evaluated to determine which tasks are suitable for automation.",
            },
            {
                question: "Are third-party AI services supported?",
                answer:
                    "Integration with suitable AI services can be considered based on technical and business requirements.",
            },
        ],
    },

    "cloud-infrastructure": {
        title: "Cloud & IT Infrastructure",
        description:
            "Cloud deployment, infrastructure planning and IT solutions for business technology environments.",
        overview:
            "We assist businesses with cloud infrastructure planning, deployment and technical implementation based on their operational needs.",
        scope: [
            "Cloud deployment assistance",
            "Application hosting and deployment",
            "Infrastructure configuration",
            "Database deployment support",
            "Backup planning and configuration",
            "Infrastructure maintenance assistance",
        ],
        process: [
            "Infrastructure requirement assessment",
            "Platform and architecture planning",
            "Configuration and implementation",
            "Testing and verification",
            "Documentation and handover",
        ],
        timeline:
            "Implementation timelines depend on infrastructure size, platform selection and migration requirements.",
        pricing:
            "Pricing depends on implementation effort, cloud provider costs and ongoing support requirements.",
        faqs: [
            {
                question: "Can you help deploy an existing application?",
                answer:
                    "Yes. Existing applications can be assessed for hosting and deployment requirements.",
            },
            {
                question: "Are cloud provider charges included?",
                answer:
                    "Cloud provider charges are separate unless explicitly included in an agreed project quotation.",
            },
        ],
    },

    cybersecurity: {
        title: "Cybersecurity Solutions",
        description:
            "Security-focused IT solutions and technical guidance to help organizations strengthen their digital environments.",
        overview:
            "We help organizations evaluate technology security requirements and explore practical measures to improve their digital protection.",
        scope: [
            "Security requirement assessment",
            "Endpoint protection planning",
            "Network security solutions",
            "Firewall and web filtering solutions",
            "Security configuration assistance",
            "Cybersecurity consulting",
        ],
        process: [
            "Understand the security requirements",
            "Identify relevant risks and priorities",
            "Recommend suitable solutions",
            "Implementation and configuration",
            "Verification and documentation",
        ],
        timeline:
            "Timelines depend on the number of systems, network complexity and security requirements.",
        pricing:
            "Pricing depends on infrastructure, security products, licensing and implementation scope.",
        faqs: [
            {
                question: "Can you help secure a business network?",
                answer:
                    "Network requirements can be assessed to recommend suitable security configurations and solutions.",
            },
            {
                question: "Do security products require separate licenses?",
                answer:
                    "Some products and services require separate licenses or subscriptions. These are clarified during quotation.",
            },
        ],
    },

    "hardware-networking": {
        title: "Hardware & Networking",
        description:
            "Computer hardware assistance, networking setup and technical infrastructure support for businesses.",
        overview:
            "We provide hardware and networking assistance to help organizations establish and maintain reliable IT environments.",
        scope: [
            "Desktop and computer hardware support",
            "Hardware troubleshooting",
            "LAN networking setup",
            "Router and switch configuration",
            "Network connectivity troubleshooting",
            "IT equipment installation assistance",
        ],
        process: [
            "Understand hardware and networking needs",
            "Inspect existing infrastructure",
            "Recommend suitable solutions",
            "Setup and configuration",
            "Testing and handover",
        ],
        timeline:
            "Service timelines depend on equipment availability, issue complexity and site requirements.",
        pricing:
            "Pricing depends on hardware requirements, service effort, equipment and installation scope.",
        faqs: [
            {
                question: "Do you assist with office network setup?",
                answer:
                    "Yes. Network requirements can be evaluated for suitable LAN and connectivity solutions.",
            },
            {
                question: "Are hardware costs included?",
                answer:
                    "Hardware and equipment costs are quoted separately based on the selected products.",
            },
        ],
    },

    "it-support-amc": {
        title: "IT Support & Annual Maintenance Contracts",
        description:
            "Technical support, system maintenance and IT assistance for business technology environments.",
        overview:
            "We help businesses maintain their IT systems through technical assistance and maintenance arrangements based on agreed service requirements.",
        scope: [
            "Computer troubleshooting assistance",
            "Software installation support",
            "System maintenance",
            "Hardware issue diagnosis",
            "Network troubleshooting",
            "Annual Maintenance Contract proposals",
        ],
        process: [
            "Understand IT support requirements",
            "Assess systems and infrastructure",
            "Define service scope",
            "Agree on support arrangements",
            "Provide support as per agreed terms",
        ],
        timeline:
            "Support availability and response timelines are defined according to the agreed service arrangement.",
        pricing:
            "AMC and support pricing depends on system count, service frequency and support coverage.",
        faqs: [
            {
                question: "Do you offer annual maintenance contracts?",
                answer:
                    "AMC arrangements can be discussed based on the number of systems and required support coverage.",
            },
            {
                question: "Is onsite support available?",
                answer:
                    "Onsite support availability depends on location, service scope and scheduling.",
            },
        ],
    },

    "software-testing-qa": {
        title: "Software Testing & Quality Assurance",
        description:
            "Software testing and quality assurance services to identify issues and improve application reliability.",
        overview:
            "We help development teams evaluate application functionality, identify defects and improve software quality through structured testing activities.",
        scope: [
            "Manual functional testing",
            "Website and application testing",
            "Test case preparation",
            "Regression testing",
            "Bug reporting and documentation",
            "Basic automation testing based on project needs",
        ],
        process: [
            "Understand application requirements",
            "Prepare test scenarios",
            "Execute testing activities",
            "Document and report defects",
            "Retest fixes and share results",
        ],
        timeline:
            "Testing timelines depend on application size, features and testing coverage.",
        pricing:
            "Pricing depends on application complexity, testing requirements and engagement duration.",
        faqs: [
            {
                question: "Can you test an existing website?",
                answer:
                    "Yes. Existing websites can be evaluated based on agreed functional and compatibility testing requirements.",
            },
            {
                question: "Do you provide bug reports?",
                answer:
                    "Testing findings and identified issues can be documented and shared as part of the agreed scope.",
            },
        ],
    },

    "it-consulting": {
        title: "IT Consulting & Technology Solutions",
        description:
            "Technology consulting and IT planning to help organizations make practical technology decisions.",
        overview:
            "We help businesses understand their technology requirements and evaluate suitable software, infrastructure and digital solutions.",
        scope: [
            "IT requirement analysis",
            "Technology selection guidance",
            "Software solution planning",
            "Infrastructure recommendations",
            "Digital transformation planning",
            "Technical project consultation",
        ],
        process: [
            "Understand business objectives",
            "Review current technology environment",
            "Identify requirements and priorities",
            "Recommend suitable approaches",
            "Discuss implementation options",
        ],
        timeline:
            "Consultation and implementation timelines depend on the scope and complexity of the requirements.",
        pricing:
            "Consultation and project pricing are discussed according to the engagement scope.",
        faqs: [
            {
                question: "Can you help select suitable business software?",
                answer:
                    "Yes. Business requirements can be evaluated before recommending appropriate software options.",
            },
            {
                question: "Do you assist with implementation?",
                answer:
                    "Implementation assistance can be discussed depending on the selected solution and project scope.",
            },
        ],
    },

    "internships-project-guidance": {
        title: "Internships & Final-Year Project Guidance",
        description:
            "Technical learning opportunities and engineering project development guidance for students.",
        overview:
            "We support students in exploring practical technology concepts and developing academic projects with technical guidance based on their requirements.",
        scope: [
            "Technical internship opportunities",
            "Programming and development guidance",
            "Final-year engineering project development",
            "Project planning and implementation support",
            "Technical documentation guidance",
            "Project demonstration preparation",
        ],
        process: [
            "Understand academic and technical requirements",
            "Discuss project scope and feasibility",
            "Plan development activities",
            "Provide technical guidance and support",
            "Review implementation and documentation",
        ],
        timeline:
            "Timelines depend on the academic schedule, project complexity and agreed scope.",
        pricing:
            "Internship and project guidance fees, where applicable, are discussed before commencement.",
        faqs: [
            {
                question: "Do you support final-year engineering projects?",
                answer:
                    "Yes. Project development and technical guidance can be discussed according to the student's requirements.",
            },
            {
                question: "Can students discuss their own project ideas?",
                answer:
                    "Yes. Students can share their ideas for a feasibility and scope discussion.",
            },
        ],
    },
} satisfies Record<
    string,
    {
        title: string;
        description: string;
        overview: string;
        scope: string[];
        process: string[];
        timeline: string;
        pricing: string;
        faqs: { question: string; answer: string }[];
    }
>;

type ServiceSlug = keyof typeof services;

export function generateStaticParams() {
    return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;

    if (!Object.hasOwn(services, slug)) {
        return {
            title: "Service Not Found",
            robots: { index: false, follow: false },
        };
    }

    const service = services[slug as ServiceSlug];

    return {
        title: service.title,
        description: service.description,
        alternates: {
            canonical: `/services/${slug}`,
        },
        openGraph: {
            title: `${service.title} | ITE Tech Solutions`,
            description: service.description,
            url: `https://itetechsolutions.com/services/${slug}`,
            siteName: "ITE Tech Solutions",
            type: "website",
        },
    };
}

export default async function ServiceDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    if (!Object.hasOwn(services, slug)) {
        notFound();
    }

    const service = services[slug as ServiceSlug];

    const enquiryUrl = `/contact?service=${encodeURIComponent(service.title)}`;

    return (
        <main className="min-h-screen bg-white px-6 pb-20 pt-28 text-gray-900 dark:bg-[#0b1120] dark:text-white md:px-12">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/services"
                    className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 dark:text-cyan-400"
                >
                    <ArrowLeft size={17} />
                    All Services
                </Link>

                <section className="rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5 md:p-14">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                        <ShieldCheck size={17} />
                        ITE Tech Solutions
                    </div>

                    <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
                        {service.title}
                    </h1>

                    <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                        {service.description}
                    </p>

                    <Link
                        href={enquiryUrl}
                        className="mt-9 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
                    >
                        Discuss Your Requirements
                        <ArrowRight size={18} />
                    </Link>
                </section>

                <section className="mt-16 grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
                    <div>
                        <h2 className="text-3xl font-bold">Service Overview</h2>
                        <p className="mt-5 text-base leading-8 text-gray-600 dark:text-gray-300">
                            {service.overview}
                        </p>

                        <h2 className="mt-12 text-3xl font-bold">What We Offer</h2>

                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                            {service.scope.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 rounded-2xl border border-gray-200 p-4 dark:border-white/10"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-cyan-500"
                                    />
                                    <span className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <h2 className="mt-14 text-3xl font-bold">
                            Our Working Process
                        </h2>

                        <div className="mt-7 space-y-5">
                            {service.process.map((step, index) => (
                                <div key={step} className="flex items-start gap-4">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                                        {index + 1}
                                    </div>
                                    <p className="pt-1 text-gray-700 dark:text-gray-300">
                                        {step}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <aside className="space-y-6">
                        <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-white/10 dark:bg-white/5">
                            <div className="flex items-center gap-3">
                                <Clock3 className="text-cyan-500" size={24} />
                                <h2 className="text-xl font-bold">Project Timeline</h2>
                            </div>
                            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                                {service.timeline}
                            </p>
                        </div>

                        <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-white/10 dark:bg-white/5">
                            <h2 className="text-xl font-bold">Pricing & Quotation</h2>
                            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                                {service.pricing}
                            </p>
                            <p className="mt-4 text-xs leading-6 text-gray-500 dark:text-gray-400">
                                Final scope, deliverables, pricing and timelines are confirmed
                                through a mutually agreed project quotation.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-600 p-7 text-white">
                            <h2 className="text-2xl font-bold">
                                Need a Solution?
                            </h2>
                            <p className="mt-3 text-sm leading-7 text-blue-50">
                                Share your requirements with our team to discuss a suitable
                                technical approach.
                            </p>
                            <Link
                                href={enquiryUrl}
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:-translate-y-1"
                            >
                                Send an Enquiry
                                <MessageCircle size={17} />
                            </Link>
                        </div>
                    </aside>
                </section>

                <section className="mt-16">
                    <h2 className="text-3xl font-bold">
                        Frequently Asked Questions
                    </h2>

                    <div className="mt-7 space-y-4">
                        {service.faqs.map((faq) => (
                            <details
                                key={faq.question}
                                className="group rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/5"
                            >
                                <summary className="cursor-pointer list-none font-semibold text-gray-900 dark:text-white">
                                    <span className="flex items-center justify-between gap-4">
                                        {faq.question}
                                        <span className="text-xl text-cyan-500 transition-transform group-open:rotate-45">
                                            +
                                        </span>
                                    </span>
                                </summary>
                                <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-300">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="mt-16 rounded-3xl bg-gradient-to-r from-blue-700 to-cyan-600 px-7 py-14 text-center text-white md:px-14">
                    <h2 className="text-3xl font-extrabold md:text-4xl">
                        Let&apos;s Discuss Your Project
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-50">
                        Contact ITE Tech Solutions to discuss your requirements and
                        explore the right approach for your project.
                    </p>
                    <Link
                        href={enquiryUrl}
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1"
                    >
                        Request Consultation
                        <ArrowRight size={18} />
                    </Link>
                </section>
            </div>
        </main>
    );
}