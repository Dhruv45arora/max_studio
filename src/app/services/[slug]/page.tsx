import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Burst } from "@/components/marks";
import { getRedirect, getServiceBySlug, getServices, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import ServiceLoading from "./loading";
import styles from "./service.module.css";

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
    <Suspense fallback={<ServiceLoading />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const services = await getServices();
  const index = services.findIndex((item) => item.slug === slug);
  const service = services[index];
  if (!service) {
    const redirectTo = await getRedirect(`/services/${slug}`);
    if (redirectTo) permanentRedirect(redirectTo);
    notFound();
  }

  const next = services[(index + 1) % services.length];

  return (
    <article className={`wrap ${styles.page}`} data-service={slug}>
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
      {service.faqs.length > 0 && (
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
      )}

      <header>
        <div className={`eyebrow ${styles.meta}`}>
          <Link href="/services"><Arrow className={styles.back} /> All services</Link>
          <span>{String(index + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
        </div>
        <h1 className={`headline ${styles.title}`} data-reveal>{service.title}</h1>
      </header>
      <div className={styles.lead}>
        <div data-reveal="mask">
          <FramedImage
            src={service.imageUrl}
            alt={service.imageAlt}
            slot={`service-${service.slug}`}
            sizes="(min-width: 900px) 56vw, 92vw"
            className={styles.still}
            priority
          />
        </div>
        <div className={styles.intro} data-reveal>
          <p>{service.description}</p>
          <Link
            href={`/contact?type=${encodeURIComponent(service.title)}`}
            className="pill"
            data-magnetic
          >
            Discuss your project <Arrow />
          </Link>
        </div>
      </div>

      {service.processHtml && (
        <section className={styles.chapter}>
          <h2 data-reveal>Our <span className="serif">process</span></h2>
          <div
            className={styles.process}
            data-reveal
            dangerouslySetInnerHTML={{ __html: service.processHtml }}
          />
        </section>
      )}
      {service.faqs.length > 0 && (
        <section className={styles.chapter}>
          <h2 data-reveal>FAQs<Burst className={styles.burst} /></h2>
          <div data-reveal>
            {service.faqs.map((faq) => (
              <details className={styles.question} key={faq.id} name="service-faq">
                <summary>{faq.question}<span aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {services.length > 1 && (
        <Link href={`/services/${next.slug}`} className={styles.next} data-reveal>
          <span className="eyebrow">Next service</span>
          <span>{next.title}</span>
          <Arrow />
        </Link>
      )}
    </article>
  );
}
