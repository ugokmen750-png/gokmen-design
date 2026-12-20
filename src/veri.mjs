// Gökmen Design — site içeriği (2026-12-18)
// Projeler: kavram evi çalışmalarından beş ev (2026-12-20: çay evleri eklendi; arıyla ilgili Petek Evi bilerek yok). Yer adı, kişi adı, iletişim bilgisi yok.

export const site = {
  name: 'Gökmen Design',
  description: 'Gökmen Design; her evi tek bir fikirden kuran iç mimarlık ve mekân tasarımı stüdyosu. Güneş Saati, Döner Tabla, Çaydanlık, Serander ve Sepet evleri.',
  year: '2026',
  // Yayın adresi (GitHub Pages). Alan adı alınırsa yalnız burayı + iş akışındaki BASE_PATH'i değiştir: canonical, og:image, sitemap bunu kullanır
  url: process.env.SITE_URL || 'https://ugokmen750-png.github.io/gokmen-design',
};

export const projects = [
  {
    slug: 'gunes-saati-evi',
    name: 'Güneş Saati Evi',
    short: 'Bir astronom ile bir saat ustası için, planı bir güneş saatinin kadranı olan tek katlı ev.',
    lead: 'İki mesleğin ortak noktası zamanı ölçmek: biri bunu güneşin gökyüzündeki yoluyla, öbürü saniyenin bölümleriyle yapıyor. Ev de bu ortak noktadan çıktı. Plan bir kadran, iç duvarlar gerçek saat çizgileri, evin ortasında da güneşin öğle vaktini gösteren bir galeri var.',
    dir: 'gunes-saati',
    cover: 'gnomon-galerisi',
    card: 'dis-kus',
    tone: 'Antrasit sıva, doğal meşe, traverten',
    facts: [
      ['180 m²', 'net iç mekân'],
      ['14', 'oda, hepsi aynı kotta'],
      ['36,9°', 'gnomon cam çatısının eğimi'],
      ['10 × 3,5 m', 'havuz, ekinoks çizgisine paralel'],
    ],
    thoughts: [
      { h: 'Plan bir güneş saati kadranı', p: 'Kuzeyde yarım daire, güneyde düz bir bant. İçerideki duvarlar rastgele bölünmedi: her biri arsanın enlemi için hesaplanmış gerçek bir saat çizgisi (tan θ = sin φ · tan 15h). Kavramı plandan çıkardığınızda ev ayakta kalmıyor; istediğimiz de buydu.', img: 'kadran', alt: 'Güneş saati kadranının saat çizgileri ve evin plan şeması' },
      { h: 'Öğle çizgisinde bir galeri', p: 'Güneş saatinin gölge veren kolu, yani gnomon, evde bir galeriye dönüştü. Cam çatısı enlem açısıyla, 36,9° eğimle yükseliyor; öğlen güneşi galerinin tam ekseninden içeri düşüyor. Evin en aydınlık anı burada yaşanıyor.', img: 'gnomon-galerisi', alt: 'Gnomon galerisi: eğimli cam çatıdan düşen öğle ışığı, kitaplık ve uzun masa' },
      { h: 'Her oda kendi saatinde', p: 'Odaların yeri güneşin gün içindeki yoluna göre seçildi. Batı kanadı sabah: misafir odası şafakla, yatak odası saat sekizde ışık alıyor. Öğle çizgisinde galeri ve çalışma odası var. Doğu kanadındaki mutfak ve salon akşamın ışığında. Gece yarısı ise güneydeki yemek holüne düşüyor.', img: 'yatak', alt: 'Sabah ışığı alan yatak odası, ahşap zemin ve geniş pencere' },
      { h: 'İki ayrı çalışma ritmi', p: 'Saat ustası sabit, gölgesiz bir ışık istiyor: atölyesi kuzey ışığı alıyor, tezgâh 100 cm yüksekliğinde ve girişten uzakta. Astronom geceleri çalışıyor: gözlem odası ve tamamen karartılabilen yatak odası gündüz uykusunu bölmeyecek biçimde kuruldu.', img: 'saat-atolyesi', alt: 'Kuzey ışıklı saat atölyesi: tezgâh, torna ve saat aletleri' },
      { h: 'İş eve taşmasın', p: 'Ebeveyn süitinde sıra yatak, banyo, giyinme; ikisine de doğrudan yataktan giriliyor. Atölye ile süit arasında kapı yok, mesai yatak odasına sızmıyor. Ana kapı ile garaj kapısı aynı giriş holüne açılıyor; iki araçlık garaj ayrı bir kutu değil, evin kütlesinin parçası.', img: 'giyinme', alt: 'Giyinme odası: meşe dolaplar, raflar ve puf' },
      { h: 'Dışarıda sakin bir kütle', p: 'Cephe antrasit mineral sıva; doğramalar antrasit, denizlikler traverten. Güneyde büyük sürme camlar terasa ve havuza açılıyor. Havuz kadranın ekinoks çizgisine paralel, çevresi iroko güverte. Bahçede zeytin, keçiboynuzu, erguvan ve lavanta var.', img: 'dis-teras', alt: 'Güney terası ve havuz: antrasit cephe, sürme camlar, şezlonglar' },
    ],
    gallery: [
      ['salon', 'Salon: düz kanepe, medya duvarı ve güney camları'],
      ['yemek', 'Yemek holü: sekiz kişilik masa ve kavisli konsol'],
      ['banyo', 'Ebeveyn banyosu: ayaklı küvet, tek lavabo ve walk-in duş'],
      ['dis-kus', 'Kuş bakışı: kadran biçimli kütle, gnomon cam çatısı ve havuz'],
    ],
    plan: ['plan', 'Renklendirilmiş zemin kat planı: döşemeler, teras, havuz, garaj ve peyzaj'],
  },
  {
    slug: 'doner-tabla-evi',
    name: 'Döner Tabla Evi',
    short: 'Bir tercüman ile bir restoran sahibi için, ortasında yuvarlak bir sofra olan ışınsal ev.',
    lead: 'Döner tabla, restoranlardaki yuvarlak masanın ortasında dönen tabla. Herkes merkeze eşit uzaklıkta oturur, yemek dönerek gelir, masanın baş köşesi yoktur. Çiftin iki mesleği de böyle bir masanın etrafında geçiyor: biri sofrayı kuruyor, öbürü toplantı masasında iki tarafın arasında sözü taşıyor. Ev de ortasında bir masa olan bir ev olarak kuruldu.',
    dir: 'doner-tabla',
    cover: 'sofra',
    card: 'dis',
    tone: 'Kestane, zincifre lake, ceviz, bakır',
    facts: [
      ['155 m²', 'net iç mekân'],
      ['7 m', 'çapında ortak sofra'],
      ['1,20 m', 'çapında dönen servis dolabı'],
      ['16', 'torna kestane kolon'],
    ],
    thoughts: [
      { h: 'Herkes merkeze eşit uzaklıkta', p: 'Plan ışınsal. Evin ortasında 7 metre çapında, 38 m²lik yuvarlak bir sofra var; bir oturma odası büyüklüğünde. Bütün odalar bu sofranın çevresinde dilimler halinde duruyor ve her biri merkeze bir kapı mesafesinde.', img: 'sofra', alt: 'Evin ortasındaki yuvarlak sofra, üstünde tepe ışıklığı' },
      { h: 'Yemek dönerek gelir', p: 'Mutfakla sofra arasında 1,20 metre çapında dönen bir servis dolabı var: pişen yemek dolapla sofraya, boş tabak mutfağa dönüyor. Rafları 85 ve 100 cm yüksekliğinde; biri kadının, biri erkeğin rahat erişim yüksekliği.', img: 'mutfak', alt: 'Mutfak: kavisli tezgâh, ada ve dönen servis dolabı' },
      { h: 'Tablanın kenarı gibi bir koridor', p: 'Özel odalar çevrede, ortak hayat merkezde. Sofrayı odalardan 1,10 metrelik bir halka koridor ayırıyor; tıpkı tablanın kenarı gibi. Evin bir ön cephesi ya da ekseni yok: giriş bir dilimden, teras başka bir dilimden açılıyor.', img: 'halka-koridor', alt: 'Sofrayı çevreleyen halka koridor ve kolonlar' },
      { h: 'Sessizlik kuzeyde, sabah doğuda', p: 'Dairenin kendi yönü yok; yönü dilimler alıyor. Sessizlik isteyen tercüme ve kaligrafi odaları kuzeye, ormanın yaygın ışığına bakıyor. Yatak odası sabah güneşini doğudan alıyor. Güney dilimi vadiye bakan terasa açılıyor.', img: 'kaligrafi', alt: 'Kuzeye bakan kaligrafi odası: alçak masa ve geniş pencere' },
      { h: 'Masa çatıya dönüştü', p: 'Yuvarlak, cilalı masa kesitte konik bir çatıya dönüştü: bölgenin kırma çatısını yuvarlağa çevirdik. Çatı 16 torna kestane kolona oturuyor; tepesindeki 2,40 metrelik ışıklık tam masanın üstüne düşüyor. 20° eğim ve 1,20 m saçak bol yağışa karşı, döşeme yerden 45 cm yüksekte.', img: 'dis-kus', alt: 'Kuş bakışı: konik çatı, tepe ışıklığı ve çevresindeki çay bahçeleri' },
      { h: 'Ölçü kullanıcıdan', p: 'Masa 1,80 metre; tablanın en uzak noktası 55 cm uzakta, böylece iki kullanıcı da uzanmadan ulaşıyor. Dilimler kama biçimli olduğu için derinlikleri 2,44 metrede tutuldu; dolaplar ve yataklar düz bölmelere yaslandı. İç mekânda kırmızı-kahve bir palet var: zincifre lake, ceviz, terrakota ve pirinç.', img: 'cay', alt: 'Çay köşesi: yuvarlak alçak masa, minderler ve vadi manzarası' },
    ],
    gallery: [
      ['teras', 'Güney terası: akşam ışığında sofraya açılan dilim'],
      ['giris', 'Giriş ve garaj: örtülü yol ve kestane cephe'],
      ['yatak', 'Yatak odası: doğudan sabah ışığı'],
      ['dis', 'Dışarıdan: yerden yükseltilmiş döşeme ve geniş saçak'],
    ],
    plan: ['plan', 'Zemin kat planı: ortadaki sofra, halka koridor ve çevresindeki dilim odalar'],
  },
  {
    slug: 'caydanlik-evi',
    name: 'Çaydanlık Evi',
    short: 'Ortak hobisi çay olan bir tercüman ile bir restoran sahibi için, büyük bir haznenin içine gömülü küçük bir demlik odası.',
    lead: 'İki katlı çaydanlıkta altta büyük bir hazne kaynar, üstte küçük demlik demlenir; ikisini buhar bağlar. Bu çiftte restoran sahibi hazneye benziyor: ateş, kalabalık, misafir. Tercüman ise demliğe: az ama yoğun, sessiz, beklemeyi bilen. İkisini bağlayan şey de günün çay molası. Ev bu üç parçayı plana koyuyor.',
    dir: 'caydanlik',
    cover: 'dis-gb',
    card: 'dis-gb',
    tone: 'Bakır, terrakota, kestane, kil',
    facts: [
      ['146 m²', 'net iç mekân'],
      ['3,3 : 1', 'büyük hacim ile demlik odasının oranı'],
      ['16,8 m²', 'tepe ışıklı demlik odası'],
      ['19 m²', 'vadiye uzanan teras'],
    ],
    thoughts: [
      { h: 'Büyük hazne, küçük demlik', p: 'Çaydanlıkta hazne ile demlik arasında aşağı yukarı üçe bir oran var. Plan bu oranı taşıyor: salon, yemek, mutfak ve çay nişinden oluşan 56 m²lik büyük hacim sıcak, güneye açık ve kalabalık; ortasındaki 16,8 m²lik demlik odası küçük ve sessiz. Ev tek katlı olduğu için ikisi üst üste değil, iç içe duruyor.', img: 'salon', alt: 'Salon: büyük hacmin güneye açılan en geniş yeri' },
      { h: 'Demlik odası', p: 'Tercüme ve kaligrafi bu odada yapılıyor. Büyük hacmin içine gömülü olduğu için yan penceresi yok; ışığını tepesindeki fenerden, kuzeyden alıyor. Duvarları 15 cm kil, döşemesi terrakota. Kalabalık evin tam ortasında, sesi dışarıda bırakan ayrı bir oda. Çalışma masası 72 cm.', img: 'demlik', alt: 'Demlik odası: tepe ışığı, kil duvarlar ve çalışma masası' },
      { h: 'Buhar bağlar', p: 'Çaydanlıkta iki parçayı buhar bağlıyor; evde bu işi çay nişi görüyor. Niş demlik odasının hemen önünde, yemek masasının yanında. Tezgâhı 92 cm, iki kullanıcının da rahat çalıştığı ortak bir yükseklik. Evin en çok uğranan köşesi burası.', img: 'cay', alt: 'Çay nişi ve yemek masası' },
      { h: 'Fener ve sarnıç', p: 'Dışarıdan ev tek bir kütle ve üstünde bir fener olarak okunuyor. Fener bakır kaplı; nemli iklimde zamanla yeşil bir patina tutacak. Çatıdan toplanan yağmur suyu doğu duvarındaki taş sarnıca iniyor ve bahçeyi suluyor: hazne gerçekten doluyor.', img: 'dis-kus', alt: 'Kuşbakışı: tek kütle, bakır fener ve teras' },
      { h: 'Emzik vadiye döker', p: 'Çaydanlığın ağzı evde 19 m²lik bir terasa dönüştü. Yemek alanından güneye, yamaca doğru genişleyen yamuk bir teras: 5,6 metreden 8 metreye açılıyor. Akşam evin ışığı buradan vadiye dökülüyor.', img: 'dis-teras', alt: 'Alacakaranlıkta güney terası' },
      { h: 'Ateş batıda', p: 'Restoran sahibinin mutfağı evin batısında; wok hattı batı duvarı boyunca uzanıyor. Kiler, vestiyer ve teknik oda kuzey bandında, mutfağın hemen arkasında. Yatak, giyinme, banyo ve misafir odası doğu kanadında, ateşten ve kalabalıktan uzakta.', img: 'mutfak', alt: 'Mutfak: wok hattı ve bakır davlumbaz' },
    ],
    gallery: [
      ['dis-giris', 'Giriş: garajı saran bakır kulp ve örtülü yol'],
      ['yatak', 'Yatak odası: doğu kanadında, ormana bakan pencere'],
      ['banyo', 'Banyo: bakır küvet ve terrakota'],
      ['misafir', 'Misafir odası: kestane ve keten'],
    ],
    plan: ['plan', 'Zemin kat planı: ortadaki demlik odası, çevresindeki büyük hacim ve güneye uzanan teras'],
  },
  {
    slug: 'serander-evi',
    name: 'Serander Evi',
    short: 'Ortak hobisi çay olan bir tercüman ile bir restoran sahibi için, kazıklar üstünde yükselen bir saklama evi.',
    lead: 'Serander, kazıklar üstünde duran ahşap bir ambar: mısır, fındık ve çay yerden kopuk, havadar bir gövdede saklanır ve kurur. Arsada zaten bir tane var. Bu çiftin ikisi de saklayan insanlar: tercüman sözlükleri, kitapları, kâğıdı ve analog filmi; restoran sahibi çayı, baharatı ve kurutulmuş malzemeyi. Hepsi nemden korunmalı. Ev de bir serander gibi yerden kaldırıldı.',
    dir: 'serander',
    cover: 'dis-gb',
    card: 'dis-gb',
    tone: 'Kestane, ladin çıta, keten, taş',
    facts: [
      ['137 m²', 'net iç mekân'],
      ['1,50 m', 'yerden yükseltilmiş döşeme'],
      ['4 × 5 m', 'kazık ızgarası'],
      ['20 m²', 'kafesli hayat galerisi'],
    ],
    thoughts: [
      { h: 'Yerden 1,50 metre yukarıda', p: 'Ev tek bir platform. Döşeme yerden 1,50 metre yukarıda ve 4 × 5 metrelik bir kazık ızgarasına oturuyor. Altından çay bahçesi ve yağmur suyu geçiyor, nem döşemeye değmiyor. Girişe garajın yanından dokuz basamakla çıkılıyor.', img: 'dis-gb', alt: 'Kazıklar üstündeki platform ve çay bahçesi' },
      { h: 'Fare tablası', p: 'Eski seranderlerde direklerin başında kemirgenleri durduran yassı diskler olur. Bu evde aynı detay kazık başlarında çelik disk olarak korundu; diskler döşemenin altında kalıyor. Merdiven basamakları 17/29 cm: iki kullanıcı için de rahat bir adım.', img: 'dis-giris', alt: 'Giriş merdiveni ve kazıklar' },
      { h: 'Kuzey saklar, güney yaşar', p: 'Plan iki sıradan oluşuyor. Kuzey sırada saklama ve sessizlik var: kiler, karanlık oda, tercüme odası, mutfak. Güney sırada salon, yemek, misafir ve yatak odası güneşe açılıyor. Aradan 1,20 metrelik bir hol geçiyor. Kiler rafları 40 ile 180 cm arasında; iki boyun da erişim bandı.', img: 'kiler', alt: 'Kiler: çay, baharat ve kurutulmuş malzeme rafları' },
      { h: 'Karanlık oda ve arşiv', p: 'Analog film ve kâğıt arşivi için 6,7 m²lik bir karanlık oda var; tezgâhı 90 cm. Hemen yanında tercüme odası: kitaplar, sözlükler ve kuzeyden gelen yaygın ışık. Güneşten ve nemden korunması gereken her şey kuzey sırada.', img: 'karanlik', alt: 'Karanlık oda: kırmızı ışık ve arşiv çekmeceleri' },
      { h: 'Çift cidar', p: 'Cephe iki katmanlı: dışta ladin çıtalardan bir kafes, içte cam. Kafes doğrudan güneşi kırıyor ve içeriye çizgili, yaygın bir ışık bırakıyor; kâğıda ve filme zarar vermeyen bir ışık. Geniş saçaklı kırma çatı yağmuru cepheden uzak tutuyor.', img: 'tercume', alt: 'Tercüme odası: kafesten süzülen ışık ve kitaplık' },
      { h: 'Hayat', p: 'Salon ve yemek alanı sürgü kapılarla evin önündeki galeriye, "hayat"a açılıyor. Kafesle sarılı bu 20 m²lik alan evin terası: yağmurda da oturulabilen yarı açık bir oda. Arsadaki eski serander yerinde kalıyor ve bahçenin öbür ucunda küçük bir çay evine dönüşüyor.', img: 'salon', alt: 'Salon ve hayata açılan sürgü kapılar' },
    ],
    gallery: [
      ['dis-aksam', 'Akşam: eski serander ve yeni ev aynı bahçede'],
      ['yemek', 'Yemek ve mutfak: kestane kolonlar ve açık raflar'],
      ['yatak', 'Yatak odası: kafesin ardından süzülen ışık'],
      ['dis-kus', 'Kuşbakışı: çay bahçesinin ortasında kazıklı platform'],
    ],
    plan: ['plan', 'Platform katı planı: kuzeyde saklama odaları, güneyde yaşam odaları, önde kafesli hayat ve bahçedeki eski serander'],
  },
  {
    slug: 'sepet-evi',
    name: 'Sepet Evi',
    short: 'Ortak hobisi çay olan bir tercüman ile bir restoran sahibi için, iki şeridin birbirine örüldüğü ve ortasında bir çay avlusu olan ev.',
    lead: 'Ev iki örgü nesneden çıktı: çay toplayıcısının sepeti ve restoran mutfağının bambu buhar sepeti. Örgünün kuralı basit: iki şerit birbirinin bir üstünden, bir altından geçer; sepet tutar ama nefes alır. Tercümanın hayatı bir şerit, restoran sahibininki öbürü. Her biri kendi çizgisini koruyor, kesiştikleri yerde birbirini tutuyor. Ortada kalan boşluk sepetin içi: bir çay avlusu.',
    dir: 'sepet',
    cover: 'dis-aksam',
    card: 'dis-aksam',
    tone: 'Kestane, ladin, örgü kafes, taş',
    facts: [
      ['166 m²', 'net iç mekân, avlu dahil'],
      ['15 m²', 'cam çatılı çay avlusu'],
      ['2,40 m', 'çapında tepe penceresi'],
      ['4 × 4 m', 'hücre ızgarası'],
    ],
    thoughts: [
      { h: 'İki şerit', p: 'Ev 4 × 4 metrelik bir hücre ızgarasına kurulu. Kuzeyde ve batıda tercümanın şeridi: yatak, tercüme, kaligrafi. Güneyde ve doğuda restoran sahibinin şeridi: giriş, mutfak, yemek, misafir, kiler. Salon iki şeridin üst üste bindiği kuzeydoğu köşesinde.', img: 'dis-kus', alt: 'Kuşbakışı: iki şerit, cam çatılı avlu ve pergola' },
      { h: 'Sepetin içi: çay avlusu', p: 'İki şeridin arasında kalan 15 m²lik avlu cam çatıyla örtülü; ortasında 2,40 metre çapında bir tepe penceresi var. Buhar sepetinin yuvarlağı hem bu pencerede hem altındaki çay masasında tekrar ediyor. Masa 72 cm: çay oturarak demleniyor.', img: 'avlu', alt: 'Çay avlusu: yuvarlak masa ve tepe penceresi' },
      { h: 'Dolaşım da örülü', p: 'Evde iki geçit var. Batıdaki girişten yatak odasına gidiyor ve özel kalıyor; doğudaki yemekten salona ve misafir odasına gidiyor ve ortak. Avlu ikisinin düğümü: tercüme odası, kaligrafi odası ve mutfak avluya açılıyor. Duvarların iç yüzündeki renkli bant hangi şeridin içinde olduğunuzu gösteriyor.', img: 'ic-giris', alt: 'Giriş ve geçit: taş döşeme ve örgü kafes' },
      { h: 'Buharın mutfağı', p: 'Mutfak ve yemek restoran sahibinin şeridinde; ikisi açık ve sürgülerle avluya bağlanıyor. Buharlı pişirme istasyonu 92 cm yüksekliğinde. Kiler mutfağın arkasında, teknik odaya kilerden giriliyor.', img: 'mutfak', alt: 'Mutfak ve yemek: açık tezgâh ve avluya bakan cam' },
      { h: 'Kuzey ışığında yazı', p: 'Kaligrafi ve tercüme odaları tercümanın şeridinde; ormana ve kuzeyin yaygın ışığına bakıyorlar. Kaligrafi odası bir yüzüyle cam duvardan avluya açılıyor. Sessizlik şeridin kendisinde: ortak alanlar öbür şeritte kalıyor.', img: 'kaligrafi', alt: 'Kaligrafi odası: çalışma masası ve avluya açılan cam' },
      { h: 'Örgü cephe', p: 'Güney camlarının önünde çapraz örgü bir kestane kafes var: güneşi kırıyor, sepet gibi nefes alıyor. Terasın üstündeki ahşap pergola sepetin sapı; iki şeridi avlunun üstünden bağlıyor. Malzeme de şeride göre değişiyor: tercümanın tarafı koyu kestane, restoran sahibininki açık ladin.', img: 'dis-giris', alt: 'Garaj önünden örgü kafesli cephe' },
    ],
    gallery: [
      ['salon', 'Salon: iki şeridin buluştuğu köşe'],
      ['tercume', 'Tercüme odası: kitaplık ve kuzey ışığı'],
      ['yatak', 'Yatak odası: tercümanın şeridinin sonunda'],
      ['misafir', 'Misafir odası: vadiye bakan pencere'],
    ],
    plan: ['plan', 'Zemin kat planı: kuzeybatıda ve güneydoğuda iki L şerit, ortada cam çatılı çay avlusu'],
  },
];

