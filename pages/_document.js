import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Paid-traffic quiz funnel: keep out of search results, canonical to the main site */}
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://carnationhomehealth.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
