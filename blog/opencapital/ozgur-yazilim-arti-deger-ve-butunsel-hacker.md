# Bilimsel Sosyalist Perspektiften Özgür Yazılım, Artı-Değer Çelişkisi ve Bütünsel Hacker Diyalektiği

**Bütünü Bilmekten Bütüne Karar Vermeye**

> **Uyarlama notu:** Bu metin, Birleşik Halk Dergisi'nde yayımlanan [aynı başlıklı yazının](https://birhalk.xyz/yazilar/opencapital.html) eleştirel bir yeniden yazımıdır. Özgün yazının konusu, bölüm düzeni ve anlatım biçimi korunmuş; tezleri yeniden temellendirilmiş, veriler ve örnekler sonradan eklenmiştir. Özgün yazarın onayından geçmemiştir, buradaki görüşler ona atfedilemez. Lisans: CC BY-SA 4.0.

---

## Özet

Özgür yazılım, insanlığın ortaklaşa ürettiği en büyük kullanım değeri birikimlerinden biridir. Buna rağmen bu birikim bugün büyük ölçüde sermayenin hizmetinde çalışmaktadır. Bu yazıda söz konusu çelişki üç düzeyde incelenmektedir: değerin nasıl üretildiği ve kimin el koyduğu, geliştiricinin kendi ürününe nasıl yabancılaştığı, dağıtık görünen üretimin nasıl merkezi bir denetim altına girdiği.

Temel tez şudur: Özgür yazılımın çelişkisi kodun içinde değil, kodun içinde üretildiği mülkiyet ilişkisindedir. Kod ortaktır; sunucu, marka, dağıtım kanalı ve ücret bordrosu özeldir. Bu nedenle çözüm yalnızca daha yetkin geliştiriciler yetiştirmek olamaz. Sistemin bütününü kavrayan bilgi, o bütün üzerinde karar verme gücüyle, yani örgütlü emekle birleşmek zorundadır.

---

## 1. Giriş: Kullanım Değeri, Artı-Değer ve Dijital Müştereklerin Sömürüsü

Yazılımın bir kez yazıldıktan sonra kopyalanması neredeyse bedelsizdir. Özgür lisansla paylaşılan bir program satılmak için değil, kullanılmak için dolaşıma girer. Bu anlamda özgür yazılım öncelikle bir kullanım değeridir (use-value) ve kopyası, meta biçiminin dışına taşma eğilimi gösterir.

Ancak buradan "özgür yazılım artı-değer üretmez" sonucu doğrudan çıkarılamaz. Artı-değer (surplus value) bir ürünün değil, bir emek ilişkisinin özelliğidir. Aynı kod satırı, akşam evinde gönüllü çalışan bir geliştirici tarafından yazıldığında artı-değer doğurmaz. Bir şirketin ücretli çalışanı tarafından, sermayenin değerlenme sürecinin parçası olarak yazıldığında ise doğurabilir. Lisans metni iki durumda da aynıdır; değişen toplumsal ilişkidir.

