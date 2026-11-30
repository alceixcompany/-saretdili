"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

const containerId = "GTM-KNV5BL27";
const tagManagerOrigin = "https://www.googletagmanager.com";

export default function GoogleTagManager() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <noscript>
        <iframe
          src={`${tagManagerOrigin}/ns.html?id=${containerId}`}
          title="Google Tag Manager"
          width="0"
          height="0"
          hidden
        />
      </noscript>
      <Script id="ele-ele-tag-manager" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
          (function () {
            var script = document.createElement('script');
            script.async = true;
            script.src = '${tagManagerOrigin}/gtm.js?id=${containerId}';
            document.head.appendChild(script);
          })();
        `}
      </Script>
    </>
  );
}
