import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
  images: {
    remotePatterns: [new URL('https://abs.twimg.com/sticky/default_profile_images/default_profile_x96.png'), new URL('https://lh3.googleusercontent.com/**  ')],
  },
};

export default nextConfig;
