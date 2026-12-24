// One language at a time: the address's #fr or #en, else the browser's language. Nothing is stored.
// An address may name an entry instead (/aide/#installer): it opens in the language being read, else the browser's;
// #en-installer opens the English one.
(function () {
  var sections = document.querySelectorAll("main section[lang]");
  var links = document.querySelectorAll(".lang a");
  var shown = "";
  function show() {
    var asked = location.hash.slice(1);
    var entry = asked.replace(/^en-/, "");
    var fr = asked === "fr" || (asked !== "en" && entry === asked && (shown ? shown === "fr" : /^fr/i.test(navigator.language || "")));
    var lang = fr ? "fr" : "en";
    shown = lang;
    document.documentElement.lang = lang;
    sections.forEach(function (s) {
      s.classList.toggle("on", s.lang === lang);
      if (s.lang === lang) document.title = s.dataset.title;
    });
    links.forEach(function (a) {
      if (a.hash === "#" + lang) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    return asked === lang ? null : document.getElementById((fr ? "" : "en-") + entry);
  }
  document.documentElement.classList.add("one");
  var first = show();
  if (first) first.scrollIntoView();
  addEventListener("hashchange", function () {
    var to = show();
    if (to) to.scrollIntoView();
    else scrollTo(0, 0);
  });
})();