// İtalyan iç mekân ustaları — yalnız kesin bilinen eserler
export const masters = [
  {
    name: 'Gio Ponti',
    life: '1891–1979',
    work: 'Villa Planchart',
    where: 'Caracas, 1953–1957',
    p: 'Ponti evi bir bütün olarak tasarladı: duvarlar, tavanlar, mobilyalar ve ışık aynı elden çıktı. Renkli tavan düzlemleri ve havada duruyormuş gibi görünen duvarlarla odalar birbirine akıyor.',
    learn: 'Mobilyayı mekândan ayrı düşünmemeyi.',
  },
  {
    name: 'Carlo Scarpa',
    life: '1906–1978',
    work: 'Negozio Olivetti',
    where: 'Venedik, 1957–1958',
    p: 'Dar ve karanlık bir dükkânı, su gibi akan bir mermer merdiven ve mozaik zeminle sergi alanına çevirdi. Her birleşim yeri, her derz ayrı bir detay olarak çizildi.',
    learn: 'Malzemenin birleştiği yerin de tasarım olduğunu.',
  },
  {
    name: 'Piero Portaluppi',
    life: '1888–1967',
    work: 'Villa Necchi Campiglio',
    where: 'Milano, 1932–1935',
    p: 'Şehrin içinde bahçeli, havuzlu bir aile evi. Ceviz paneller, ince metal detaylar ve büyük cam yüzeylerle dönemin konforunu sade bir düzene oturttu.',
    learn: 'Lüksün süsle değil, oranla kurulabileceğini.',
  },
  {
    name: 'Franco Albini',
    life: '1905–1977',
    work: 'Palazzo Bianco Müzesi',
    where: 'Cenova, 1949–1951',
    p: 'Tarihi bir sarayın içine hafif, ince taşıyıcılarla yeni bir sergi düzeni kurdu. Eserler duvardan ayrıldı, ışık ve boşluk eserin parçası oldu.',
    learn: 'Eski bir yapıya saygıyla, hafif dokunmayı.',
  },
  {
    name: 'Gae Aulenti',
    life: '1927–2012',
    work: 'Musée d’Orsay iç düzenlemesi',
    where: 'Paris, 1980–1986',
    p: 'Eski bir tren garını müzeye çevirirken dev çatıyı olduğu gibi bıraktı, altına taştan sakin hacimler yerleştirdi. Büyük boşluk ile insan ölçeği aynı yerde buluştu.',
    learn: 'Büyük bir hacmi insan ölçeğine indirmeyi.',
  },
  {
    name: 'Ettore Sottsass',
    life: '1917–2007',
    work: 'Memphis Grubu',
    where: 'Milano, 1981',
    p: 'Kurduğu grupla mobilyayı renk, desen ve mizahla yeniden düşündü. Bir dolabın ya da kitaplığın odanın karakterini tek başına değiştirebileceğini gösterdi.',
    learn: 'Tek bir parçanın odaya kişilik verebileceğini.',
  },
];

