import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // "/" → "/home" is done here, before rendering. A page that only calls
  // redirect() can't be rendered, so instant-navigation validation fails on it.
  async redirects() {
    return [{ source: "/", destination: "/home", permanent: true }];
  },
  images: {
    // Media uploaded through Payload is served from Supabase Storage.
    remotePatterns: supabaseHost
      ? [
          {
            protocol: "https",
            hostname: supabaseHost,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
};

export default withPayload(nextConfig);
