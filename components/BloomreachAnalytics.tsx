'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import { BLOOMREACH_PROJECT_TOKEN, BLOOMREACH_API_TARGET, trackPageView } from '@/lib/bloomreach';

function BloomreachPageTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Track page view on route change
    trackPageView(pathname, {
      url: typeof window !== 'undefined' ? window.location.href : '',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    });
  }, [pathname, searchParams]);

  return null;
}

// Build the Bloomreach SDK initialization script
function getBloomreachScript() {
  return `
    !function(e,n,t,i,o,r){function c(e){if("number"!=typeof e)return e;var n=new Date;return new Date(n.getTime()+1e3*e)}var a=4e3,s="xnpe_async_hide";function p(e){return e.reduce((function(e,n){return e[n]=function(){e._.push([n.toString(),arguments])},e}),{_:[]})}function m(e,n,t){var i=t.createElement(n);i.src=e;var o=t.getElementsByTagName(n)[0];o.parentNode.insertBefore(i,o)}function l(e){return"[object Date]"===Object.prototype.toString.call(e)}r.target=r.target||"https://api.exponea.com",r.file_path=r.file_path||r.target+"/js/exponea.min.js",o[n]=p(["anonymize","initialize","identify","getSegments","update","track","trackLink","trackEnhancedEcommerce","getHtml","showHtml","showBanner","showWebLayer","ping","getAbTest","loadDependency","getRecommendation","reloadWebLayers","_preInitialize","_initializeConfig"]),o[n].notifications=p(["isAvailable","isSubscribed","subscribe","unsubscribe"]),o[n].segments=p(["subscribe"]),o[n]["snippetVersion"]="v3.0.0",function(e,n,t){e[n]["_"+t]={},e[n]["_"+t].nowFn=Date.now,e[n]["_"+t].snippetStartTime=e[n]["_"+t].nowFn()}(o,n,"performance"),function(e,n,t,i,o,r){e[o]={sdk:e[n],sdkObjectName:n,skip498:!0,start:function(t){var o=this;function p(){var t,a,p;(p=(t=document.getElementById(s))?t.parentElement:null)&&p.removeChild(t),e[n].start(o.config,c(i)),function(e,n,t){var i,o;if(o=n.start,!n.isClientLoaded()){for(i in n)if(["isClientLoaded","start","config","invokeCallbacks","_preInitialize","_initializeConfig"].indexOf(i)<0)if(t.indexOf(i)<0){if("function"!=typeof n[i])continue;n[i]=function(){console.warn("The function you called is only available after Bloomreach SDK is fully initialized, and it was not the case when this function was called. Please, use the exponea.start callback, documented at https://documentation.bloomreach.com/engagement/docs/web-integration. Called function:",i)}}else(a=e[i]=e[i]||[]).push.apply(a,n._[i]||[]),delete n._[i];if(o){var c=n.start;n.start=function(e,n){o.apply(this,arguments),c.apply(this,arguments)}}}else n.invokeCallbacks&&n.invokeCallbacks()}(e[n]._,e[n],t||[])}e.setTimeout((function(){m(r,n="script",e.document)}),a),e.addEventListener("exponea:sdk:loaded",(function(){clearTimeout(a),p()}));var a=e.setTimeout((function(){!function(e,n,t){var i=t.createElement(n);i.id=s,t.head.appendChild(i);var o=t.createElement("style");o.innerHTML="#"+s+"{opacity: 0 !important}",i.appendChild(o)}(0,"div",e.document),console.warn("Bloomreach SDK load timeout. Please, check your configuration or contact our support. Waiting for the SDK to be downloaded..."),a=e.setTimeout((function(){console.warn("It seems like Bloomreach SDK was not loaded properly. Please, check your configuration or contact our support. Stopping SDK load waiting...")}),2*r.timeout)}),e[n]._["performance"].snippetStartTime+r.timeout-e[n]._["performance"].nowFn())},config:{}}}}(o,n,0,r.timeout,"exponea_config",r),function(e,n){e[n].start=function(t){return e[n].config=t,e.dispatchEvent(new Event("exponea:sdk:loaded")),{then:function(t){e.addEventListener("exponea:sdk:started",(function(){t&&t()}))}}},e.addEventListener("exponea:sdk:start",(function(){e[n].invokeCallbacks&&e[n].invokeCallbacks()}))}(o,n),o[n]._preInitialize(r),o[n].start({
      token: "${BLOOMREACH_PROJECT_TOKEN}",
      target: "${BLOOMREACH_API_TARGET}",
      track: {
        visits: true,
        google_analytics: false
      }
    })}(document,"exponea",0,3e4,window,{target:"${BLOOMREACH_API_TARGET}",timeout:3e4});
  `;
}

export default function BloomreachAnalytics() {
  return (
    <>
      {/* Bloomreach Engagement SDK */}
      <Script
        id="bloomreach-sdk"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: getBloomreachScript() }}
      />
      
      {/* Track page views on route changes */}
      <Suspense fallback={null}>
        <BloomreachPageTracker />
      </Suspense>
    </>
  );
}
