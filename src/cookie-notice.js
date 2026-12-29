const noticeCookie = "moon_cookie_notice=seen";

function loadMetrika() {
  window.ym = function() {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  window.ym(61453453, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true
  });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.appendChild(tag);
}

export default function initCookieNotice() {
  loadMetrika();

  const banner = document.getElementById("cookie-banner");
  const cookies = document.cookie.split(";").map((cookie) => cookie.trim());
  banner.hidden = cookies.includes(noticeCookie);

  document.getElementById("cookie-dismiss").addEventListener("click", () => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${noticeCookie}; Path=${banner.dataset.cookiePath}; Max-Age=15552000; SameSite=Lax${secure}`;
    banner.hidden = true;
  });
}
