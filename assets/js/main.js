// Theme toggle: light / dark / auto (follows system)
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var saved = localStorage.getItem("theme"); // "light" | "dark" | null(auto)

  function apply(theme) {
    if (theme === "auto" || !theme) {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }
  function effective() {
    if (root.getAttribute("data-theme")) return root.getAttribute("data-theme");
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  apply(saved);
  if (btn) {
    btn.addEventListener("click", function () {
      var next = effective() === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      apply(next);
    });
  }
  // Follow system changes when in auto mode
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (!localStorage.getItem("theme")) apply(null);
  });
})();
