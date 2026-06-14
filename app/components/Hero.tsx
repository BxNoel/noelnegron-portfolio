import Image from "next/image";
import { siteConfig } from "../data/portfolio";
import CursorTileSpotlight from "./CursorTileSpotlight";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <CursorTileSpotlight />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-blue-50/60 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
              Software Engineer @ LinkedIn
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Noel Negron
              </span>
            </h1>

            <p className="mt-6 text-xl font-medium text-slate-700 sm:text-2xl">
              {siteConfig.title}{" "}
              <span className="text-blue-600">@ {siteConfig.company}</span>
            </p>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              {siteConfig.bio}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-blue-600/30"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs shrink-0 lg:max-w-sm">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-400/20 to-blue-600/20 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border-2 border-blue-100 bg-white p-2 shadow-xl shadow-blue-900/5">
              <div className="relative aspect-square h-80 overflow-hidden rounded-xl bg-blue-50">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.profileImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 320px, 384px"
              />
            </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
