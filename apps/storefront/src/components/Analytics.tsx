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
      {/*
       * Plain <script> rather than next/script. React 19 hoists a script with
       * `async src` into <head> of the server-rendered HTML, emitting the real
       * gtag snippet Google's tag detector looks for.
       *
       * next/script could not do this: afterInteractive injected the tag
       * client-side (the id landed ~38KB into the document, inside Next's
       * serialized flight data, with no <script> element at all), and
       * beforeInteractive only emitted a <link rel="preload"> plus a
       * self.__next_s bootstrap in <body>. Google reported the Ads tag as
       * "not installed" in both cases even though it fired for real visitors —
       * the same reason GA-based site verification failed earlier.
       */}
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${loaderId}`}
      />
      <script
        id="gtag-init"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${
            ga ? `gtag('config','${ga}');` : ""
          }${ads ? `gtag('config','${ads}');` : ""}`,
        }}
      />
    </>
  );
}
