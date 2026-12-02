// Entry intro: sliding doors → welcome card with policy cards.
// Timing: doors open by themselves after 2 seconds, or sooner if the visitor taps anywhere.
// The welcome card appears once the doors have opened.
// Buttons reuse consent.js (cookie-accept / cookie-decline) so storage and analytics stay in sync.
(function () {
  var KEY = "lunaraCookieConsent";
  var intro = document.getElementById("intro");
  if (!intro) return;

  var AUTO_OPEN_MS = 2000;   // doors open by themselves after 2 s
  var CARD_DELAY_MS = 1100;  // card fades in just after the doors have parted
  var doorsOpened = false;
  var timers = [];

  document.body.classList.add("intro-active"); // hides the cookie banner underneath

  function openDoors() {
    if (doorsOpened) return;
    doorsOpened = true;
    timers.forEach(clearTimeout);
    intro.classList.add("intro--open");
    timers.push(setTimeout(function () { intro.classList.add("intro--card"); }, CARD_DELAY_MS));
  }

  function closeIntro() {
    intro.classList.add("intro--gone");
    document.body.classList.remove("intro-active");
    setTimeout(function () { intro.remove(); }, 700);
  }

  function choose(value, consentButtonId) {
    var btn = document.getElementById(consentButtonId);
    if (btn) btn.click(); // consent.js saves the choice and loads analytics on Accept
    else { try { localStorage.setItem(KEY, value); } catch (e) {} }
    closeIntro();
  }

  // Tapping anywhere on the closed doors opens them (not the welcome card itself)
  intro.addEventListener("click", function (e) {
    if (e.target.closest(".intro-card")) return;
    openDoors();
  });
  document.getElementById("intro-agree").addEventListener("click", function () {
    choose("accepted", "cookie-accept");
  });
  document.getElementById("intro-browse").addEventListener("click", function () {
    choose("declined", "cookie-decline");
  });

  timers.push(setTimeout(openDoors, AUTO_OPEN_MS));
})();
