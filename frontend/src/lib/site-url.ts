/**
 * Where this deployment of the site lives. It depends on the environment, not on content,
 * so it is not in Payload: a preview deployment must not claim to be the live site.
 *
 * In order: SITE_URL if set; on Vercel, the production domain for Production deploys and
 * the deployment's own URL for Preview; locally, http://localhost:3000.
 */
export function siteURL(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelHost = isProductionDeploy()
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}

/** True only on Vercel Production deploys: everything else (Preview, local) is kept out of search engines. */
export function isProductionDeploy(): boolean {
  return process.env.VERCEL_TARGET_ENV === "production";
}
