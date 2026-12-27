/*
 * Birleşik Halk Dergisi — site JavaScript kodu
 * Copyright (C) 2025-2027 Birleşik Halk Dergisi
 * Lisans: AGPLv3-or-later (GNU Affero General Public License v3.0 veya sonrası)
 *
 * Bu program özgür yazılımdır: GNU Affero Genel Kamu Lisansı'nın Free Software
 * Foundation tarafından yayımlanan 3. sürümü veya (isteğe bağlı olarak) daha
 * sonraki bir sürümü altında yeniden dağıtabilir ve/veya değiştirebilirsiniz.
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
