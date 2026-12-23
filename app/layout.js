import "./globals.css";
import { Providers } from "../components/Providers";

export const metadata = {
  title: "Naulomatic | Considered coffee and kitchen appliances",
  description: "Premium coffee machines, kitchen appliances and freshly roasted coffee for Australian homes.",
};

const clearLocatorAttribute = `(function(){var head=document.head;if(!head)return;var clear=function(){if(head.hasAttribute("data-locator-hook-status-message")){head.removeAttribute("data-locator-hook-status-message");}};clear();var observer=new MutationObserver(clear);observer.observe(head,{attributes:true,attributeFilter:["data-locator-hook-status-message"]});window.addEventListener("load",function(){setTimeout(function(){observer.disconnect();},2500);});})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: clearLocatorAttribute }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@360;450;560;650&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
