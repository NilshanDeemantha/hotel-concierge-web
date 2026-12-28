import Script from "next/script";
import { GOOGLE_TAG_ID } from "@/config/env";

/**
 * Google Tag Manager. Google records the full address of each page it loads on, so it is added page by page:
 * never on sign-up (invite links carry a secret token), log-in or the staff consoles.
 */
export function GoogleTag() {
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`} strategy="afterInteractive" />
    </>
  );
}
