/**
 * The page's SVG drawings, by name. The page draws each one with <use href={drawing("svg/<name>.svg#i")}>: a <use>
 * only follows a same-origin URL, and not every host serves the project's files (a sandboxed preview serves none),
 * so drawing() turns the drawing into a blob: URL of this page.
 */
const DRAWINGS: Record<string, string> = {
  "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"><symbol id=\"i\" overflow=\"visible\"><path fill-rule=\"nonzero\" d=\"M15.819 10.69c.288.286.444.684.444 1.103 0 .398-.156.795-.444 1.082a1.58 1.58 0 01-1.11.464c-.399 0-.798-.176-1.108-.464a1.531 1.531 0 01-.444-1.082c0-.42.177-.795.444-1.104a1.562 1.562 0 011.109-.442c.421-.022.82.155 1.109.442zm4.148-3.446v9.761c0 .994-.798 1.789-1.797 1.789H2.11a2.116 2.116 0 01-2.107-2.098V3.776a2.664 2.664 0 012.662-2.65h12.267c1.22 0 2.151.994 2.151 2.21V4.66h.4c1.375 0 2.484 1.215 2.484 2.584zM1.644 3.777c0 .486.4.883.887.883H15.31V3.29a.397.397 0 00-.4-.397H2.531a.888.888 0 00-.887.884zm16.548 3.467c0-.375-.31-.817-.71-.817H2.133c-.2 0-.355.265-.355.464v9.805a.34.34 0 00.333.331h16.06c.022 0 .022-.022.022-.022V7.244z\" fill=\"currentColor\"/></symbol></svg>\n",
  "svg-2": "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"><symbol id=\"i\" overflow=\"visible\"><path stroke=\"currentColor\" fill=\"currentColor\" d=\"M3.571 3.571V14.43h8.286V3.57H10.43V13H5V3.571H3.571zm3.952 5.966c-.494 0-.944-.16-1.27-.319l-.24 1.01c.283.144.777.282 1.285.304v.675h.827v-.74c.872-.153 1.35-.712 1.35-1.387 0-.66-.333-1.074-1.248-1.372-.61-.217-.856-.355-.856-.537 0-.16.13-.312.559-.312.551 0 .9.167 1.096.247l.232-.966a3.027 3.027 0 00-1.096-.232v-.61h-.827v.668c-.828.167-1.285.69-1.285 1.35 0 .733.559 1.104 1.343 1.357.544.168.754.306.754.53 0 .233-.254.335-.624.335h0zM15.143 1H2.857A1.86 1.86 0 001 2.857V6c0 .876.61 1.61 1.429 1.805V2.857a.43.43 0 01.428-.428h12.286a.43.43 0 01.428.428v4.948A1.859 1.859 0 0017 6V2.857A1.86 1.86 0 0015.143 1zM13 15.571H5.857V17h8.572V3.571H13v12z\" stroke-width=\".1\"/></symbol></svg>\n",
  "svg-3": "<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"><symbol id=\"i\" overflow=\"visible\"><path d=\"M8.496.75h12.525c3.853 0 7.244 3.457 7.244 8.89-1 9.61-6.61 9.573-9.5 6.61-2.89-2.963-6.556-1.488-8.001-.5-3.372 3.951-9 4-9.975-6.11C-.018 1.27 7.051.75 8.496.75z\" fill=\"#8155C7\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.628 0c-1.3 0-3.57.26-5.47 1.644C1.202 3.068-.228 5.583.03 9.796c.254 4.137 1.534 6.475 3.015 7.769C4.515 18.849 6.065 19 6.665 19c1.256 0 2.418-.643 3.48-1.725a9.522 9.522 0 011.927-1.502c.792-.461 1.635-.77 2.429-.773.794.004 1.636.312 2.429.773.79.46 1.474 1.04 1.927 1.502C19.917 18.357 21.08 19 22.335 19c.602 0 2.152-.151 3.621-1.435 1.481-1.294 2.761-3.632 3.015-7.77.259-4.212-1.172-6.727-3.128-8.151C23.943.26 21.673 0 20.373 0H8.628zm5.858 1.5H8.628c-1.154 0-3.053.24-4.587 1.356-1.478 1.076-2.746 3.061-2.514 6.848.237 3.863 1.41 5.775 2.505 6.731 1.106.966 2.254 1.065 2.634 1.065.707 0 1.507-.357 2.408-1.275a11.022 11.022 0 012.243-1.748c.912-.532 2.016-.97 3.17-.977h.028c1.154.007 2.257.445 3.17.977.926.54 1.714 1.21 2.242 1.748.901.918 1.702 1.275 2.408 1.275.38 0 1.528-.099 2.634-1.065 1.095-.956 2.268-2.868 2.505-6.73.232-3.788-1.036-5.773-2.514-6.849C23.427 1.74 21.527 1.5 20.373 1.5H14.486z\" fill=\"#fff\"/><path d=\"M8.264 4.75c-.645 0-1.167.522-1.167 1.167v1.166H5.931a1.166 1.166 0 100 2.334h1.166v1.166a1.166 1.166 0 102.334 0V9.417h1.166a1.164 1.164 0 001.167-1.167c0-.644-.522-1.167-1.167-1.167H9.431V5.917c0-.645-.522-1.167-1.167-1.167z\" fill=\"#fff\"/><circle cx=\"21.261\" cy=\"5.917\" fill=\"#fff\" r=\"1.167\"/><circle cx=\"21.261\" cy=\"10.583\" fill=\"#fff\" r=\"1.167\"/><circle cx=\"18.931\" cy=\"8.251\" fill=\"#fff\" r=\"1.167\"/><circle cx=\"23.601\" cy=\"8.251\" fill=\"#fff\" r=\"1.167\"/></symbol></svg>\n",
};

const urls = new Map<string, string>();

/** The URL a <use> takes for `svg/<name>.svg#<id>`; any other href is returned as it is. */
export function drawing<T extends string | undefined>(href: T): T {
  const match = href ? /^svg\/([a-z0-9][a-z0-9-]*)\.svg(#.*)?$/.exec(href) : null;
  const svg = match && Object.prototype.hasOwnProperty.call(DRAWINGS, match[1]) ? DRAWINGS[match[1]] : undefined;
  if (!match || svg === undefined || typeof URL === 'undefined' || typeof Blob === 'undefined') return href;
  let url = urls.get(match[1]);
  if (!url) {
    url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    urls.set(match[1], url);
  }
  return (url + (match[2] ?? '')) as T;
}
