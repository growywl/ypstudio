(function () {
  var params = new URLSearchParams(window.location.search);
  var requested = params.get("lang");
  var initial = requested === "th" || requested === "en"
    ? requested
    : ((navigator.language || "").toLowerCase().startsWith("th") ? "th" : "en");

  function applyLang(lang) {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "th" ? "EN" : "ไทย";
      btn.setAttribute("aria-label", lang === "th" ? "Switch to English" : "สลับเป็นภาษาไทย");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(initial);
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.body.getAttribute("data-lang") === "th" ? "en" : "th";
        applyLang(next);
      });
    }
  });
})();
