import type { Metadata } from "next";

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./constants";
import { absoluteUrl } from "./routes";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  ogImagePath?: string;
  noIndex?: boolean;
};

/**
 * Shared metadata helper for App Router pages (titles, canonical, OG, Twitter).
 */
export function buildPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  ogImagePath = "/images/profile/sheik-placeholder.svg",
  noIndex = false,
}: BuildMetadataInput = {}): Metadata {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_TITLE;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(ogImagePath);

  return {
    title: pageTitle,
    description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    keywords: [
      "Senior Full Stack Developer UAE",
      "Senior .NET Developer Abu Dhabi",
      ".NET Technical Lead Dubai",
      "Solution Architect UAE",
      "ASP.NET Core Developer",
      "Angular Developer",
      "Microservices Architect",
      "AI Application Developer",
      "Sheik Abdul Khadar",
    ],
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_AE",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 480,
          height: 480,
          alt: `${SITE_NAME} professional profile`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [imageUrl],
    },
  };
}
