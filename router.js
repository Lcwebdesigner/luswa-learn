// Every lesson has its own address. This keeps links and old #addresses working.
(() => {
  const PAGES = {"#c": "/c/", "#1": "/c/your-first-program/", "#2": "/c/variables/", "#3": "/c/if-and-else/", "#4": "/c/loops/", "#5": "/c/functions/", "#6": "/c/arrays/", "#7": "/c/strings/", "#8": "/c/pointers/", "#9": "/c/structures/", "#10": "/c/dynamic-memory/", "#11": "/c/files/", "#html": "/html/", "#html-1": "/html/introduction/", "#html-2": "/html/editors/", "#html-3": "/html/elements/", "#html-4": "/html/attributes/", "#html-5": "/html/headings/", "#html-6": "/html/paragraphs/", "#html-7": "/html/text-formatting/", "#html-8": "/html/comments/", "#html-9": "/html/links/", "#html-10": "/html/images/", "#html-11": "/html/lists/", "#html-12": "/html/tables/", "#html-13": "/html/forms/", "#html-14": "/html/page-layout/", "#css": "/css/", "#css-1": "/css/introduction/", "#css-2": "/css/syntax/", "#css-3": "/css/selectors/", "#css-4": "/css/how-to-add-css/", "#css-5": "/css/comments/", "#css-6": "/css/errors/", "#css-7": "/css/colors/", "#css-8": "/css/rgb-colors/", "#css-9": "/css/hex-colors/", "#css-10": "/css/hsl-colors/", "#css-11": "/css/backgrounds/", "#css-12": "/css/background-images/", "#css-13": "/css/borders/", "#css-14": "/css/margins/", "#css-15": "/css/padding/", "#css-16": "/css/height-and-width/", "#css-17": "/css/box-model/", "#css-18": "/css/outline/", "#js": "/js/", "#js-1": "/js/introduction/", "#js-2": "/js/where-to/", "#js-3": "/js/output/", "#js-4": "/js/variables/", "#js-5": "/js/data-types/", "#js-6": "/js/operators/", "#js-7": "/js/conditions/", "#js-8": "/js/loops/", "#js-9": "/js/functions/", "#js-10": "/js/strings/", "#js-11": "/js/arrays/", "#js-12": "/js/objects/", "#js-13": "/js/dom/", "#js-14": "/js/events/", "#py": "/py/", "#py-1": "/py/introduction/", "#py-2": "/py/syntax/", "#py-3": "/py/comments/", "#py-4": "/py/variables/", "#py-5": "/py/data-types/", "#py-6": "/py/operators/", "#py-7": "/py/strings/", "#py-8": "/py/conditions/", "#py-9": "/py/loops/", "#py-10": "/py/functions/", "#py-11": "/py/lists/", "#py-12": "/py/dictionaries/", "#py-13": "/py/errors/", "#py-14": "/py/classes/"};
  const path = h => h === "#tutorials" || h === "#" ? "/" : PAGES[h];
  const here = window.PAGE_HASH;
  if (here) { history.replaceState(null, "", location.pathname); document.title = window.PAGE_TITLE; }
  else if (location.pathname === "/" && location.hash && location.hash !== "#tutorials" && PAGES[location.hash]) location.replace(PAGES[location.hash]);
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    const to = a && path(a.getAttribute("href"));
    if (to) { e.preventDefault(); location.assign(to); }
  }, true);
  addEventListener("hashchange", () => {
    const to = location.hash ? path(location.hash) : (location.pathname !== "/" && "/");
    if (to) location.assign(to);
  });
})();
