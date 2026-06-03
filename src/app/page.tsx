import { GeneratorForm } from "@/components/GeneratorForm";

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-6 text-[#191f1c] sm:px-8 lg:px-12">
      <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-7xl flex-col">
        <header className="flex flex-col gap-4 border-b border-[#1d2d28]/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#8d6b32]">
              Internal concept studio
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#111816] sm:text-5xl">
              SKS + ThinQ ON Scene Generator
            </h1>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#47534f]">
            <span className="h-px w-10 bg-[#8d6b32]" />
            Premium appliance narrative builder
          </div>
        </header>

        <GeneratorForm />
      </section>
    </main>
  );
}
