/*
 * Birleşik Halk Dergisi — site JavaScript kodu
 * Copyright (C) 2025-2027 Birleşik Halk Dergisi
 * Lisans: AGPLv3-or-later (GNU Affero General Public License v3.0 veya sonrası)
 *
 * Bu program özgür yazılımdır: GNU Affero Genel Kamu Lisansı'nın Free Software
 * Foundation tarafından yayımlanan 3. sürümü veya (isteğe bağlı olarak) daha
 * sonraki bir sürümü altında yeniden dağıtabilir ve/veya değiştirebilirsiniz.
 */

(function () {
  "use strict";

  var authors = Array.isArray(window.BIRHALK_AUTHORS) ? window.BIRHALK_AUTHORS : [];

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function link(href, label, current) {
    return '<a href="' + esc(href) + '"' + (current ? ' aria-current="page"' : "") + ">" + esc(label) + "</a>";
  }

  function renderNav(nav) {
    var prefix = nav.getAttribute("data-prefix") || "";
    var active = nav.getAttribute("data-active") || "";
    var authorItems = authors.map(function (author) {
      var page = prefix + author.page;
      var current = active === author.slug;
      var label = author.name + (author.role ? " (" + author.role + ")" : "");
      return (
        '<li class="has-submenu">' +
          link(page, label, current) +
          '<ul class="submenu">' +
            '<li>' + link(page + "#yazilari", author.name + " Yazıları", current) + "</li>" +
          "</ul>" +
        "</li>"
      );
    }).join("");

    nav.innerHTML =
      "<ul>" +
        "<li>" + link(prefix + "index.html", "Anasayfa", active === "index") + "</li>" +
        '<li class="has-submenu">' +
          link(prefix + "yazarlar.html", "Yazarlar", active === "yazarlar") +
          '<ul class="submenu">' +
            "<li>" + link(prefix + "yazilar.html", "Tüm Yazılar", active === "yazilar") + "</li>" +
            authorItems +
          "</ul>" +
        "</li>" +
        "<li>" + link(prefix + "hakkimizda.html", "Hakkımızda", active === "hakkimizda") + "</li>" +
        "<li>" + link(prefix + "iletisim.html", "İletişim", active === "iletisim") + "</li>" +
        '<li class="has-submenu">' +
          link(prefix + "kaynak.html", "Kaynak", active === "kaynak") +
          '<ul class="submenu">' +
            "<li>" + link(prefix + "depololar.html", "Depolar", active === "depolar") + "</li>" +
            "<li>" + link(prefix + "organizasyonlar.html", "Organizasyonlar", active === "organizasyonlar") + "</li>" +
            "<li>" + link(prefix + "lisanslar.html", "Lisanslar", active === "lisanslar") + "</li>" +
            "<li>" + link(prefix + "felsefe.html", "Felsefe", active === "felsefe") + "</li>" +
          "</ul>" +
        "</li>" +
      "</ul>";
  }

  function renderAuthorList(list) {
    var prefix = list.getAttribute("data-prefix") || "";
    list.innerHTML = authors.map(function (author) {
      var page = prefix + author.page;
      var avatar = author.image
        ? '<img class="card-avatar" src="' + esc(prefix + author.image) + '" alt="' + esc(author.name) + '" width="200" height="200">'
        : "";
      return (
        '<article class="card author-card">' +
          avatar +
          '<h3><a href="' + esc(page) + '">' + esc(author.name) + "</a></h3>" +
          '<p class="card-meta">' + esc(author.role) + "</p>" +
          "<p>" + esc(author.bio || "Birleşik Halk Dergisi yazarı.") + "</p>" +
          '<p class="card-link"><a href="' + esc(page) + '#yazilari">Yazıları gör →</a></p>' +
        "</article>"
      );
    }).join("");
  }

  function init() {
    document.querySelectorAll(".site-nav").forEach(renderNav);
    document.querySelectorAll("[data-author-list]").forEach(renderAuthorList);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