export const steps = [
  { h: 'Dinlemek', p: 'İşe evde yaşayacak insanlardan başlıyoruz: meslekleri, boyları, hobileri, günlerinin nasıl geçtiği. Sabah kim önce kalkıyor, akşam masada kaç kişi oturuyor, misafir ne sıklıkla geliyor; hepsini not ediyoruz.' },
  { h: 'Arsa ve iklim', p: 'Arsayı yerinde geziyoruz. Güneşin yılın farklı günlerinde nereden doğduğunu, rüzgârın yönünü, eğimi ve manzarayı ölçüyoruz. Ev daha çizilmeden nereye bakacağı belli oluyor.' },
  { h: 'Tek bir fikir', p: 'İki hayatın kesiştiği yerden somut bir kavram seçiyoruz: fotoğrafı çekilebilen, ölçüsü ve kuralı olan bir nesne. Güneş saati ya da döner tabla gibi; soyut bir sıfat değil, elle tutulur bir şey.' },
  { h: 'Plan', p: 'Kavramın kuralını plana koyuyoruz. Odaların sırası, duvarların açısı, çatının biçimi o kuraldan çıkıyor. Kavram çıkarıldığında plan da değişiyorsa doğru yoldayız.' },
  { h: 'Malzeme ve ışık', p: 'Yönü, ışığı, malzemeyi ve ölçüyü kullanıcıya göre ayarlıyoruz. Doğal taş, ahşap, kireç sıva; her yüzeyi günün hangi saatinde nasıl göründüğüne göre seçiyoruz.' },
  { h: 'Görselleştirme', p: 'Evi renderlarla, çizimlerle ve kısa yapılış filmleriyle anlatıyoruz. İnşaat başlamadan odaların içinde dolaşabiliyor, değiştirmek istediğiniz yeri o aşamada söyleyebiliyorsunuz.' },
  { h: 'Şantiye ve teslim', p: 'Uygulama projesini hazırlayıp şantiyeyi ustalarla birlikte takip ediyoruz. Detaylar yerinde çözülüyor; anahtar teslim edildikten sonra da evin ilk yılında yanınızdayız.' },
];

