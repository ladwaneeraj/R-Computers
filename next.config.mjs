/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages.
  output: "export",
  // GitHub Pages serves the site from /<repo-name>/ unless a custom domain is used.
  // The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/R-Computers automatically.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
