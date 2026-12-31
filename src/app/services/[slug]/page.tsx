import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { getRedirect, getServiceBySlug, getServices, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [settings, service] = await Promise.all([
    getSettings(),
    getServiceBySlug(slug),
  ]);
  if (!service) {
    const redirectTo = await getRedirect(`/services/${slug}`);
    if (redirectTo) permanentRedirect(redirectTo);
    notFound();
  }
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    settings,
    image: service.imageUrl,
    imageAlt: service.imageAlt,
  });
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ServiceFallback />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

function ServiceFallback() {
  return (
    <article className="page-gutter py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-slate">Services</p>
      <h1 className="display mt-3 text-5xl md:text-8xl">Service</h1>
    </article>
  );
}

async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    const redirectTo = await getRedirect(`/services/${slug}`);
    if (redirectTo) permanentRedirect(redirectTo);
    notFound();
  }

  return (
    <article className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: { "@type": "Organization", name: SITE_NAME },
          areaServed: "Dehradun, Uttarakhand",
          image: absoluteUrl(service.imageUrl),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />

      <p className="text-sm uppercase tracking-[0.2em] text-slate">
        <Link href="/services">Services</Link>
      </p>
      <h1 className="display mt-3 text-5xl md:text-8xl">{service.title}</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <FramedImage
          src={service.imageUrl}
          alt={service.imageAlt}
          slot={`service-${service.slug}`}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="aspect-[16/10]"
        />
        <div>
          <p className="text-lg">{service.description}</p>
          <Link
            href={`/contact?type=${encodeURIComponent(service.title)}`}
            className="mt-8 inline-block border border-pine bg-pine px-5 py-3 text-sm uppercase tracking-[0.16em] text-mist"
          >
            Enquire about {service.title}
          </Link>
        </div>
      </div>

      <section className="mt-16 max-w-3xl">
        <h2 className="display text-4xl">Process</h2>
        <div
          className="prose-film mt-4"
          dangerouslySetInnerHTML={{ __html: service.processHtml }}
        />
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="display text-4xl">Questions</h2>
        <dl className="mt-6 space-y-6">
          {service.faqs.map((faq) => (
            <div key={faq.id} className="border-t border-[var(--frame)] pt-4">
              <dt className="font-medium">{faq.question}</dt>
              <dd className="mt-2 text-slate">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
