import educationData from "@/data/education.json";

export default function EducationSection() {
    return (
        <section id="education" className="scroll-mt-16 lg:scroll-mt-24">
            <div className="group/list">
                {educationData.education.map((item) => (
                    <div
                        key={item.id}
                        className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-80 lg:group-hover/list:opacity-50 mb-12"
                    >
                        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

                        {/* Time Column */}
                        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                            {item.period}
                        </header>

                        <div className="z-10 sm:col-span-6">
                            <h3 className="font-medium leading-snug text-slate-200">
                                <div className="inline-flex items-baseline font-medium leading-tight text-slate-200 group-hover:text-teal-300 focus-visible:text-teal-300 text-base">
                                    <span>{item.title}</span>
                                </div>
                            </h3>

                            <p className="mt-2 text-sm leading-normal text-slate-400">
                                {item.institute}
                                <br />
                                {item.metaLabel}: {item.metaValue}
                                <br />
                                Result: {item.result}
                            </p>

                            <ul
                                className="mt-4 flex flex-wrap"
                                aria-label="Education details"
                            >
                                {item.tags.map((tag) => (
                                    <li key={tag} className="mr-1.5 mt-2">
                                        <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                            {tag}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}