// Cookie consent + Google Analytics for Lunara's Universe.
// Google Analytics only loads AFTER the visitor presses Accept.
//
// SETUP: replace the ID below with your own GA4 Measurement ID
// (Google Analytics → Admin → Data streams → your web stream → "Measurement ID", looks like G-AB12CD34EF).
// Until you do, nothing is loaded and nothing is sent to Google.
(function () {
  var GA_ID = "G-XXXXXXXXXX";
  var KEY = "lunaraCookieConsent"; // "accepted" | "declined"

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (!GA_ID || GA_ID.indexOf("XXXX") !== -1 || window.__lunaraGA) return;
    window.__lunaraGA = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }

  function closeBanner() {
    var b = document.getElementById("cookie-banner");
    if (b) b.remove();
  }

  function choose(value) {
    write(value);
    closeBanner();
    if (value === "accepted") loadAnalytics();
  }

  function showBanner() {
    if (document.getElementById("cookie-banner")) return;
    var b = document.createElement("div");
    b.id = "cookie-banner";
    b.className = "cookie-banner";
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookie choices");
    b.innerHTML =
      '<p class="cookie-text">We use essential storage to run the shop. With your OK we also record anonymous visit stats and use Google Analytics to see which pages people enjoy. ' +
      '<a href="/cookies.html">Cookie policy</a></p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-btn cookie-btn--ghost" id="cookie-decline">Decline</button>' +
      '<button type="button" class="cookie-btn cookie-btn--solid" id="cookie-accept">Accept</button>' +
      "</div>";
    document.body.appendChild(b);
    document.getElementById("cookie-accept").addEventListener("click", function () { choose("accepted"); });
    document.getElementById("cookie-decline").addEventListener("click", function () { choose("declined"); });
  }

  // Footer "Cookie settings" link and the cookie page button call this.
  window.lunaraCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
  };

  function init() {
    var saved = read();
    if (saved === "accepted") loadAnalytics();
    else if (saved !== "declined") showBanner();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
