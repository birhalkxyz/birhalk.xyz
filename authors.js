/*
 * Birleşik Halk Dergisi — site JavaScript kodu
 * Copyright (C) 2025-2027 Birleşik Halk Dergisi Yazarları

 * This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

 * This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

 * You should have received a copy of the GNU Affero General Public License along with this program. If not, see https://www.gnu.org/licenses/.
 */

/*
 * Yazar listesi.
 * Yeni bir yazar eklendiğinde buraya bir kayıt ekleyin; menü ve Yazarlar sayfası
 * tüm sayfalarda otomatik olarak güncellenir.
 *
 * Alanlar:
 *   slug : yazar sayfasının adı (dosya adı: <slug>.html)
 *   name : yazarın görünen adı
 *   role : unvan / rol
 *   page : yazar sayfası (kök dizine göre)
 *   bio  : Yazarlar sayfasındaki kısa tanıtım
 */
window.BIRHALK_AUTHORS = [
  {
    slug: "mert-gor",
    name: "Mert Gör",
    role: "Kurucu Lider",
    page: "mert-gor.html",
    image: "img/mertbjksmallsize.png",
    bio: "Birleşik Halk Dergisi'nin kurucusu ve yazarı. Dergideki yazılar Mert Gör tarafından denetlenmektedir."
  }
];