// Referans projeler: başka tasarımcıların işleri, görseller Wikimedia Commons'tan (serbest lisans, kaynak gösterilerek).
// Görseller 1600/820 px'e küçültülüp WebP'ye çevrildi; Villa Girasole'de tarama kenarı kırpıldı.
export const refs = [
  {
    slug: 'villa-necchi-campiglio', img: 'necchi', name: 'Villa Necchi Campiglio', who: 'Piero Portaluppi', where: 'Milano', year: '1932–1935', kind: 'Konut',
    alt: 'Villa Necchi Campiglio’da ahşap kaplamalı merdiven holü',
    p: 'Şehrin ortasında bahçeli bir aile evi. Merdiven holünden kapı kollarına kadar her parça aynı elden çıktı; ev, Milano’da ısıtmalı yüzme havuzu olan ilk özel konutlardan biri.',
    take: 'Kapı kolunu da planın parçası saymak.',
    credit: { author: 'Sailko', license: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/', page: 'https://commons.wikimedia.org/wiki/File:Villa_necchi_campiglio,_vano_scale_01.jpg' },
  },
  {
    slug: 'negozio-olivetti', img: 'olivetti', name: 'Negozio Olivetti', who: 'Carlo Scarpa', where: 'Venedik', year: '1957–1958', kind: 'Mağaza',
    alt: 'Negozio Olivetti’de havada duruyormuş gibi görünen taş basamaklı merdiven',
    p: 'San Marco Meydanı’nda dar ve derin bir dükkân. Scarpa, ince taş basamakları duvardan çıkıp havada duruyormuş gibi dizdi; merdiven mağazanın en büyük vitrinine dönüştü.',
    take: 'Zorunlu bir elemanı mekânın odağı yapmak.',
    credit: { author: 'seier+seier', license: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Stairs,_carlo_scarpa,_olivetti_showroom,_venice_1957-58_(4921121521).jpg' },
  },
  {
    slug: 'querini-stampalia', img: 'querini', name: 'Fondazione Querini Stampalia', who: 'Carlo Scarpa', where: 'Venedik', year: '1959–1963', kind: 'İç mekân',
    alt: 'Querini Stampalia’nın zemin katında traverten kaplı duvarlar ve ışık bantları',
    p: 'Eski bir sarayın zemin katı. Scarpa yükselen kanal suyuyla savaşmak yerine ona yer açtı: su kanallarla içeri girip çıkıyor, traverten duvarlar ve ışık bantları mekânı sakin tutuyor.',
    take: 'Sorunu saklamak yerine tasarımın içine almak.',
    credit: { author: 'Sailko', license: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/', page: 'https://commons.wikimedia.org/wiki/File:Palazzo_querini_stampalia,_piano_terra_e_giardino_di_carlo_scarpa_01.jpg' },
  },
  {
    slug: 'castelvecchio', img: 'castelvecchio', name: 'Museo di Castelvecchio', who: 'Carlo Scarpa', where: 'Verona', year: '1958–1974', kind: 'Müze',
    alt: 'Verona’daki Castelvecchio’nun avlusu ve bahçesi',
    p: 'Ortaçağdan kalma bir kaleyi müzeye çeviren uzun bir çalışma. Scarpa eski ile yeniyi birbirine yapıştırmadı; aralarında boşluk bırakarak her katmanın okunmasını sağladı.',
    take: 'Yeni ile eskinin birleştiği yeri görünür bırakmak.',
    credit: { author: 'MaryG90', license: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', page: 'https://commons.wikimedia.org/wiki/File:Castelvecchio_Verona_interno.jpg' },
  },
  {
    slug: 'palazzo-bianco', img: 'palazzo-bianco', name: 'Palazzo Bianco Müzesi', who: 'Franco Albini', where: 'Cenova', year: '1949–1951', kind: 'Müze',
    alt: 'Palazzo Bianco Müzesi’nde beyaz duvarlı bir sergi salonu',
    p: 'Savaş sonrası yenilenen bir saray müzesi. Albini tabloları ağır çerçevelerden kurtarıp ince destekler üzerine aldı; eserle izleyici arasında başka bir şey kalmadı.',
    take: 'Taşıyan elemanı olabildiğince geri çekmek.',
    credit: { author: 'Eocce', license: 'CC BY-SA 4.0', licUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/wiki/File:Palazzo_Bianco,_allestimento_III_piano,_Musei_di_Strada_Nuova.jpg' },
  },
  {
    slug: 'musee-d-orsay', img: 'orsay', name: 'Musée d’Orsay', who: 'Gae Aulenti', where: 'Paris', year: '1980–1986', kind: 'Müze',
    alt: 'Musée d’Orsay’ın cam tonozlu büyük salonu ve heykel galerisi',
    p: '1900’de yapılmış bir tren garı. Aulenti büyük tonozu olduğu gibi bıraktı, altına taş kaplı bir “sokak” ve iki yanına sergi odaları kurdu; istasyonun ölçeği müzeye geçti.',
    take: 'Var olan yapının ölçeğini korumak.',
    credit: { author: 'eugene_o', license: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Paris_75007_Mus%C3%A9e_d%27Orsay_Grande_nef_centrale_20180704.jpg' },
  },
  {
    slug: 'villa-planchart', img: 'planchart', name: 'Villa Planchart', who: 'Gio Ponti', where: 'Caracas', year: '1953–1957', kind: 'Konut',
    alt: 'Caracas’taki Villa Planchart’ın ön cephesi',
    p: 'Bir tepe üzerinde, bir koleksiyoncu çift için. Ponti evi bir bütün olarak çizdi: duvarlar, tavanlar, mobilyalar ve ışık aynı elden çıktı; ince çatı ev üzerinde uçuyormuş gibi durur.',
    take: 'Evi, oturanların hayatına göre bir bütün olarak çizmek.',
    credit: { author: 'Riccio Leon', license: 'CC BY 2.0', licUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://commons.wikimedia.org/wiki/File:Villa_Planchart_frente_(6021173226).jpg' },
  },
  {
    slug: 'casa-malaparte', img: 'malaparte', name: 'Casa Malaparte', who: 'Adalberto Libera', where: 'Capri', year: '1938–1942', kind: 'Konut',
    alt: 'Capri’de denize uzanan kayalığın ucunda Casa Malaparte',
    p: 'Denize uzanan bir kayalığın ucunda tek bir kütle. Ters bir merdiven çatıya çıkar, çatı da korkuluksuz bir terasa döner; ev kayalığın devamı gibi okunur.',
    take: 'Arsayı, evin kavramına dönüştürmek.',
    credit: { author: 'Jerzy Strzelecki', license: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', page: 'https://commons.wikimedia.org/wiki/File:Villa_Malaparte_(Capri)_01_(js).jpg' },
  },
  {
    slug: 'villa-girasole', img: 'girasole', name: 'Villa Girasole', who: 'Angelo Invernizzi', where: 'Marcellise, Verona', year: '1929–1935', kind: 'Konut',
    alt: '1936 tarihli fotoğrafta Villa Girasole’nin dönen üst kütlesi',
    p: 'Güneşi izlemek için dönen bir ev. Üst kütle dairesel raylar üzerinde yavaşça döner ve odalar gün boyunca güneşe bakar. Hem güneş saatine hem dönen tablaya en yakın akraba.',
    take: 'Tek bir hareketin bütün evi belirleyebileceği.',
    credit: { author: 'Bilinmiyor (1936)', license: 'Kamu malı', licUrl: '', page: 'https://commons.wikimedia.org/wiki/File:Veduta_di_Villa_Girasole,_Marcellise,_Verona_(1936).jpg' },
  },
];

// Yapılış videoları (Muse Video 2.0 / Higgsfield, tek çekim 13 sn, kaynak/ai/muse): ev başına aşama başlangıçları sn.
export const film = {
  stages: {
    'gunes-saati-evi': [[0, 'Temel'], [0.8, 'Duvarlar'], [1.2, 'Çatı'], [3, 'Bitmiş ev'], [4.4, 'Arının gözünden'], [5.6, 'Salon'], [7.9, 'Mutfak'], [9.6, 'Çalışma odası'], [11, 'Yatak odası']],
    'doner-tabla-evi': [[0, 'Temel'], [0.7, 'Kolonlar'], [1.7, 'Çatı'], [3.2, 'Bitmiş ev'], [4.4, 'Arının gözünden'], [5.9, 'Yemek salonu'], [7.8, 'Mutfak'], [9.6, 'Tercüme odası'], [10.9, 'Yatak odası']],
  },
  videos: { 'gunes-saati-evi': 'gunes-saati', 'doner-tabla-evi': 'doner-tabla' },
};

// Kafe tasarımı: devralınan karanlık bir kafenin krem-kahve dönüşümü (müşteri adı yok)
export const cafe = {
  name: 'Kafe tasarımı',
  short: 'Karanlık, mağara temalı bir kafeyi sökmeden aydınlığa çevirdik: dokular kaldı, renkler değişti.',
  lead: 'Siyah tavanlı, parlak mermer panelli bir kafe devraldık. Bütçe sınırlıydı ve işçilik dahildi; her şeyi söküp baştan yapmak yerine var olanı dönüştürmeyi seçtik. Kış bahçesi ve yaklaşık 180 m² iç mekân üç tona indirildi: krem duvar, kum tavan, mocha nişler.',
  facts: [['≈180 m²', 'iç mekân + kış bahçesi'], ['3 ton', 'krem · kum · mocha'], ['0', 'sökülen tavan']],
  ideas: [
    ['Dokuyu koru, rengi değiştir', 'Kabarcıklı tavan sökülmedi, kum rengine boyandı. Artık el sıvası bir mağara tavanı gibi okunuyor.'],
    ['Ay yerine güneş', 'Duvardaki ay kabartması latte ve terrakota tonlarıyla bir güneş diskine döndü; aydınlık salonun fotoğraf noktası oldu.'],
    ['Sahne ve bar yerinde', 'Sahnenin siyah eteği keten görünümlü kumaşla, bar çam çıta ve raf altı ışıkla değişti; ikisi de salonun parçası oldu.'],
  ],
  gallery: [['kis-bahcesi', 'Kış bahçesi: hasır sarkıtlar ve hardal sandalyeler'], ['ana-salon', 'Ana salon: yenilenen koltuk grupları ve kil sıva duvar'], ['kolonlu-salon', 'Kolonlu salon: kum rengine boyanan dokulu tavan'], ['gunes-kosesi', 'Güneş köşesi: ay kabartmasından güneş diskine'], ['sahne', 'Sahne: keten etek ve krem perdeler'], ['bar', 'Bar: mocha paneller, çam çıta ve raf altı ışık']],
};
