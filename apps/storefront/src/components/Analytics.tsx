import Script from "next/script";

/**
 * GA4 + Google Ads tags. Reads NEXT_PUBLIC_GA_ID (GA4) and
 * NEXT_PUBLIC_GOOGLE_ADS_ID (Google Ads, e.g. "AW-18303917339"), each set per
 * region on the Vercel project. Renders nothing when both are unset.
 */
export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const ads = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  if (!ga && !ads) return null;
  const loaderId = ga || ads;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${loaderId}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${
          ga ? `gtag('config','${ga}');` : ""
        }${ads ? `gtag('config','${ads}');` : ""}`}
      </Script>
    </>
  );
}
