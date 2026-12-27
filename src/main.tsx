import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';

function setAttributes(element: Element, attributes: Record<string, string>) {
  for (const [name, value] of Object.entries(attributes)) {
    try {
      element.setAttribute(name, value);
    } catch {
      // a name the DOM does not accept
    }
  }
}

// The page's <html> and <body> attributes, as in index.html, for hosts that run the app without it.
setAttributes(document.documentElement, {"lang":"en","theme":"light"});
setAttributes(document.body, {"class":"","style":"","id":"notInWebView","spellcheck":"false","data-os":"other","data-ua":"mozilla/5.0 (windows nt 10.0; win64; x64) applewebkit/537.36 (khtml, like gecko) chrome/158.0.0.0 safari/537.36 "});

// The page's markup sits directly in <body>, where the site's CSS expects it.
createRoot(document.body).render(<App />);
