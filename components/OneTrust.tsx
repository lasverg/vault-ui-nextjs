/* eslint-disable @next/next/no-before-interactive-script-outside-document */
import Script from "next/script";

const ONE_TRUST_DOMAIN_ID = process.env.NEXT_PUBLIC_ONETRUST_DOMAIN_ID;

const CATEGORY_IDS = {
  ads: process.env.NEXT_PUBLIC_ONETRUST_CAT_ADS ?? "C0004",
  analytics: process.env.NEXT_PUBLIC_ONETRUST_CAT_ANALYTICS ?? "C0002",
  functional: process.env.NEXT_PUBLIC_ONETRUST_CAT_FUNCTIONAL ?? "C0003",
  personalization: process.env.NEXT_PUBLIC_ONETRUST_CAT_PERSONALIZATION ?? "C0005",
};

function OneTrust() {
  return (
    <>
      <Script id="gtm-consent-defaults" strategy="beforeInteractive" src="/gtm-consent-defaults.js" />

      {ONE_TRUST_DOMAIN_ID ? (
        <Script
          id="onetrust-sdk"
          src={`https://cdn.cookielaw.org/consent/${ONE_TRUST_DOMAIN_ID}/otSDKStub.js`}
          data-document-language="true"
          data-framework="IABGPP"
          strategy="beforeInteractive"
          charSet="UTF-8"
        />
      ) : null}

      <Script
        id="onetrust-consent-bridge"
        strategy="beforeInteractive"
        src="/onetrust-consent-bridge.js"
        data-cat-ads={CATEGORY_IDS.ads}
        data-cat-analytics={CATEGORY_IDS.analytics}
        data-cat-functional={CATEGORY_IDS.functional}
        data-cat-personalization={CATEGORY_IDS.personalization}
      />
    </>
  );
}

export default OneTrust;
