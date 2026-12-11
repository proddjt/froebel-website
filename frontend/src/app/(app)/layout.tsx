import "../globals.css";

import "@fontsource-variable/nunito";

import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dropzone/styles.css";

import type { Metadata } from "next";
import { mantineHtmlProps } from "@mantine/core";
import { Providers } from "@/components/layout/Providers";

import { getGeneralInfo } from "@/data/general-info";
import { DEFAULT_LOCALE, LOCALE_TAGS } from "@/i18n/config";
import { isProductionDeploy, siteURL } from "@/lib/site-url";

/** Site-wide metadata from the Payload `general-info` global, in the default locale. */
export async function generateMetadata(): Promise<Metadata> {
  const base: Metadata = {
    metadataBase: new URL(siteURL()),
    // Preview deployments and local runs must not be indexed.
    robots: isProductionDeploy() ? undefined : { index: false, follow: false },
  };

  const { data, error } = await getGeneralInfo(DEFAULT_LOCALE);
  // Global not reachable or not filled in yet in /admin: no site-wide metadata rather than a crash.
  if (error !== null || !data.identity?.name) {
    if (error !== null) console.error(error);
    return base;
  }

  const { name, fullName } = data.identity;
  return {
    ...base,
    title: { default: name, template: `%s | ${name}` },
    description: data.description,
    applicationName: name,
    openGraph: {
      type: "website",
      locale: LOCALE_TAGS[DEFAULT_LOCALE].replace("-", "_"),
      siteName: fullName,
      title: name,
      description: data.description,
    },
  };
}

export default function FroebelLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" {...mantineHtmlProps}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
