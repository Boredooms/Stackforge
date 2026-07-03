import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { GeneratorWizard } from "@/components/wizard/generator-wizard";

export const metadata: Metadata = {
  title: "Stack Generator",
  description:
    "Generate a complete, compatibility-checked project setup with the right commands for your chosen stack, package manager, and deployment target.",
};

export default function GeneratePage() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
          {/* Page header */}
          <div className="mb-12 lg:mb-16 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Stack Generator
            </h1>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              Select your stack layer by layer. Commands generate live as you choose,
              validated against a compatibility engine before you run anything.
            </p>
          </div>

          {/* Wizard */}
          <GeneratorWizard />
        </div>
      </main>
    </>
  );
}
