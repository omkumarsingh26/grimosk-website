import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // app.grimosk.com -> the AurumQuant Streamlit app. Streamlit's free tier
      // can't serve a custom domain over HTTPS, so point the `app` subdomain's
      // DNS at this Vercel project and let it forward visitors.
      {
        source: "/:path*",
        has: [{ type: "host", value: "app.grimosk.com" }],
        destination: "https://aurumquant.streamlit.app",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
