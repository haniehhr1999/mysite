import type { NextConfig } from "next";

// const nextConfig: NextConfig = {

// };

// export default nextConfig;


const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  // سایر تنظیمات شما
};

module.exports = withNextIntl(nextConfig);
