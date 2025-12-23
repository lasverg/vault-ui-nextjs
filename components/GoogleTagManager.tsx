import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

function GoogleTagManager() {
  if (!GTM_ID) return null;

  return (
    <>
      <Script id="gtm-loader" strategy="afterInteractive" src="/google-tag-manager.js" data-id={GTM_ID} />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="gtm"
        />
      </noscript>
    </>
  );
}

export default GoogleTagManager;
