import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalDocuments } from "@/features/legal/data/legalDocuments";

export function generateStaticParams() {
  return Object.keys(legalDocuments).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const document = legalDocuments[slug];

  return document
    ? { title: `${document.title} — Le Carnet`, description: document.intro }
    : { title: "Document introuvable — Le Carnet" };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const document = legalDocuments[slug];

  if (!document) {
    notFound();
  }

  return (
    <main className="section-shell legal-page-main">
      <article className="legal-page">
        <p className="eyebrow">Informations légales</p>
        <h1 className="display-title">{document.title}</h1>

        <p className="legal-lead">{document.intro}</p>

        {document.sections.map((section) => (
          <section className="legal-section" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
