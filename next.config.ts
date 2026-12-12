import type { NextConfig } from "next";

// GitHub Pages serves the site from a repo subpath (/portfolio_me) and can only
// host static files. These overrides are applied ONLY when GITHUB_PAGES=true,
// which is set exclusively in the GitHub Actions workflow.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = "/portfolio_me";

const projectOrigins = {
  "deadline-aware-perception-replay": "https://deadline-aware-perception-replay.vercel.app",
  "fleet-release-console": "https://fleet-release-console.vercel.app",
};

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
        assetPrefix: basePath,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
        // These demos load relative assets, so their entry URLs need a slash.
        skipTrailingSlashRedirect: true,
        async redirects() {
          const projects = Object.keys(projectOrigins).join("|");
          return [
            {
              // Match only the bare path, including after Next.js adds its optional slash.
              source: `/:project((?:${projects})$)`,
              destination: "/:project/",
              permanent: true,
            },
          ];
        },
        async rewrites() {
          return Object.entries(projectOrigins).map(([project, origin]) => ({
            source: `/${project}/:path*`,
            destination: `${origin}/:path*`,
          }));
        },
      }),
};

export default nextConfig;
