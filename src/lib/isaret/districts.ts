export type Side = "avrupa" | "anadolu";
export type District = {
  slug: string;
  name: string;
  side: Side;
  neighbors: string[];
  note: string;
};

const d = (name: string, slug: string, side: Side, neighbors: string[], note: string): District => ({
  name,
  slug,
  side,
  neighbors,
  note,
});

export const districts: District[] = [
  d("Adalar", "adalar", "anadolu", ["Kartal", "Maltepe", "Pendik"], "Büyükada, Heybeliada, Burgazada ve Kınalıada'dan oluşan Adalar'da resmi işlemlerin bir kısmı karşı kıyıda yapıldığı için yolculuk ve randevu saatini birlikte planlıyoruz."),
  d("Arnavutköy", "arnavutkoy", "avrupa", ["Başakşehir", "Eyüpsultan", "Çatalca"], "Hızla büyüyen konut alanlarıyla Arnavutköy'de tapu ve noter işlemleri sık gündeme geliyor; geniş ilçede randevu noktasını önceden netleştiriyoruz."),
  d("Ataşehir", "atasehir", "anadolu", ["Kadıköy", "Üsküdar", "Ümraniye", "Maltepe", "Sancaktepe"], "Finans ve iş merkezlerinin yoğun olduğu Ataşehir'de banka sözleşmeleri, iş görüşmeleri ve kurumsal toplantılar için destek veriyoruz."),
  d("Avcılar", "avcilar", "avrupa", ["Küçükçekmece", "Esenyurt", "Beylikdüzü"], "Üniversite kampüsü ve yerleşik mahalleleriyle Avcılar'da eğitim görüşmeleri ile noter ve banka işlemleri öne çıkıyor."),
  d("Bağcılar", "bagcilar", "avrupa", ["Esenler", "Güngören", "Bahçelievler", "Küçükçekmece", "Başakşehir"], "İstanbul'un en kalabalık ilçelerinden Bağcılar'da sağlık, okul ve resmi kurum görüşmeleri için planlı tercümanlık yapıyoruz."),
  d("Bahçelievler", "bahcelievler", "avrupa", ["Bakırköy", "Bağcılar", "Güngören", "Küçükçekmece"], "Ana ulaşım hatlarına yakın Bahçelievler'de noter, banka ve hastane randevularına kısa sürede ulaşabiliyoruz."),
  d("Bakırköy", "bakirkoy", "avrupa", ["Zeytinburnu", "Bahçelievler", "Güngören", "Küçükçekmece"], "Hastaneleri, noterlikleri ve adliyesiyle Bakırköy, Avrupa yakasında resmi ve hukuki işlemlerin yoğun olduğu ilçelerden biri."),
  d("Başakşehir", "basaksehir", "avrupa", ["Arnavutköy", "Esenyurt", "Küçükçekmece", "Bağcılar", "Esenler", "Sultangazi", "Eyüpsultan"], "Büyük hastane kampüsü ve yeni konut alanlarıyla Başakşehir'de sağlık görüşmeleri ile tapu işlemleri sık talep ediliyor."),
  d("Bayrampaşa", "bayrampasa", "avrupa", ["Eyüpsultan", "Gaziosmanpaşa", "Esenler", "Zeytinburnu", "Fatih"], "Merkezi konumuyla Bayrampaşa'da noter, belediye ve banka işlemlerine hızlı planlama yapıyoruz."),
  d("Beşiktaş", "besiktas", "avrupa", ["Şişli", "Sarıyer", "Beyoğlu", "Kağıthane"], "Üniversiteleri, kültür mekânları ve iş merkezleriyle Beşiktaş'ta etkinlik, seminer ve kurumsal toplantılar için destek veriyoruz."),
  d("Beykoz", "beykoz", "anadolu", ["Üsküdar", "Ümraniye", "Çekmeköy", "Şile"], "Boğaz kıyısından ormanlık köylere uzanan Beykoz'da mesafeler uzun olabildiği için randevu yerini ve ulaşımı önceden planlıyoruz."),
  d("Beylikdüzü", "beylikduzu", "avrupa", ["Esenyurt", "Büyükçekmece", "Avcılar"], "Site yaşamının yaygın olduğu Beylikdüzü'nde tapu, banka ve okul görüşmeleri en sık talep edilen işlemler arasında."),
  d("Beyoğlu", "beyoglu", "avrupa", ["Şişli", "Beşiktaş", "Kağıthane", "Eyüpsultan", "Fatih"], "Tarihi ve kültürel merkezleriyle Beyoğlu'nda etkinlik ve basın toplantılarının yanında noter ve resmi kurum işlemlerinde de yanınızdayız."),
  d("Büyükçekmece", "buyukcekmece", "avrupa", ["Beylikdüzü", "Esenyurt", "Çatalca", "Silivri"], "Göl ve sahil arasında uzanan Büyükçekmece'de adliye, tapu ve noter işlemleri için randevu saatine göre geliyoruz."),
  d("Çatalca", "catalca", "avrupa", ["Silivri", "Büyükçekmece", "Arnavutköy"], "Kırsal mahalleleri geniş bir alana yayılan Çatalca'da yüz yüze randevuları önceden planlıyor, kısa görüşmeler için online desteği öneriyoruz."),
  d("Çekmeköy", "cekmekoy", "anadolu", ["Ümraniye", "Sancaktepe", "Beykoz", "Şile"], "Yeşil alanları ve yeni yerleşimleriyle Çekmeköy'de tapu, banka ve okul görüşmeleri için destek veriyoruz."),
  d("Esenler", "esenler", "avrupa", ["Bağcılar", "Güngören", "Bayrampaşa", "Başakşehir", "Sultangazi"], "Şehirlerarası otogara yakınlığıyla Esenler, İstanbul dışından gelenlerin işlemleri için de sık tercih edilen bir buluşma noktası."),
  d("Esenyurt", "esenyurt", "avrupa", ["Avcılar", "Beylikdüzü", "Büyükçekmece", "Başakşehir", "Küçükçekmece"], "Türkiye'nin en kalabalık ilçelerinden Esenyurt'ta noter, tapu ve hastane işlemleri için yüz yüze destek veriyoruz."),
  d("Eyüpsultan", "eyupsultan", "avrupa", ["Gaziosmanpaşa", "Sultangazi", "Kağıthane", "Sarıyer", "Arnavutköy", "Bayrampaşa", "Beyoğlu", "Fatih", "Başakşehir"], "Haliç kıyısından Karadeniz'e uzanan geniş Eyüpsultan'da randevu noktasına göre ulaşım planı yapıyoruz."),
  d("Fatih", "fatih", "avrupa", ["Zeytinburnu", "Bayrampaşa", "Eyüpsultan", "Beyoğlu"], "Tarihi yarımadada köklü hastaneler, kamu kurumları ve noterlikler bulunan Fatih'te resmi işlemler için yanınızdayız."),
  d("Gaziosmanpaşa", "gaziosmanpasa", "avrupa", ["Eyüpsultan", "Sultangazi", "Bayrampaşa", "Esenler"], "Gaziosmanpaşa'da adliye, noter ve sağlık görüşmelerinde planlı işaret dili tercümanlığı yapıyoruz."),
  d("Güngören", "gungoren", "avrupa", ["Bağcılar", "Bahçelievler", "Bakırköy", "Esenler", "Zeytinburnu"], "Küçük yüz ölçümlü ve yoğun nüfuslu Güngören'de çevre ilçelerdeki kurumlara da kolayca eşlik ediyoruz."),
  d("Kadıköy", "kadikoy", "anadolu", ["Üsküdar", "Ataşehir", "Maltepe"], "Anadolu yakasının ticaret ve kültür merkezlerinden Kadıköy'de noter, hastane ve etkinlik tercümanlığı en sık talep edilen hizmetler."),
  d("Kağıthane", "kagithane", "avrupa", ["Şişli", "Beşiktaş", "Eyüpsultan", "Sarıyer", "Beyoğlu"], "Yeni ofis bölgeleriyle Kağıthane'de iş görüşmeleri ve kurumsal toplantılar ile noter işlemleri için destek veriyoruz."),
  d("Kartal", "kartal", "anadolu", ["Maltepe", "Pendik", "Sultanbeyli", "Sancaktepe"], "Anadolu yakasının büyük adliyesine ve hastanelerine ev sahipliği yapan Kartal'da duruşma ve sağlık görüşmeleri öne çıkıyor."),
  d("Küçükçekmece", "kucukcekmece", "avrupa", ["Avcılar", "Bakırköy", "Bahçelievler", "Bağcılar", "Başakşehir", "Esenyurt"], "Geniş ve kalabalık Küçükçekmece'de hastane, adliye ve okul görüşmeleri için randevulu destek sağlıyoruz."),
  d("Maltepe", "maltepe", "anadolu", ["Kadıköy", "Ataşehir", "Kartal", "Sancaktepe", "Sultanbeyli"], "Sahil şeridi ve yoğun konut alanlarıyla Maltepe'de noter, banka ve hastane işlemlerinde yanınızdayız."),
  d("Pendik", "pendik", "anadolu", ["Kartal", "Tuzla", "Sultanbeyli"], "Havalimanı ve hızlı tren bağlantısıyla Pendik'te şehir dışından gelenlerin işlemlerine ve hastane randevularına destek veriyoruz."),
  d("Sancaktepe", "sancaktepe", "anadolu", ["Ümraniye", "Ataşehir", "Maltepe", "Kartal", "Sultanbeyli", "Çekmeköy"], "Büyüyen konut alanlarıyla Sancaktepe'de tapu, banka ve hastane işlemleri sık talep ediliyor."),
  d("Sarıyer", "sariyer", "avrupa", ["Beşiktaş", "Kağıthane", "Eyüpsultan"], "Maslak iş merkezlerinden Boğaz köylerine uzanan Sarıyer'de kurumsal toplantılar ve noter işlemleri için geliyoruz."),
  d("Silivri", "silivri", "avrupa", ["Çatalca", "Büyükçekmece"], "Şehir merkezine uzak Silivri'de yüz yüze görüşmeleri önceden planlıyor, uygun görüşmeler için online tercümanlığı öneriyoruz."),
  d("Sultanbeyli", "sultanbeyli", "anadolu", ["Sancaktepe", "Pendik", "Kartal", "Maltepe"], "Sultanbeyli'de belediye, okul ve sağlık görüşmelerinde işaret dili tercümanı desteği veriyoruz."),
  d("Sultangazi", "sultangazi", "avrupa", ["Gaziosmanpaşa", "Eyüpsultan", "Başakşehir", "Esenler"], "Kalabalık mahalleleriyle Sultangazi'de resmi kurum, okul ve hastane görüşmelerinde yanınızdayız."),
  d("Şile", "sile", "anadolu", ["Beykoz", "Çekmeköy"], "Karadeniz kıyısındaki Şile'de mesafe nedeniyle yüz yüze randevuları önceden planlıyor, kısa görüşmeler için online bağlantıyı öneriyoruz."),
  d("Şişli", "sisli", "avrupa", ["Beşiktaş", "Beyoğlu", "Kağıthane", "Eyüpsultan"], "İstanbul'un adliye ve iş merkezlerine yakın Şişli'de noter, mahkeme ve kurumsal görüşmeler en çok talep edilen işler."),
  d("Tuzla", "tuzla", "anadolu", ["Pendik"], "Sanayi bölgeleri ve tersaneleriyle Tuzla'da iş sağlığı eğitimleri ve işyeri görüşmeleri için de destek veriyoruz."),
  d("Ümraniye", "umraniye", "anadolu", ["Üsküdar", "Ataşehir", "Beykoz", "Çekmeköy", "Sancaktepe"], "Hastaneleri ve iş merkezleriyle Ümraniye'de sağlık görüşmeleri, banka işlemleri ve iş toplantıları öne çıkıyor."),
  d("Üsküdar", "uskudar", "anadolu", ["Kadıköy", "Ataşehir", "Ümraniye", "Beykoz"], "Köklü hastaneleri, üniversiteleri ve noterlikleriyle Üsküdar'da sağlık, eğitim ve resmi işlemler için yanınızdayız."),
  d("Zeytinburnu", "zeytinburnu", "avrupa", ["Fatih", "Bakırköy", "Güngören", "Bayrampaşa"], "Sahil ve tarihi surlar arasındaki Zeytinburnu'nda hastane, noter ve belediye işlemlerinde destek veriyoruz."),
];

