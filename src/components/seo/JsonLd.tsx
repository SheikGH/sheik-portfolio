import { profile } from "@/data/profile";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import { absoluteUrl } from "@/lib/routes";
import { isConfiguredEmail, isConfiguredHttpUrl } from "@/lib/links";

/**
 * Schema.org Person + WebSite JSON-LD for recruiter/search engines.
 * Data is fully controlled by our modules (no unsanitized user HTML).
 */
export function JsonLd() {
  const sameAs = [profile.githubUrl];
  if (isConfiguredHttpUrl(profile.linkedInUrl)) {
    sameAs.push(profile.linkedInUrl);
  }

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: profile.fullName,
    url: SITE_URL,
    jobTitle: profile.professionalTitle,
    description: SITE_DESCRIPTION,
    image: absoluteUrl(profile.profileImageSrc),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    sameAs,
  };

  if (isConfiguredEmail(profile.email)) {
    person.email = profile.email;
  }

  const website = {
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en-AE",
    publisher: {
      "@id": absoluteUrl("/#person"),
    },
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [website, person],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
