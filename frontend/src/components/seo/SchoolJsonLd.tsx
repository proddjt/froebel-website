import { getGeneralInfo } from "@/data/general-info";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { siteURL } from "@/lib/site-url";

/**
 * schema.org `School` data for search engines (name, address, social profiles…), from the
 * Payload `general-info` global. Uses only cached data, so it is part of the prerendered shell.
 * https://developers.google.com/search/docs/appearance/structured-data/local-business
 */
export async function SchoolJsonLd() {
  const { data, error } = await getGeneralInfo(DEFAULT_LOCALE);
  if (error !== null || !data.identity?.name) return null;

  const { identity, address, social } = data;
  const sameAs = [social?.facebook, social?.instagram].filter(Boolean);

  const school = {
    "@context": "https://schema.org",
    "@type": "School",
    name: identity.name,
    alternateName: identity.fullName,
    legalName: identity.legalName,
    description: data.description,
    url: siteURL(),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      postalCode: address.postalCode,
      addressLocality: address.city,
      addressRegion: address.province,
      addressCountry: address.country,
    },
    ...(sameAs.length > 0 && { sameAs }),
  };

  return (
    <script
      type="application/ld+json"
      // `<` escaped so text from the CMS can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(school).replace(/</g, "\u003c") }}
    />
  );
}
