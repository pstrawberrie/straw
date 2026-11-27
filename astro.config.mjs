// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import CONSTS from "./consts.js";

import icon from 'astro-icon';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: CONSTS.SITE_URL,
  integrations: [
    icon(),
    mdx(),
    sitemap({
      // example of removing pages via filter
      filter: (page) =>
        page !== "https://example.com/secret-vip-lounge-1/" &&
        page !== "https://example.com/secret-vip-lounge-2/" &&
        page !== "https://example.com/secret-vip-lounge-3/" &&
        page !== "https://example.com/secret-vip-lounge-4/",
    }),
  ],

  // Fonts
  fonts: [
    {
      provider: fontProviders.local(),
      name: "KCBubbleShack",
      cssVariable: "--font-title",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/KCBubbleShackRegular.woff2"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
      fallbacks: ["Arial", "sans-serif"],
    },
    {
      provider: fontProviders.local(),
      name: "KCCSSans",
      cssVariable: "--font-title-alt",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/KCCSSansRegular.woff2"],
            weight: "normal",
            style: "normal",
          },
        ],
      },
      fallbacks: ["Arial", "sans-serif"],
    },
  ]
});
