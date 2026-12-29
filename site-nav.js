/*
 * Birleşik Halk Dergisi — site JavaScript kodu
 * Copyright (C) 2025-2027 Birleşik Halk Dergisi Yazarları

 * This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

 * This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

 * You should have received a copy of the GNU Affero General Public License along with this program. If not, see https://www.gnu.org/licenses/.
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
            '<li class="has-submenu">' +
              link(prefix + "yazilar.html", "Tüm Yazılar", active === "yazilar") +
              '<ul class="submenu">' +
                "<li>" + link(prefix + "topluluk.html", "Topluluk", active === "topluluk") + "</li>" +
              "</ul>" +
            "</li>" +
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
