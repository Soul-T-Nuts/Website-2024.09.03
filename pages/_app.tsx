import "../components/plasmic/elegant_new_website_test_3_9_24/plasmic.css"; // plasmic-import: 9XM4zeTVVyXosWSTzSvkg2/projectcss
import "@/styles/globals.css";
import { PlasmicRootProvider } from "@plasmicapp/react-web";
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Head from "next/head";
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <PlasmicRootProvider Head={Head}>
      <Component {...pageProps} />
      <Analytics />
      <SpeedInsights />
    </PlasmicRootProvider>
  );
}
