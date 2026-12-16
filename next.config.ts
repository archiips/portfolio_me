import type { NextConfig } from "next";

// GitHub Pages serves the site from a repo subpath (/portfolio_me) and can only
// host static files. These overrides are applied ONLY when GITHUB_PAGES=true,
// which is set exclusively in the GitHub Actions workflow.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = "/portfolio_me";

const projectDestinations = {
  "deadline-aware-perception-replay": "https://deadline-aware-perception-replay.vercel.app",
  "fleet-release-console": "https://fleet-release-console.vercel.app",
  neuroverse: "https://neuroverse-dusky.vercel.app/neuroverse",
  roadlens: "https://archiips.github.io/roadlens",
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
          const projects = Object.keys(projectDestinations).join("|");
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
          return Object.entries(projectDestinations).map(([project, baseUrl]) => ({
            source: `/${project}/:path*`,
            destination: `${baseUrl}/:path*`,
          }));
        },
      }),
};

export default nextConfig;
