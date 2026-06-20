import { getIndustryBySlug, industries } from "@/lib/data";
import IndustryClient from "./IndustryClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return industries.map((ind) => ({
    slug: ind.slug,
  }));
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const industry = getIndustryBySlug(resolvedParams.slug);

  if (!industry) {
    notFound();
  }

  return <IndustryClient industry={industry} />;
}
