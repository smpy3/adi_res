import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPO_NAME ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  assetPrefix: isGitHubPages && repoName ? `/${repoName}/` : undefined,
  basePath: isGitHubPages && repoName ? `/${repoName}` : "",
};

export default nextConfig;