export const districtBySlug = Object.fromEntries(districts.map((x) => [x.slug, x])) as Record<string, District>;
export const districtByName = Object.fromEntries(districts.map((x) => [x.name, x])) as Record<string, District>;

export const districtPath = (x: District) => `/istanbul/${x.slug}-isaret-dili-tercumani`;
export function districtFromParam(param: string) {
  const m = param.match(/^(.+)-isaret-dili-tercumani$/);
  return m ? districtBySlug[m[1]] : undefined;
}

// Rotating copy so the 39 pages are not near-duplicates of each other.
const intros = [
  (n: string) => `${n}'da yaşıyor ya da işiniz için ${n}'daki bir kuruma gidecekseniz, yeminli işaret dili tercümanımız randevu saatinde yanınızda olur.`,
  (n: string) => `${n} içinde bir noterde, hastanede ya da resmi kurumda görüşmeniz mi var? İşaret dili tercümanını tarih ve saate göre planlıyor, işlemin başından sonuna kadar eşlik ediyoruz.`,
  (n: string) => `${n}'daki işlemleriniz için tercüman ararken yeminli olup olmadığını, gideceğiniz kurumu tanıyıp tanımadığını ve zamanında gelip gelmeyeceğini merak etmeniz doğal. Biz bu soruları randevu öncesinde netleştiriyoruz.`,
];
const howTo = [
  "Telefonla arayın ya da WhatsApp'tan yazın; işlem türünü, kurumu, tarihi ve saati paylaşın. Uygunluk ve ücret bilgisi randevu kesinleşmeden önce iletilir.",
  "İlk adım kısa bir mesaj: hangi işlem, hangi kurum, ne zaman. Gerekiyorsa kurumun tercüman ve tanık koşullarını önceden teyit ediyor, işlem günü belirlenen noktada buluşuyoruz.",
  "Randevu bilgilerini gönderdiğinizde planlamayı yapıyor, gerekli belgeler ve tanık gibi ayrıntıları önceden hatırlatıyoruz. Böylece işlem günü kurumda zaman kaybetmezsiniz.",
];

