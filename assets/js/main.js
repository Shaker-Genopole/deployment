(function () {
  "use strict";

  // Math: display blocks ($$...$$) and inline .tex spans.
  if (window.katex) {
    if (window.renderMathInElement) {
      document.querySelectorAll(".math").forEach(function (el) {
        window.renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }], throwOnError: false });
      });
    }
    document.querySelectorAll(".tex").forEach(function (el) {
      window.katex.render(el.textContent, el, { throwOnError: false });
    });
  }

  // Figure lightbox.
  var box = document.querySelector(".lightbox");
  var boxImg = box.querySelector("img");
  var boxCap = box.querySelector("p");
  function closeBox() { box.classList.remove("open"); }
  document.querySelectorAll(".fig button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      var cap = btn.parentElement.querySelector("figcaption");
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      boxCap.textContent = cap ? cap.textContent : "";
      box.classList.add("open");
      box.querySelector(".close").focus();
    });
  });
  box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("close")) closeBox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBox(); });

  // Highlight the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll(".subnav a[href^='#']"));
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) {
      var t = document.querySelector(a.getAttribute("href"));
      if (t) obs.observe(t);
    });
  }
})();
