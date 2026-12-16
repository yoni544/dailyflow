// One language at a time: the address's #fr or #en, else the browser's language. Nothing is stored.
(function () {
  var sections = document.querySelectorAll("main section[lang]");
  var links = document.querySelectorAll(".lang a");
  function show() {
    var asked = location.hash.slice(1);
    var fr = asked === "fr" || (asked !== "en" && /^fr/i.test(navigator.language || ""));
    var lang = fr ? "fr" : "en";
    document.documentElement.lang = lang;
    sections.forEach(function (s) {
      s.classList.toggle("on", s.lang === lang);
      if (s.lang === lang) document.title = s.dataset.title;
    });
    links.forEach(function (a) {
      if (a.hash === "#" + lang) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  document.documentElement.classList.add("one");
  show();
  addEventListener("hashchange", function () { show(); scrollTo(0, 0); });
})();
