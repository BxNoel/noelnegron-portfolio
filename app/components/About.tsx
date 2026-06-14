import { siteConfig } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          label="About"
          title="Building software that makes an impact"
          description="I focus on writing clean, maintainable code and solving complex problems at scale."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-8 lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate-600">
              {siteConfig.bio} I enjoy working across the stack — from designing
              APIs and data models to crafting intuitive interfaces. Outside of
              work, I&apos;m always exploring new technologies and contributing
              to open-source projects.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { label: "Location", value: siteConfig.location },
              { label: "Role", value: `${siteConfig.title} @ ${siteConfig.company}` },
              { label: "Focus", value: "Backend & Full-Stack" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {item.label}
                </p>
                <p className="mt-1 font-medium text-slate-800">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
