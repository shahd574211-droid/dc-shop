import { siteConfig } from "@/lib/site-config";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: "ar-IQ",
    telephone: siteConfig.phoneTel.replace("tel:", ""),
    sameAs: [siteConfig.instagramUrl, siteConfig.tiktokUrl],
  };

  /** منع كسر وسم &lt;script&gt; إذا احتوت حقول الموقع على "&lt;/script&gt;" */
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