Bu ayrım kuramsal bir incelik değildir. Linux Vakfı'nın Ekim 2026 tarihli raporuna göre Linux'a yapılan katkıların [yüzde 80'inden fazlası şirket mühendislerinden](https://www.linuxfoundation.org/hubfs/Research%20Reports/LFResearch_35YearsofLinux_Report_2026%20final.pdf?hsLang=en) gelmektedir. LWN'in derlemesinde yalnızca 7.2 çekirdeği için [249 ayrı işveren](https://lwn.net/Articles/1088776/) saptanmıştır. Dünyanın en bilinen özgür yazılımı, ağırlıklı olarak ücretli emeğin ürünüdür.

Sermayenin özgür yazılımdan elde ettiği kazanç bu nedenle tek bir kaynağa indirgenemez. En az üç ayrı mekanizma vardır:

| Mekanizma | Nasıl işler? | Kimin emeği? |
|---|---|---|
| **Ücretli emeğin sömürüsü** | Geliştirici, sistem yöneticisi, destek ve veri merkezi çalışanı ücretinin karşılığından fazlasını üretir | Ücretli emekçi |
| **Karşılıksız emeğe el koyma** | Gönüllünün yazdığı kod, bedeli ödenmemiş hazır bir üretim aracı olarak şirketin sürecine girer ve maliyetini düşürür | Gönüllü ve bakımcı |
| **Rant** | Altyapı, marka, veri ve pazar yeri üzerindeki tekel, başka yerde üretilmiş artı-değerden pay alınmasını sağlar | Toplumun bütünü |

Marx, *Kapital*'de sermayenin bilimi ve toplumsal işbirliğinin doğurduğu üretici gücü bedelsiz kullandığını gösterir. Özgür yazılım bu olgunun bugünkü en açık örneklerindendir. SaaS modeli de burada anlam kazanır: Satılan şey çoğu zaman kodun kendisi değil, kodun çalıştığı makineye, veriye ve sürekliliğe erişimdir.

Müştereklerin çitlenmesi (enclosure of the commons) artık her zaman kodu gizleyerek yapılmaz. Kod açık bırakılır, çevresi çitlenir.

Devletin yeri de aynı çerçevede ele alınmalıdır. Kapitalist devlet bu sürecin tarafsız bir kullanıcısı değildir; fikri mülkiyet hukuku, kamu ihaleleri ve teşviklerle çitin yasal zeminini kurar. Fakat kamu kaynağı aynı zamanda bir mücadele alanıdır. Kamu parasıyla yazılan kodun kamuya açılması talebi, bu alanda kazanılabilecek somut bir mevzidir.

---

## 2. İş Bölümü ve Yabancılaşma: UNIX Felsefesinin Diyalektik Eleştirisi

UNIX geleneğinin en bilinen ilkesi, her programın tek bir işi iyi yapmasıdır. Bu ilke ile kapitalist iş bölümü arasında kurulan benzerlik ilk bakışta güçlüdür: Küçük parçalar, dar görevler, bütünü göremeyen üreticiler. Fakat burada iki farklı şey birbirinden ayrılmalıdır.

**Modülerlik, programlar arasındaki teknik bir düzendir.** Parçaların birbirine nasıl bağlanacağını belirler. Birbirini hiç tanımayan insanların ortak bir ürün üzerinde çalışabilmesini kolaylaştırır; özgür yazılımın kitleselleşmesinin teknik koşullarından biridir.

**Taylorizm ise insanlar arasındaki bir iktidar düzenidir.** Özü işin küçük parçalara ayrılması değil, planlamanın yürütmeden koparılmasıdır. Neyin, niçin, hangi hızda yapılacağına yönetim karar verir; işçiye uygulamak kalır.

Dolayısıyla geliştiriciyi yabancılaştıran, küçük bir araç yazması değildir. Yabancılaşma, yazdığı aracın ne için kullanılacağı, hangi ürüne ekleneceği ve ne zaman terk edileceği hakkında söz sahibi olmamasıyla başlar. Çekirdek geliştiricisinin kullanıcı alanını bilmemesi bir bilgi eksikliğidir ve öğrenmeyle giderilebilir. Aynı geliştiricinin yol haritasına karışamaması ise bir iktidar sorunudur ve öğrenmeyle giderilemez.

Bugünkü yazılım işyerinde bu kopuş gündelik deneyimdir. Büyük iş küçük görev kayıtlarına bölünür, her kayda süre biçilir, süre performans puanına dönüşür. Geliştirici sistemin bütününü bildiğinde bile bütünle ilgili kararı bir başkası verir.

Bilişsel parçalanma gerçektir, yenilikleri dar bir mikro optimizasyona sıkıştırdığı da doğrudur. Fakat bunun kaynağı UNIX'in tasarım ilkesinde değil, bu ilkeyi kendi denetim aracına çeviren üretim ilişkisindedir. **Eleştirilmesi gereken modülerlik değil, modüllerin başına dikilen patrondur.**

---

## 3. Sözde Merkeziyetsizlik ve Yeni Monokültür Hegemonyası

Dağıtık sürüm kontrolü her geliştiriciye projenin tam bir kopyasını verir. Özgür lisans her kullanıcıya çatallama (fork) hakkı tanır. Biçimsel olarak bundan daha merkeziyetsiz bir üretim düzeni düşünmek güçtür. Buna karşın üretim birkaç platformda, birkaç vakıfta ve birkaç şirketin bütçesinde yoğunlaşmaktadır. Aynı Linux Vakfı raporuna göre 2026 ortasında katkıların yüzde 51'i yalnızca 7 kuruluştan gelmiştir. Rapor bunu çeşitliliğin göstergesi saymaktadır; emeğin gözünden bakıldığında ise aynı sayı bir yoğunlaşma tablosudur.

Burada sorunun adı doğru konulmalıdır. Herkesin ortak bir çekirdek kullanması kendi başına kötü değildir. Aynı işin yüz kez yapılmaması, toplumsal emekten tasarruf demektir. Tek tipleşmenin güvenlik ve bağımlılık riski elbette vardır; ancak asıl sorun kod tabanının tek olması değil, **ortak kod tabanı üzerindeki denetimin ortak olmamasıdır.**

İki örnek bu durumu göstermektedir.

**Redis ve Valkey.** Redis yıllarca izin verici BSD lisansıyla geliştirildi. Şirket Mart 2024'te lisansı kapalılığa doğru değiştirdi. Buna yanıt olarak doğan Valkey çatalı, Linux Vakfı çatısı altında [AWS, Google ve Oracle gibi şirketlerin desteğiyle](https://www.theregister.com/2025/05/01/redis_returns_to_open_source/) sürdürüldü. Redis Mayıs 2025'te [AGPL lisansına](https://www.infoq.com/news/2025/05/redis-agpl-license) geçti. Çatallama hakkı işe yaradı ve kod açık kaldı. Fakat kavganın iki yanında da ağırlık sermayedeydi: Bir yanda projenin sahibi şirket, öte yanda onun kodundan bulut hizmeti satan devler. Hukuki hak herkesindir; o hakkı kısa sürede ve büyük ölçekte kullanacak kaynak herkesin değildir.

**XZ Utils.** Neredeyse her Linux dağıtımında bulunan bu sıkıştırma aracını yıllarca [tek bir kişi, kendi boş zamanında](https://lwn.net/SubscriberLink/967866/374021ee30dda4b3/) ayakta tuttu. Bakımcı, işin [ücretsiz bir hobi projesi](https://www.sonarsource.com/blog/xz-tidelift-and-paying-the-maintainers/) olduğunu açıkça yazmıştı. Yıllara yayılan bir baskı ve güven kazanma sürecinin sonunda projeye yerleşen bir saldırgan, 2024'te ortaya çıkarılan arka kapıyı ekledi. Dünyanın altyapısı bir insanın yorgunluğuna yaslanmıştı ve o altyapıdan kazananlar bu yorgunluğu görmemişti.

İki örnek aynı tablonun iki yüzüdür. Kazanç getiren yerde sermaye yoğunlaşır, bakım gerektiren yerde emek yalnız kalır.

Sürecin yeni halkası yapay zekadır. Kamuya açık kod depoları büyük dil modellerinin eğitim malzemesi olmuştur. Milyonlarca geliştiricinin ortak birikimi, kapalı bir ürüne dönüşüp aynı geliştiricilere abonelikle geri satılabilmekte, üstelik işyerinde onların pazarlık gücünü zayıflatmak için kullanılabilmektedir. Çitleme bu kez kodun çevresine değil, koddan süzülen bilgiye çekilmektedir.

---

## 4. Çözüm Önerisi: Ekoller Arası Sentez ve Diyalektik Algoritma

Diyalektik, ekollerin iyi yanlarını seçip bir araya getirmek değildir. Aşma (Aufhebung), bir çelişkinin kendi hareketi içinde hem korunarak hem de ortadan kaldırılarak daha ileri bir düzeye taşınmasıdır. Buradaki çelişki UNIX ile GNU arasında değil, **toplumsal olarak üretilen yazılım ile ona özel olarak el konulması arasındadır.** Ekollere bu gözle bakıldığında her biri aynı soruya verilmiş tarihsel bir yanıt olarak okunabilir.

### 4.1 Ekoller Arası Diyalog ve Teknoloji Transferi

| Ekol | Doğduğu zemin | Bıraktığı ders |
|---|---|---|
| **UNIX** | Bir telekom tekelinin araştırma laboratuvarı | Birleşebilen küçük araçlar; ama mülkiyeti şirkette kalan bilgi sonunda çitlenir |
| **BSD** | Kamu üniversitesi | Mimari bütünlük ve tutarlılık; ama izin verici lisans, kodun kapalı ürünlere girmesine engel olmaz |
| **GNU** | Çitlemeye karşı bilinçli bir itiraz | Copyleft: ortak olanı ortak tutan hukuki araç; ama lisans tek başına ücret ve altyapı sorununu çözmez |
| **Linux** | Gönüllü ağ, ardından şirket destekli üretim | Dünya ölçeğinde işbirliği mümkündür; ama bütçeyi veren, yönü de etkiler |
| **Kapalı kaynak** | Şirket mülkiyeti | Planlı ve düzenli bakım emeği gerekir; ama o plan kara göre yapılır |

Ekoller arasında teknik bilgi alışverişi gereklidir. Fakat bu diyaloğun asıl konusu hangi çekirdeğin üstün olduğu değil, hangi mülkiyet ve yönetişim biçiminin müştereği koruduğudur.

Lisans bu nedenle ikincil bir ayrıntı değildir. İzin verici lisanslar, müşterekten şirkete tek yönlü bir akışa izin verir. GPL, dağıtılan türevlerin de özgür kalmasını şart koşar. AGPL, bu şartı değiştirilmiş yazılımın ağ üzerinden hizmet olarak sunulduğu duruma genişletir. Bunlar güçlü araçlardır, fakat program değildirler: Copyleft kodu korur, kodu yazanın ücretini ve iş güvencesini korumaz.

### 4.2 Bütünsel Sistem Mühendislerinin Yetiştirilmesi

Donanımdan çekirdeğe, ağdan güvenliğe kadar sistemin bütününü kavrayan geliştiriciler yetiştirilmelidir. Bu hedef doğrudur, ancak üç koşulla.

**Birincisi, bütünsellik tek bir kişinin omuzlarına yüklenemez.** Çağdaş bir sistemin her katmanında uzmanlaşmak bir insan ömrüne sığmaz. Bütünü bilen özne tek tek dahiler değil, bilgisini paylaşan ve görevlerini dönüşümlü üstlenen kolektiftir. Marx'ın toplam işçi (Gesamtarbeiter) kavramı tam da buna işaret eder.

**İkincisi, bütünsellik sermayenin talebiyle karıştırılmamalıdır.** İş ilanları da her katmanı bilen geliştirici arar. Orada istenen çok yönlü gelişmiş insan değil, birkaç kişinin işini tek ücretle yapacak çalışandır. Aynı beceri, bir yerde özgürleşme, öbür yerde yoğunlaştırılmış sömürü anlamına gelir. Farkı belirleyen, emek süresi ve karar hakkıdır.

**Üçüncüsü, bütünsellik zaman ister.** Günde on saat çalışan bir emekçiye çekirdek kaynak kodu okumasını öğütlemek boş bir öğüttür. Çok yönlü insan özgür zamanda gelişir. Çalışma süresinin ücret kaybı olmadan kısaltılması bu yüzden bir eğitim politikasıdır da.

### 4.3 Çoklu Sistemlerde Üretim Pratiği

Farklı işletim sistemlerinde, derleyicilerde ve lisans modellerinde üretim yapmak gerçek bir yetkinlik kazandırır ve tek bir sağlayıcıya bağımlılığı azaltır. Bu pratiğin kalıcı olması için teknik çeşitliliğin örgütlü biçimlere kavuşması gerekir:

1. **İşyerinde:** Bilişim emekçilerinin sendikalaşması; görev dağılımı, süre, yapay zeka kullanımı ve açık kaynağa ayrılan mesai üzerinde toplu söz hakkı.
2. **Projede:** Bakım emeğinin ücretli ve güvenceli iş sayılması; markanın, alan adının ve yol haritasının tek bir şirkete bırakılmaması; kararların katkı verenler ve kullananlarca birlikte alınması.
3. **Altyapıda:** Kooperatif ve kamusal barındırma, federatif ağlar, kamu parasıyla üretilen kodun kamuya açılması. Kooperatiflerin piyasa baskısı altında sınırlı kaldığı unutulmadan.
4. **Toplum ölçeğinde:** Hesaplama altyapısının toplumsal mülkiyeti ve demokratik denetimi.

"Diyalektik algoritma" bir kod parçası değil, bir çalışma yöntemidir ve adımları açıkça yazılabilir:

> **Kullan** → **çelişkiyi saptamak için sor** (kimin elinde, kimin denetiminde, kimin yararına?) → **birlikte değiştir** → **değişikliği müşterek olarak güvenceye al** → **sonucu örgütlü biçimde sına** → **yeniden başla.**

---

## Sonuç

Özgür yazılım, insanların patron emri olmadan da dünya ölçeğinde karmaşık bir üretimi örgütleyebileceğini göstermiştir. Bu, küçümsenemeyecek bir tarihsel kanıttır. Aynı özgür yazılım, üretim araçları ve altyapı özel mülkiyette kaldıkça ortak emeğin sermayenin girdisine dönüştüğünü de göstermiştir. İki olgu birbirini çürütmez; aynı çelişkinin iki yanıdır.

Farklı sistemleri kod yazarak tanıyan geliştirici, bu çelişkiyi görebilecek ayrıcalıklı bir yerde durur. Fakat görmek aşmak değildir. Geliştirici tekelleşmiş yapıları usta bir birey olarak değil, ücretli emekçi olduğunu bilen ve depodaki, çağrı merkezindeki, çip fabrikasındaki emekçiyle aynı zincirin halkası olduğunu kavrayan bir sınıfın üyesi olarak aşabilir.

Bütünsel hacker, her şeyi tek başına bilen kişi değildir. **Bildiğini müşterekleştiren, müştereği savunmak için örgütlenen kişidir.** Yazılımın insanlığın ortak entelektüel mirası olması, ancak o mirası üretenlerin onun üzerinde karar sahibi olmasıyla mümkündür.

---

## Kaynaklar

- Birleşik Halk Dergisi, [özgün yazı](https://birhalk.xyz/yazilar/opencapital.html)
- Linux Vakfı, [Linux'un 35 yılı araştırma raporu](https://www.linuxfoundation.org/hubfs/Research%20Reports/LFResearch_35YearsofLinux_Report_2026%20final.pdf?hsLang=en), Ekim 2026
- LWN, [7.2 çekirdeği geliştirme istatistikleri](https://lwn.net/Articles/1088776/), 17 Ağustos 2026
- The Register, [Redis'in AGPL'e geçişi](https://www.theregister.com/2025/05/01/redis_returns_to_open_source/), 1 Mayıs 2025
- InfoQ, [Redis AGPL lisansı](https://www.infoq.com/news/2025/05/redis-agpl-license), Mayıs 2025
- LWN, [XZ arka kapısı incelemesi](https://lwn.net/SubscriberLink/967866/374021ee30dda4b3/), 2024
- Sonar, [XZ ve bakımcıların ücretlendirilmesi](https://www.sonarsource.com/blog/xz-tidelift-and-paying-the-maintainers/)
- Karl Marx, *Kapital*, Cilt 1 (işbirliği, iş bölümü ve manüfaktür, makine ve büyük sanayi bölümleri)

**Etiketler:** özgür yazılım, artı-değer, müşterekler, copyleft, yabancılaşma, bilişim emeği, hacker kültürü, sınıf mücadelesi

*Lisans: CC BY-SA 4.0*
