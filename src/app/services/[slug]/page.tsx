import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { servicePages, getServicePage } from "@/data/servicePages";

export const dynamicParams = false;

export async function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return { title: "Service Not Found" };

  const title = `${service.title} Services | Xink Digitals`;
  return {
    title: { absolute: title },
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      siteName: "Xink Digitals",
      type: "website",
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: service.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function ServicePageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  return <ServiceDetail service={service} />;
}