/** Turkish locative/dative suffix helper for district names. */
export function suffix(name: string, kind: "da" | "dan") {
  const vowels = name.toLocaleLowerCase("tr").match(/[aeıioöuü]/g) || [];
  const last = vowels[vowels.length - 1] || "a";
  const front = "eiöü".includes(last);
  const hard = /[fstkçşhp]$/i.test(name);
  const d = hard ? "t" : "d";
  if (kind === "da") return `${name}'${d}${front ? "e" : "a"}`;
  return `${name}'${d}${front ? "en" : "an"}`;
}

export function districtCopy(x: District, i: number) {
  const loc = suffix(x.name, "da");
  const intro = intros[i % intros.length](x.name).replaceAll(`${x.name}'da`, loc);
  const sideText =
    x.side === "anadolu"
      ? `${x.name} Anadolu yakasında yer alıyor. Anadolu yakasındaki adliye, hastane ve noterliklere ${x.neighbors.slice(0, 2).join(" ve ")} gibi komşu ilçelerden de düzenli olarak eşlik ediyoruz.`
      : `${x.name} Avrupa yakasında yer alıyor. Avrupa yakasındaki adliye, hastane ve noterliklere ${x.neighbors.slice(0, 2).join(" ve ")} gibi komşu ilçelerden de düzenli olarak eşlik ediyoruz.`;
  return { intro, note: x.note, sideText, howTo: howTo[(i + 1) % howTo.length] };
}

export function districtFaqs(x: District): [string, string][] {
  const loc = suffix(x.name, "da");
  return [
    [
      `${loc} noter işlemi için işaret dili tercümanı gelir mi?`,
      `Evet. ${x.name} ilçesindeki noterliklere randevu saatine göre geliyoruz. Noterliğin adını ve işlem türünü paylaşmanız yeterli.`,
    ],
    [
      `${x.name} dışındaki bir kurumda da destek alabilir miyim?`,
      `Evet. ${x.neighbors.slice(0, 3).join(", ")} başta olmak üzere İstanbul'un tüm ilçelerinde yüz yüze, Türkiye genelinde online destek veriyoruz.`,
    ],
    [
      `${loc} aynı gün tercüman bulabilir miyim?`,
      "Takvim uygunsa aynı gün içinde planlama yapılabiliyor. En hızlı dönüş için telefonla aramanızı öneririz.",
    ],
  ];
}
