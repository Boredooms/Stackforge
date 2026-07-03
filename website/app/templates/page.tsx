import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { TemplateGallery } from "@/components/templates/template-gallery";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Browse pre-validated stack templates for SaaS apps, AI chat apps, dashboards, blogs, and more. Load any template straight into the generator.",
};

export default function TemplatesPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
          <div className="mb-12 lg:mb-16 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Templates
            </h1>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              Pre-validated stack blueprints. Pick one to load it straight into the generator —
              framework, database, auth, and deployment already wired together.
            </p>
          </div>

          <TemplateGallery />
        </div>
      </main>
    </>
  );
}
