import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-slate-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          label="Experience"
          title="Professional journey"
          description="My path from internships to full-time engineering at LinkedIn."
        />

        <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-[19px] before:w-px before:bg-blue-200 lg:before:left-1/2 lg:before:-translate-x-px">
          {experience.map((job, index) => (
            <article
              key={job.id}
              className={`relative flex flex-col gap-6 lg:flex-row ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              <div className="hidden lg:block lg:w-1/2" />

              <div
                className={`absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-200 bg-white lg:left-1/2 lg:-translate-x-1/2 ${
                  job.current ? "border-blue-500 bg-blue-600" : ""
                }`}
              >
                <div
                  className={`h-3 w-3 rounded-full ${
                    job.current ? "bg-white" : "bg-blue-400"
                  }`}
                />
              </div>

              <div
                className={`ml-14 lg:ml-0 lg:w-1/2 ${
                  index % 2 === 0 ? "lg:pr-12" : "lg:pl-12"
                }`}
              >
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {job.role}
                      </h3>
                      <p className="mt-1 font-medium text-blue-600">
                        {job.company}
                      </p>
                    </div>
                    {job.current && (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                    <span>{job.period}</span>
                    <span>·</span>
                    <span>{job.location}</span>
                  </div>

                  <p className="mt-4 text-slate-600">{job.description}</p>

                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-sm text-slate-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
