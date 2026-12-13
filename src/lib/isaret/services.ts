export type IconKey =
  | "noter"
  | "mahkeme"
  | "bilirkisi"
  | "ifade"
  | "tapu"
  | "hastane"
  | "online"
  | "resmi"
  | "etkinlik"
  | "egitim"
  | "yeminli";

export type Section = { h: string; p?: string[]; list?: string[] };

export type Service = {
  slug: string;
  icon: IconKey;
  nav: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  lead: string;
  card: string;
  sections: Section[];
  bring: string[];
  faqs: [string, string][];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "noter-isaret-dili-tercumani",
    icon: "noter",
    nav: "Noter işlemleri",
    title: "Noter İşlemlerinde İşaret Dili Tercümanı",
    metaTitle: "Noter İşaret Dili Tercümanı | Yeminli, İstanbul",
    metaDesc:
      "Vekaletname, satış vaadi, muvafakatname gibi noter işlemlerinde yeminli işaret dili tercümanı. İstanbul'daki tüm noterliklere randevulu destek.",
    lead:
      "İşitme engelli bir kişinin noterde işlem yapabilmesi için çoğu durumda yeminli bir işaret dili tercümanı ve iki tanık gerekir. Randevu öncesinden imzaya kadar süreci sizinle birlikte planlıyor, işlem günü noterlikte yanınızda oluyoruz.",
    card: "Vekaletname, satış vaadi, muvafakatname ve tüm düzenleme şeklindeki işlemler.",
    sections: [
      {
        h: "Noterde işaret dili tercümanı ne zaman zorunludur?",
        p: [
          "Noterlik Kanunu'nun 73. maddesine göre noter, işlem yapan kişinin işitme veya konuşma engelli olduğunu anladığında işlemi kişinin isteğine bağlı olarak iki tanık huzurunda yapar. Kişinin yazı ile anlaşma imkânı da yoksa iki tanığın yanında yeminli bir tercüman bulundurulması gerekir. Türk İşaret Dili'ni ana iletişim dili olarak kullanan pek çok kişi için bu, işlemin geçerli şekilde yapılabilmesinin ön koşuludur.",
          "Uygulamada noterlikler tercümanın yeminli olmasını, kimlik bilgilerinin işleme yazılmasını ve metnin işlem sahibine işaret diliyle eksiksiz aktarılmasını ister. Bu yüzden tercüman, metni yalnızca özetlemez; vekaletnamenin ya da sözleşmenin her maddesini anlaşılır biçimde aktarır ve işlem sahibinin sorularını notere iletir.",
        ],
      },
      {
        h: "Hangi noter işlemlerinde destek veriyoruz?",
        list: [
          "Genel ve özel vekaletname (tapu, banka, araç, dava, emeklilik vekaletnameleri)",
          "Gayrimenkul satış vaadi sözleşmesi ve kat karşılığı inşaat sözleşmesi",
          "Araç satışı ve devir işlemleri",
          "Muvafakatname (çocuğun yurt dışına çıkışı, pasaport, okul işlemleri)",
          "Vasiyetname ve miras paylaşımına ilişkin düzenlemeler",
          "Taahhütname, ihtarname ve azilname",
          "Şirket kuruluşu, imza sirküleri ve ortaklık işlemleri",
        ],
      },
      {
        h: "Randevudan imzaya: işlem nasıl ilerler?",
        p: [
          "Önce işlemin türünü, hangi noterlikte yapılacağını ve düşündüğünüz tarihi bize iletirsiniz. Noterliğin tanık ve tercüman koşullarını işlem öncesinde teyit eder, gerekirse taslak metni önceden birlikte gözden geçiririz. Böylece işlem günü noterlikte beklenmedik bir eksik çıkmaz.",
          "İşlem sırasında noter metni okur, tercüman da her cümleyi işaret diliyle aktarır. Anlaşılmayan bir nokta olduğunda soru notere iletilir ve cevap yine işaret diliyle size döner. İmza ancak metin tamamen anlaşıldıktan sonra atılır. Tercümanın adı ve kimlik bilgileri işlem kayıtlarına geçer.",
        ],
      },
      {
        h: "Tanıklar konusunda bilmeniz gerekenler",
        p: [
          "Düzenleme şeklindeki işlemlerde iki tanık istenir. Tanıkların okuma yazma bilmesi, kimlik göstermesi ve işlemle kişisel bir çıkar ilişkisi olmaması beklenir. Kimlerin tanık olabileceği konusunda noterliğin kendi uygulaması belirleyicidir; bu yüzden tanıklarınızı randevu öncesinde netleştirmenizi öneririz. Tanık bulmakta zorlanırsanız bunu da görüşmemizde konuşabiliriz.",
        ],
      },
      {
        h: "İstanbul'un her noterliğine geliyoruz",
        p: [
          "Avrupa ve Anadolu yakasındaki noterliklere randevulu olarak geliyoruz. Kendi seçtiğiniz noterlikte işlem yapabilirsiniz; tercümanı ayarlamak için noterliğin adını ve adresini paylaşmanız yeterlidir. İstanbul dışında yapılacak işlemlerde, noterliğin kabul ettiği durumlar için online görüşme seçeneğini de değerlendiriyoruz.",
        ],
      },
    ],
    bring: [
      "İşlem sahibinin kimlik kartı",
      "Tanıkların kimlik kartları",
      "Varsa tapu, ruhsat, şirket evrakı gibi işlemle ilgili belgeler",
      "Noterlik adı, randevu tarihi ve saati",
    ],
    faqs: [
      [
        "Noter kendi tercümanını sağlamıyor mu?",
        "Noterliklerin çoğu kadrolu işaret dili tercümanı bulundurmaz. İşlem sahibinin yeminli bir tercümanla gelmesi beklenir. Randevu alırken noterliğe tercümanla geleceğinizi söylemeniz yeterlidir.",
      ],
      [
        "Tercümanın yeminli olması neden önemli?",
        "Kanun, yazıyla anlaşma imkânı olmayan işitme veya konuşma engelli kişilerin işlemlerinde yeminli tercüman bulundurulmasını şart koşar. Yeminli olmayan bir yakının aracılık etmesi işlemin reddedilmesine neden olabilir.",
      ],
      [
        "Aynı gün içinde tercüman bulabilir miyim?",
        "Takvim uygunsa aynı gün içinde de planlama yapılabiliyor. Kesin bilgi için işlem saatini ve noterliği yazarak WhatsApp'tan ya da telefonla ulaşmanız en hızlısıdır.",
      ],
      [
        "Ücret neye göre belirleniyor?",
        "İşlemin türü, noterlikte geçecek süre, noterliğin konumu ve hazırlık ihtiyacına göre belirlenir. Ücret randevu kesinleşmeden önce açıkça paylaşılır.",
      ],
    ],
    related: ["tapu-isaret-dili-tercumani", "yeminli-isaret-dili-tercumani", "resmi-kurum-isaret-dili-tercumani"],
  },
  {
    slug: "mahkeme-isaret-dili-tercumani",
    icon: "mahkeme",
    nav: "Mahkeme ve duruşma",
    title: "Mahkeme ve Duruşmalarda İşaret Dili Tercümanı",
    metaTitle: "Mahkeme İşaret Dili Tercümanı | Duruşma Desteği",
    metaDesc:
      "Ceza, aile, iş ve hukuk davalarında duruşma, keşif ve avukat görüşmeleri için yeminli, bilirkişi kimlikli işaret dili tercümanı. İstanbul adliyeleri.",
    lead:
      "Bir davanın tarafı, tanığı ya da mağduru olarak duruşmada söylenen her şeyi anlamak ve kendinizi eksiksiz ifade etmek hakkınızdır. Yeminli ve bilirkişi kimliğine sahip tercümanımızla duruşma, keşif ve avukat görüşmelerinde işaret dili desteği veriyoruz.",
    card: "Ceza, aile, iş ve hukuk davalarında duruşma, keşif ve avukat görüşmeleri.",
    sections: [
      {
        h: "Yargılamada tercüman hakkı",
        p: [
          "Ceza Muhakemesi Kanunu'nun 202. maddesi, engelli olan sanığa veya mağdura duruşmadaki iddia ve savunmaya ilişkin esaslı noktaların anlayabilecekleri biçimde anlatılmasını öngörür. Aynı kural soruşturma evresinde dinlenen şüpheli, mağdur ve tanıklar için de geçerlidir. Türk İşaret Dili kullanan biri için bu hakkın karşılığı, nitelikli bir işaret dili tercümanıdır.",
          "Ceza yargılamasında mahkeme kendi listesinden tercüman atayabilir. Bununla birlikte avukatınızla yapacağınız ön görüşmeler, hukuk davaları, arabuluculuk toplantıları ve dosyaya hazırlık süreçleri gibi pek çok aşamada tercümanı sizin ayarlamanız gerekir. Bu aşamalarda da yanınızdayız.",
        ],
      },
      {
        h: "Hangi davalarda ve aşamalarda destek veriyoruz?",
        list: [
          "Ceza davalarında duruşma ve son söz aşamaları",
          "Boşanma, velayet, nafaka ve diğer aile mahkemesi davaları",
          "İşe iade, alacak ve iş kazası davaları",
          "Kira, tapu iptali, ortaklığın giderilmesi gibi hukuk davaları",
          "Keşif, bilirkişi incelemesi ve tanık dinlenmesi",
          "Arabuluculuk görüşmeleri ve uzlaştırma",
          "Avukat-müvekkil görüşmeleri ve dosya hazırlığı",
        ],
      },
      {
        h: "Duruşmada tercüman ne yapar?",
        p: [
          "Tercüman, hâkimin, savcının, avukatların ve tanıkların söylediklerini işaret diliyle aktarır; sizin işaret diliyle anlattıklarınızı da Türkçeye çevirir. Hukuki terimleri sadeleştirerek ama anlamını değiştirmeden aktarmak, tarafsız kalmak ve tutanağa geçecek beyanın sizin söylediğinizle birebir aynı olmasını sağlamak tercümanın temel sorumluluğudur.",
          "Bir yakınınızın tercümanlık yapması iyi niyetli olsa da tarafsızlık ilkesi nedeniyle uygun değildir; dosyanın tanığı veya menfaat ilişkisi olan kişilerin tercüman olarak görevlendirilmemesi gerekir. Bu nedenle bağımsız ve yeminli bir tercümanla çalışmak hem sizin hem de yargılamanın güvencesidir.",
        ],
      },
      {
        h: "Bilirkişi kimliği ne fark yaratır?",
        p: [
          "Tercümanımız bilirkişi kimliğine sahiptir. Bu, yargı süreçlerinin işleyişini, tutanak düzenini ve tarafsızlık yükümlülüğünü bilen biriyle çalıştığınız anlamına gelir. Görüntülü ifade kayıtlarının incelenmesi veya önceki bir tercümenin doğruluğunun değerlendirilmesi gibi konularda da destek verebiliyoruz.",
        ],
      },
      {
        h: "İstanbul adliyelerinde yanınızdayız",
        p: [
          "Avrupa yakasındaki ve Anadolu yakasındaki adliyelerde duruşma saatine göre planlama yapıyoruz. Duruşma tarihini, mahkemenin adını ve dosyanın türünü paylaşmanız yeterlidir. Ertelenen duruşmalarda yeni tarih için planlamayı birlikte güncelliyoruz.",
        ],
      },
    ],
    bring: [
      "Mahkemenin adı ve esas numarası",
      "Duruşma tarihi ve saati",
      "Dosyadaki rolünüz (taraf, tanık, mağdur)",
      "Varsa avukatınızın iletişim bilgisi",
    ],
    faqs: [
      [
        "Mahkeme tercümanı kendisi atamıyor mu?",
        "Ceza yargılamasında mahkeme tercüman atayabilir. Hukuk davalarında, avukat görüşmelerinde ve hazırlık aşamalarında ise tercümanı çoğunlukla kişinin kendisinin ayarlaması gerekir.",
      ],
      [
        "Yakınım tercümanlık yapabilir mi?",
        "Tarafsızlık ilkesi nedeniyle önerilmez. Dosyanın tanığı ya da davayla menfaat ilişkisi olan biri tercüman olarak görevlendirilmemelidir.",
      ],
      [
        "Duruşma ertelenirse ne olur?",
        "Yeni duruşma tarihi için planlamayı güncelliyoruz. Erteleme durumunu öğrendiğiniz anda bize bildirmeniz yeterlidir.",
      ],
      [
        "Avukatımla görüşmeye de gelir misiniz?",
        "Evet. Duruşma öncesi avukat görüşmeleri, savunmanın doğru hazırlanması için en az duruşma kadar önemlidir. Yüz yüze veya online olarak planlanabilir.",
      ],
    ],
    related: ["bilirkisi-isaret-dili-tercumani", "emniyet-savcilik-ifade-isaret-dili-tercumani", "yeminli-isaret-dili-tercumani"],
  },
  {
    slug: "bilirkisi-isaret-dili-tercumani",
    icon: "bilirkisi",
    nav: "Bilirkişi tercüman",
    title: "Bilirkişi İşaret Dili Tercümanı",
    metaTitle: "Bilirkişi İşaret Dili Tercümanı | Mahkeme ve Hukuk",
    metaDesc:
      "Bilirkişi kimliğine sahip, yeminli işaret dili tercümanı. Mahkeme, savcılık, avukatlık büroları ve kurumlar için tarafsız ve kayıt altına alınabilir tercümanlık.",
    lead:
      "Yargı süreçlerinde tercümanın dili bilmesi yetmez; usulü, tutanak düzenini ve tarafsızlık yükümlülüğünü de bilmesi gerekir. Bilirkişi kimliğine sahip tercümanımızla mahkemelere, avukatlık bürolarına ve kurumlara güvenilir işaret dili desteği sunuyoruz.",
    card: "Bilirkişi kimliğiyle mahkeme, savcılık ve hukuk büroları için tarafsız tercümanlık.",
    sections: [
      {
        h: "Bilirkişi kimlikli tercümanla çalışmanın avantajı",
        p: [
          "Bilirkişi kimliği, yargı makamlarının işleyişine ve bilirkişilik etiğine aşina olmayı gerektirir. Bu deneyim, işaret dili tercümanlığında özellikle tarafsızlık, beyanın birebir aktarılması ve gizlilik konularında güvence sağlar. Avukatlar ve kurumlar açısından da tercümanın beyanları nasıl aktardığına dair şeffaf bir çalışma düzeni anlamına gelir.",
        ],
      },
      {
        h: "Kimler için uygundur?",
        list: [
          "İşitme engelli müvekkili olan avukatlar ve hukuk büroları",
          "Duruşma, keşif ve tanık dinlenmesi için tercüman arayan taraflar",
          "Arabuluculuk ve uzlaştırma süreçleri",
          "İç soruşturma veya disiplin süreci yürüten kurumlar",
          "Sigorta, kaza ve tazminat dosyalarında beyan alınması",
        ],
      },
      {
        h: "Görüntü kayıtlarının ve önceki tercümelerin değerlendirilmesi",
        p: [
          "Daha önce işaret diliyle alınmış bir ifadenin veya video kaydının doğru aktarılıp aktarılmadığı bir dosyada önem taşıyabilir. Bu tür kayıtların incelenmesi ve yazılı Türkçe karşılığının hazırlanması konusunda talepleri değerlendiriyoruz. Kapsam, kaydın süresine ve niteliğine göre önceden netleştirilir.",
        ],
      },
      {
        h: "Gizlilik ve tarafsızlık",
        p: [
          "Görüşmelerde öğrenilen bilgiler üçüncü kişilerle paylaşılmaz. Tercüman taraflardan hiçbirinin yanında yer almaz; görevi, söyleneni eksiksiz ve değiştirmeden aktarmaktır. Bir konuda çıkar çatışması ihtimali varsa bunu baştan bildiririz.",
        ],
      },
    ],
    bring: [
      "Dosyanın türü ve aşaması",
      "Görüşme veya duruşma tarihi",
      "Varsa incelenecek kaydın süresi ve formatı",
      "Avukat ya da kurum iletişim bilgisi",
    ],
    faqs: [
      [
        "Bilirkişi kimliği tercümanı resmi bilirkişi yapar mı?",
        "Bilirkişi olarak görevlendirme yargı makamının kararına bağlıdır. Bilirkişi kimliği, tercümanın bu sürece ve yükümlülüklerine aşina olduğunu gösterir.",
      ],
      [
        "Avukatlık bürolarıyla düzenli çalışıyor musunuz?",
        "Evet, düzenli ihtiyacı olan bürolar ve kurumlar için tekrarlayan randevuları birlikte planlayabiliyoruz.",
      ],
      [
        "Video kaydı incelemesi ne kadar sürer?",
        "Kaydın uzunluğuna ve içeriğine göre değişir. Kaydın süresini paylaştığınızda süre ve kapsam bilgisini önceden veririz.",
      ],
    ],
    related: ["mahkeme-isaret-dili-tercumani", "emniyet-savcilik-ifade-isaret-dili-tercumani", "yeminli-isaret-dili-tercumani"],
  },
  {
    slug: "emniyet-savcilik-ifade-isaret-dili-tercumani",
    icon: "ifade",
    nav: "Karakol ve savcılık",
    title: "Karakol ve Savcılıkta İfade İçin İşaret Dili Tercümanı",
    metaTitle: "İfade İçin İşaret Dili Tercümanı | Karakol, Savcılık",
    metaDesc:
      "Karakolda, emniyette ve savcılıkta ifade verirken ya da şikâyette bulunurken yeminli işaret dili tercümanı. Şüpheli, mağdur ve tanıklar için destek.",
    lead:
      "Bir şikâyette bulunurken, tanık olarak dinlenirken ya da ifade verirken söylediklerinizin tutanağa doğru geçmesi çok önemlidir. Emniyet birimlerinde ve savcılıkta işaret dili tercümanı desteğiyle meramınızı eksiksiz anlatmanıza yardımcı oluyoruz.",
    card: "Şikâyet, tanıklık ve ifade süreçlerinde emniyet ve savcılıkta destek.",
    sections: [
      {
        h: "Soruşturma evresinde de tercüman hakkınız var",
        p: [
          "Ceza Muhakemesi Kanunu'nun 202. maddesine göre engelli kişilere iddia ve savunmaya ilişkin esaslı noktaların anlayabilecekleri biçimde anlatılması kuralı, soruşturma evresinde dinlenen şüpheli, mağdur ve tanıklar için de uygulanır. Yani karakolda veya savcılıkta alınan ifade sırasında da işaret dili tercümanı talep etme hakkınız vardır.",
          "İfade tutanağı imzalanmadan önce size işaret diliyle okunmalıdır. Tutanakta yanlış ya da eksik bir ifade varsa düzeltilmesini istemek hakkınızdır. Tercüman bu aşamada da yanınızda olur.",
        ],
      },
      {
        h: "Hangi durumlarda destek veriyoruz?",
        list: [
          "Karakolda veya emniyette şikâyette bulunma",
          "Mağdur ya da tanık olarak ifade verme",
          "Savcılıkta ifade ve beyan",
          "Trafik kazası ve tutanak işlemleri",
          "Kayıp, hırsızlık, dolandırıcılık başvuruları",
        ],
      },
      {
        h: "Acil durumlarda ne yapmalısınız?",
        p: [
          "Hayati tehlike içeren acil durumlarda önce 112 Acil Çağrı Merkezi'ne ulaşın; 112'ye SMS ve görüntülü iletişim seçenekleri için ilinizin güncel uygulamasını takip edin. Acil olmayan ama zamanı sınırlı ifade işlemleri için bize telefonla ya da WhatsApp'tan yazarak tercüman planlaması yapabilirsiniz.",
        ],
      },
    ],
    bring: [
      "Kimlik kartı",
      "Olayla ilgili varsa belge, fotoğraf veya mesaj kayıtları",
      "Gidilecek karakol ya da savcılık bilgisi",
      "Varsa avukatınızın bilgisi",
    ],
    faqs: [
      [
        "Karakola tercümanla gidebilir miyim?",
        "Evet. Şikâyet veya ifade işlemi öncesinde tercüman ayarlayıp birlikte gidebilirsiniz. Bazı durumlarda kolluk da tercüman talep eder.",
      ],
      [
        "İfademi okumadan imzalamak zorunda mıyım?",
        "Hayır. Tutanağın size anlayabileceğiniz biçimde aktarılması gerekir; eksik veya yanlış yerlerin düzeltilmesini isteyebilirsiniz.",
      ],
      [
        "Gece veya hafta sonu tercüman bulabilir miyim?",
        "Uygunluk durumuna göre planlama yapılabiliyor. En hızlı dönüş için telefonla aramanızı öneririz.",
      ],
    ],
    related: ["mahkeme-isaret-dili-tercumani", "bilirkisi-isaret-dili-tercumani", "online-isaret-dili-tercumani"],
  },
  {
    slug: "tapu-isaret-dili-tercumani",
    icon: "tapu",
    nav: "Tapu işlemleri",
    title: "Tapu İşlemlerinde İşaret Dili Tercümanı",
    metaTitle: "Tapu İşaret Dili Tercümanı | Alım Satım, Devir",
    metaDesc:
      "Tapu müdürlüğünde alım satım, hibe ve ipotek işlemlerinde işaret dilinden anlayan tercüman ve tanık gerekliliği. İstanbul tapu müdürlüklerine randevulu destek.",
    lead:
      "Ev, arsa ya da işyeri alım satımında tapu müdürlüğündeki işlem, ömür boyu sonuç doğuran bir imzadır. İşitme engelli işlem sahipleri için tapu müdürlüğünde işaret dili tercümanı ve tanık desteğini önceden planlıyoruz.",
    card: "Alım satım, hibe, ipotek ve intikal işlemlerinde tapu müdürlüğünde destek.",
    sections: [
      {
        h: "Tapuda tercüman ve tanık ne zaman gerekir?",
        p: [
          "Tapu ve Kadastro Genel Müdürlüğü'nün düzenlemelerine göre istem sahibinin işitme, konuşma veya görme engelli olması halinde işlemler isteğe bağlı olarak iki tanık huzurunda yapılır. Kişinin işitme veya konuşma engelli olması ve yazıyla anlaşma imkânının da bulunmaması halinde işaret dilinden anlayan bir tercüman bulundurulması gerekir. Tanık ve tercümanın kimlik ve adres bilgileri resmi senede yazılır.",
        ],
      },
      {
        h: "Destek verdiğimiz tapu işlemleri",
        list: [
          "Satış ve satın alma",
          "Bağış (hibe) ve intikal",
          "İpotek tesisi ve kaldırılması",
          "Kat irtifakı ve kat mülkiyeti işlemleri",
          "Cins değişikliği ve şerh işlemleri",
        ],
      },
      {
        h: "İşlem öncesi hazırlık",
        p: [
          "Tapu randevusu Web Tapu üzerinden ya da tapu müdürlüğünden alınır. Randevu tarihini ve saatini öğrendiğinizde bize iletirseniz tercümanı ve tanık gerekliliğini buna göre planlarız. Satış bedeli, masraflar ve harçlar konusunda size işaret diliyle açıklama yapılmasını sağlarız; ancak harç ve vergi hesaplarının teyidi için ilgili tapu müdürlüğüne danışmanız gerekir.",
          "Tapuda işlem çoğu zaman noterde verilmiş bir vekaletnameyle de yapılabilir. Bu yol sizin için daha uygunsa noter işlemi için de destek veriyoruz.",
        ],
      },
    ],
    bring: [
      "Kimlik kartı ve vesikalık fotoğraf (müdürlüğün istediği sayıda)",
      "Tanıkların kimlik kartları",
      "Tapu randevu bilgisi ve tapu müdürlüğünün adı",
      "Belediyeden alınan rayiç değer belgesi gibi müdürlüğün istediği belgeler",
    ],
    faqs: [
      [
        "Tapu müdürlüğü tercüman sağlıyor mu?",
        "Genellikle hayır. İşlem sahibinin işaret dilinden anlayan bir tercümanla gelmesi beklenir.",
      ],
      [
        "Tapu işlemini vekaletle yaptırabilir miyim?",
        "Evet, noterde düzenlenecek bir vekaletnameyle işlem yapılabilir. Vekaletname işlemi için de tercüman desteği veriyoruz.",
      ],
      [
        "Tanıkları kim bulur?",
        "Tanıkları genellikle işlem sahibi getirir. Tanıkların kimlik bilgileri ve uygunluğu tapu müdürlüğünce kontrol edilir.",
      ],
    ],
    related: ["noter-isaret-dili-tercumani", "resmi-kurum-isaret-dili-tercumani", "yeminli-isaret-dili-tercumani"],
  },
  {
    slug: "hastane-isaret-dili-tercumani",
    icon: "hastane",
    nav: "Hastane ve sağlık",
    title: "Hastane ve Sağlık Görüşmelerinde İşaret Dili Tercümanı",
    metaTitle: "Hastane İşaret Dili Tercümanı | Muayene ve Tedavi",
    metaDesc:
      "Muayene, ameliyat öncesi bilgilendirme, psikolojik danışmanlık ve doğum süreçlerinde işaret dili tercümanı. İstanbul'da yüz yüze, online görüntülü destek.",
    lead:
      "Sağlık görüşmelerinde küçük bir yanlış anlama bile tedaviyi etkileyebilir. Muayene, tetkik sonuçlarının anlatılması ve ameliyat öncesi bilgilendirme gibi görüşmelerde doktorunuzla doğrudan ve eksiksiz iletişim kurmanız için işaret dili tercümanı desteği veriyoruz.",
    card: "Muayene, ameliyat öncesi onam, psikolojik danışmanlık ve doğum süreçleri.",
    sections: [
      {
        h: "Hangi sağlık görüşmelerinde destek veriyoruz?",
        list: [
          "Poliklinik muayenesi ve kontroller",
          "Tetkik ve test sonuçlarının anlatılması",
          "Ameliyat ve girişim öncesi bilgilendirme ve onam formları",
          "Doğum öncesi takip ve doğum süreci",
          "Psikolojik danışmanlık ve terapi seansları",
          "Fizik tedavi ve rehabilitasyon görüşmeleri",
          "Diş hekimi ve göz muayeneleri",
        ],
      },
      {
        h: "Aydınlatılmış onam: imzaladığınızı anlamalısınız",
        p: [
          "Ameliyat ve tıbbi girişimlerden önce imzalanan onam formları, işlemin riskleri ve alternatifleri hakkında bilgilendirildiğinizi gösterir. Bu bilginin size anlayacağınız dilde verilmesi, tedavi kararını kendi iradenizle verebilmeniz için şarttır. Tercüman, doktorun anlattıklarını tıbbi terimleri sadeleştirerek ama anlamı değiştirmeden aktarır; sizin sorularınızı da doktora iletir.",
        ],
      },
      {
        h: "Mahremiyet ve kişisel veriler",
        p: [
          "Sağlık bilgileri en hassas kişisel verilerdendir. Görüşmede duyulan hiçbir bilgi üçüncü kişilerle paylaşılmaz, kayıt altına alınmaz. Kadın hastalıkları ve doğum gibi konularda tercümanın cinsiyetine ilişkin tercihinizi bize iletebilirsiniz; uygunluk durumuna göre planlarız.",
        ],
      },
      {
        h: "Online görüşme seçeneği",
        p: [
          "Kısa kontroller ve sonuç görüşmeleri için hastanenin uygun gördüğü durumlarda görüntülü bağlantıyla da tercümanlık yapabiliyoruz. Ameliyat öncesi bilgilendirme gibi kritik görüşmelerde ise yüz yüze tercümanlığı öneriyoruz.",
        ],
      },
    ],
    bring: [
      "Randevu tarihi, saati ve hastanenin adı",
      "Bölüm ve doktor bilgisi",
      "Varsa önceki raporlar ve ilaç listesi",
      "Tercüman cinsiyeti tercihiniz (varsa)",
    ],
    faqs: [
      [
        "Hastaneler tercüman sağlıyor mu?",
        "Bazı kamu hastanelerinde destek imkânı olabilir, ancak her zaman ve her saatte bulunmaz. Planlı randevular için önceden tercüman ayarlamak en güvenli yoldur.",
      ],
      [
        "Acil serviste destek veriyor musunuz?",
        "Acil durumlarda önce 112'ye ulaşın. Acil servisteki görüşmeler için uygunluğa göre online bağlantıyla hızlı destek sağlamaya çalışıyoruz.",
      ],
      [
        "Terapi seanslarına düzenli gelebilir misiniz?",
        "Evet, düzenli seanslar için aynı tercümanla devam etmeyi planlayabiliyoruz; bu, güven ve süreklilik açısından önemlidir.",
      ],
    ],
    related: ["online-isaret-dili-tercumani", "resmi-kurum-isaret-dili-tercumani", "egitim-ve-is-gorusmesi-isaret-dili-tercumani"],
  },
  {
    slug: "online-isaret-dili-tercumani",
    icon: "online",
    nav: "Online tercüman",
    title: "Online İşaret Dili Tercümanı: Türkiye'nin Her Yerinden",
    metaTitle: "Online İşaret Dili Tercümanı | Türkiye Geneli",
    metaDesc:
      "Görüntülü görüşmeyle online işaret dili tercümanı. Zoom, Teams, Meet ve WhatsApp üzerinden Türkiye'nin her ilinden toplantı, görüşme ve randevu desteği.",
    lead:
      "Tercümanın yanınıza gelmesi gerekmeyen görüşmelerde, görüntülü bağlantıyla Türkiye'nin her yerinden işaret dili tercümanına ulaşabilirsiniz. İstanbul dışında yaşıyorsanız ya da hızlı bir görüşmeye ihtiyacınız varsa online tercümanlık en pratik çözümdür.",
    card: "Zoom, Teams, Meet veya WhatsApp görüntülü bağlantıyla Türkiye geneli.",
    sections: [
      {
        h: "Online tercümanlık nasıl çalışır?",
        p: [
          "Görüşmenin yapılacağı platformu ve tarihi bize iletirsiniz. Tercüman, belirlenen saatte görüşmeye katılır; sizi görüntüden izleyerek işaret dilini Türkçeye, karşı tarafın konuşmasını da işaret diline çevirir. Görüşme iki tarafın aynı bağlantıda olduğu bir toplantı olabileceği gibi, siz ve tercüman bir ekranda, karşı taraf ise telefonda da olabilir.",
        ],
      },
      {
        h: "Hangi görüşmeler için uygun?",
        list: [
          "İş görüşmeleri ve şirket içi toplantılar",
          "Banka, sigorta, operatör ve kargo gibi müşteri hizmetleri görüşmeleri",
          "Doktor kontrolleri ve sonuç görüşmeleri",
          "Avukat ve danışman görüşmeleri",
          "Online eğitim, webinar ve seminerler",
          "Kurumların uygun gördüğü resmi başvuru görüşmeleri",
        ],
      },
      {
        h: "İyi bir görüntülü bağlantı için",
        list: [
          "Kameranızı göğüs hizasından başınızın üstüne kadar ellerinizi gösterecek şekilde yerleştirin",
          "Arkanızdan gelen güçlü ışıktan kaçının; ışık yüzünüze gelsin",
          "Düz ve sade bir arka plan tercih edin",
          "Mümkünse Wi-Fi bağlantısı kullanın",
          "Görüşmeden birkaç dakika önce bağlantıyı test edin",
        ],
      },
      {
        h: "Online ne zaman uygun değildir?",
        p: [
          "Noterde düzenleme şeklindeki işlemler ve tapu müdürlüğündeki resmi senetler gibi tercümanın fiziken hazır bulunmasının ve kimliğinin işleme yazılmasının gerektiği durumlarda online tercümanlık genellikle kabul edilmez. Bu tür işlemler için İstanbul'da yüz yüze destek veriyoruz; farklı bir ilde yapılacak işlemler için ise ilgili kurumla önceden görüşmenizi öneririz.",
        ],
      },
    ],
    bring: [
      "Görüşme tarihi ve saati",
      "Kullanılacak platform ve bağlantı",
      "Görüşmenin konusu ve tahmini süresi",
      "Varsa önceden okunması gereken belge veya sunum",
    ],
    faqs: [
      [
        "Hangi illerden hizmet alabilirim?",
        "Online tercümanlık için konum fark etmez; Türkiye'nin her ilinden ve yurt dışından görüşme planlanabilir.",
      ],
      [
        "Kısa bir telefon görüşmesi için de tercüman alabilir miyim?",
        "Evet. Banka, operatör ya da randevu araması gibi kısa görüşmeler için de online destek veriyoruz.",
      ],
      [
        "Görüşme kaydedilir mi?",
        "Hayır. Görüşmeler tarafımızdan kaydedilmez. Kurum kayıt alacaksa bunu önceden size bildirmesi gerekir.",
      ],
      [
        "Ödeme nasıl yapılır?",
        "Kapsam ve ücret görüşmeden önce netleştirilir. Ödeme yöntemi bilgisi planlama sırasında paylaşılır.",
      ],
    ],
    related: ["hastane-isaret-dili-tercumani", "egitim-ve-is-gorusmesi-isaret-dili-tercumani", "etkinlik-isaret-dili-tercumani"],
  },
  {
    slug: "resmi-kurum-isaret-dili-tercumani",
    icon: "resmi",
    nav: "Resmi kurum ve banka",
    title: "Resmi Kurum, Banka ve Belediye İşlemlerinde İşaret Dili Tercümanı",
    metaTitle: "Resmi İşlemler İçin İşaret Dili Tercümanı | Banka, SGK",
    metaDesc:
      "Nüfus müdürlüğü, SGK, vergi dairesi, belediye ve banka işlemlerinde işaret dili tercümanı. Başvuru, sözleşme ve bilgilendirme görüşmelerinde destek.",
    lead:
      "Bir kredi sözleşmesini imzalarken, emeklilik başvurusu yaparken ya da belediyede bir işlem takip ederken karşınızdakini anlamak ve kendinizi anlatmak hakkınızdır. Resmi kurumlarda ve bankalarda işaret dili tercümanı desteği veriyoruz.",
    card: "Nüfus, SGK, vergi dairesi, belediye ve banka işlemleri.",
    sections: [
      {
        h: "Destek verdiğimiz kurumlar ve işlemler",
        list: [
          "Nüfus müdürlüğü: kimlik, evlilik, doğum ve adres işlemleri",
          "SGK: emeklilik, engelli raporu sonrası haklar, hizmet dökümü",
          "Vergi dairesi ve belediye işlemleri",
          "Bankalar: hesap açma, kredi ve kart sözleşmeleri",
          "Sigorta şirketleri: poliçe ve hasar görüşmeleri",
          "Evlendirme dairesi: nikâh işlemleri",
          "Göç idaresi ve konsolosluk görüşmeleri",
        ],
      },
      {
        h: "Sözleşme imzalamadan önce",
        p: [
          "Banka ve sigorta sözleşmeleri uzun ve teknik metinlerdir. Faiz oranı, masraflar, cayma hakkı ve erken kapama koşulları gibi önemli maddelerin size işaret diliyle aktarılmasını sağlıyoruz. Anlamadığınız bir maddeyi imzalamadan önce sormak hakkınızdır; tercüman sorunuzu kurum yetkilisine iletir.",
        ],
      },
      {
        h: "Nikâhta işaret dili tercümanı",
        p: [
          "Nikâh töreninde evlendirme memurunun sorularının ve konuşmasının çiftlere ve davetlilere işaret diliyle aktarılması, bu özel günün herkes için anlamlı olmasını sağlar. Nikâh dairesinin ya da belediyenin koşullarını önceden teyit ederek tören planlamasını birlikte yapıyoruz.",
        ],
      },
    ],
    bring: [
      "Kimlik kartı",
      "Gidilecek kurum ve işlem türü",
      "Varsa randevu belgesi",
      "İşlemle ilgili evraklar",
    ],
    faqs: [
      [
        "Bankaya tercümanla gitmem gerekiyor mu?",
        "Zorunlu olmayabilir, ancak sözleşme içeriğini tam anlamak için önerilir. Bazı bankaların görüntülü işaret dili hizmetleri de vardır; kapsamını bankanıza sorabilirsiniz.",
      ],
      [
        "Nikâh için ne kadar önce haber vermeliyim?",
        "Nikâh tarihi kesinleşir kesinleşmez bildirmeniz, planlama için en rahat yoldur.",
      ],
      [
        "Birden fazla kuruma aynı gün gidebilir miyiz?",
        "Evet, aynı gün içinde birkaç işlemi tek randevuda planlayabiliyoruz.",
      ],
    ],
    related: ["noter-isaret-dili-tercumani", "tapu-isaret-dili-tercumani", "online-isaret-dili-tercumani"],
  },
  {
    slug: "etkinlik-isaret-dili-tercumani",
    icon: "etkinlik",
    nav: "Toplantı ve etkinlik",
    title: "Toplantı, Konferans ve Etkinliklerde İşaret Dili Tercümanı",
    metaTitle: "Etkinlik ve Konferans İşaret Dili Tercümanı",
    metaDesc:
      "Konferans, panel, tören, basın toplantısı ve video yayınları için işaret dili tercümanı. Kurumlar ve belediyeler için erişilebilir etkinlik planlaması.",
    lead:
      "Erişilebilir bir etkinlik, işitme engelli katılımcıların da konuşmaları eş zamanlı takip edebildiği etkinliktir. Konferans, panel, tören ve yayınlar için işaret dili tercümanlığını sahne düzeninden kamera açısına kadar planlıyoruz.",
    card: "Konferans, panel, tören, basın toplantısı ve video yayınları.",
    sections: [
      {
        h: "Hangi etkinliklerde destek veriyoruz?",
        list: [
          "Konferans, panel ve seminerler",
          "Açılış, mezuniyet ve anma törenleri",
          "Basın toplantıları ve kamuoyu duyuruları",
          "Belediye meclis toplantıları ve halk buluşmaları",
          "Video, sosyal medya ve kurumsal tanıtım filmleri",
          "Şirket içi eğitimler ve genel kurul toplantıları",
        ],
      },
      {
        h: "Planlamada dikkat edilenler",
        p: [
          "Tercümanın sahnede konuşmacıya yakın ve iyi aydınlatılmış bir noktada durması, işitme engelli katılımcıların tercümanı rahatça görebileceği bir oturma düzeni ve yayın varsa tercümanın kadrajda yer alması gerekir. Konuşma metinleri, sunumlar ve özel isimler önceden paylaşılırsa tercüme kalitesi belirgin şekilde artar.",
          "Bir saati aşan etkinliklerde tercüme kalitesini korumak için iki tercümanla dönüşümlü çalışılması önerilir. Etkinlik süresine göre ekibi birlikte belirleriz.",
        ],
      },
      {
        h: "Video ve yayın tercümanlığı",
        p: [
          "Kurumsal videolar, duyurular ve sosyal medya içerikleri için işaret dili tercümanı çekimi yapılabilir. Tercümanın görüntüsünün ekranın uygun bir köşesinde, yeterli büyüklükte ve sade bir arka planla yer alması erişilebilirliği artırır.",
        ],
      },
    ],
    bring: [
      "Etkinlik tarihi, saati ve süresi",
      "Mekân ve sahne düzeni bilgisi",
      "Konuşmacı listesi, metinler ve sunumlar",
      "Yayın veya kayıt yapılacaksa teknik bilgi",
    ],
    faqs: [
      [
        "Kaç tercüman gerekir?",
        "Bir saate kadar olan etkinliklerde genellikle bir tercüman yeterlidir. Daha uzun etkinliklerde dönüşümlü çalışan iki tercüman önerilir.",
      ],
      [
        "Canlı yayında tercümanlık yapıyor musunuz?",
        "Evet. Yayın ekibiyle kadraj ve görüntü düzenini önceden planlamamız yeterlidir.",
      ],
      [
        "Etkinlik İstanbul dışında olursa?",
        "Etkinlik yeri ve tarihine göre yol ve konaklama planlamasıyla değerlendiriyoruz; online katılım da bir seçenek olabilir.",
      ],
    ],
    related: ["egitim-ve-is-gorusmesi-isaret-dili-tercumani", "online-isaret-dili-tercumani", "resmi-kurum-isaret-dili-tercumani"],
  },
  {
    slug: "egitim-ve-is-gorusmesi-isaret-dili-tercumani",
    icon: "egitim",
    nav: "Eğitim ve iş hayatı",
    title: "Eğitim ve İş Hayatında İşaret Dili Tercümanı",
    metaTitle: "İş Görüşmesi ve Okul İçin İşaret Dili Tercümanı",
    metaDesc:
      "İş görüşmesi, işe giriş eğitimi, veli toplantısı ve kurs için işaret dili tercümanı. İşverenler, okullar ve aileler için yüz yüze ve online destek.",
    lead:
      "İşe alım mülakatından veli toplantısına kadar, eğitim ve iş hayatında eşit katılım doğru iletişimle başlar. İşverenler, okullar, aileler ve işitme engelli çalışanlar için işaret dili tercümanlığı sunuyoruz.",
    card: "İş görüşmesi, işe giriş eğitimi, veli toplantısı ve kurslar.",
    sections: [
      {
        h: "İş hayatında destek",
        list: [
          "İşe alım mülakatları",
          "İşe giriş, iş sağlığı ve güvenliği eğitimleri",
          "Performans değerlendirme ve ekip toplantıları",
          "Disiplin ve insan kaynakları görüşmeleri",
          "İşten ayrılış ve hak görüşmeleri",
        ],
      },
      {
        h: "Eğitimde destek",
        list: [
          "Veli toplantıları ve öğretmen görüşmeleri",
          "Rehberlik ve yönlendirme görüşmeleri",
          "Kurs, sertifika programı ve seminerler",
          "Üniversite kayıt ve danışmanlık görüşmeleri",
          "Sınav öncesi bilgilendirme toplantıları",
        ],
      },
      {
        h: "İşverenler için",
        p: [
          "İşitme engelli çalışanlarınızla yapılan iş sağlığı ve güvenliği eğitimlerinin anlaşılır olması, yalnızca bir erişilebilirlik konusu değil iş güvenliği konusudur. Düzenli toplantılarınız için tekrarlayan randevular ve gerektiğinde online bağlantıyla hızlı destek planlayabiliyoruz.",
        ],
      },
      {
        h: "İşitme engelli ebeveynler için",
        p: [
          "Çocuğunuzun okulundaki veli toplantılarında, öğretmenle birebir görüşmelerde ve okul etkinliklerinde neler konuşulduğunu doğrudan takip etmeniz için yanınızdayız. Çocuğunuzu tercüman olarak kullanmak zorunda kalmamanız hem sizin hem de onun için daha sağlıklıdır.",
        ],
      },
    ],
    bring: [
      "Görüşme ya da eğitimin tarihi, saati ve süresi",
      "Kurum adı ve adresi",
      "Konu ve varsa sunum, eğitim materyali",
      "Yüz yüze veya online tercihi",
    ],
    faqs: [
      [
        "İş görüşmesine tercümanla gitmem uygun mu?",
        "Evet. İşverene önceden bilgi vermeniz görüşmenin daha rahat geçmesini sağlar.",
      ],
      [
        "Şirketimiz için düzenli tercüman ayarlayabilir misiniz?",
        "Evet, haftalık veya aylık tekrarlayan toplantılar için planlı çalışabiliyoruz.",
      ],
      [
        "Veli toplantısı online olabilir mi?",
        "Okul uygunsa evet. Okulun toplantı bağlantısına tercüman da katılabilir.",
      ],
    ],
    related: ["online-isaret-dili-tercumani", "etkinlik-isaret-dili-tercumani", "hastane-isaret-dili-tercumani"],
  },
  {
    slug: "yeminli-isaret-dili-tercumani",
    icon: "yeminli",
    nav: "Yeminli tercüman",
    title: "Yeminli İşaret Dili Tercümanı",
    metaTitle: "Yeminli İşaret Dili Tercümanı | Noter, Tapu, Mahkeme",
    metaDesc:
      "Yeminli Türk İşaret Dili tercümanı ne yapar, hangi işlemlerde zorunludur? Noter, tapu ve yargı süreçleri için yeminli tercüman desteği.",
    lead:
      "Resmi işlemlerde tercümanın yalnızca işaret dilini bilmesi yetmez; yeminli olması ve kimliğinin işleme yazılması gerekir. Yeminli tercümanımızla noter, tapu ve yargı süreçlerinde güvenilir destek sunuyoruz.",
    card: "Noter, tapu ve yargıda kimliği işleme yazılan yeminli tercüman.",
    sections: [
      {
        h: "Yeminli tercüman ne demektir?",
        p: [
          "Yeminli tercüman, çeviriyi doğru ve tarafsız yapacağına dair noter huzurunda yemin etmiş tercümandır. Resmi işlemlerde tercümanın kimlik bilgileri ve yemin durumu işlem kayıtlarına geçer. Böylece işlemin sonradan tercüme nedeniyle tartışmalı hale gelmesinin önüne geçilir.",
        ],
      },
      {
        h: "Hangi işlemlerde yeminli tercüman istenir?",
        list: [
          "Yazıyla anlaşma imkânı olmayan işitme veya konuşma engelli kişilerin noter işlemleri (Noterlik Kanunu md. 73)",
          "Tapu müdürlüğünde benzer durumdaki resmi senet işlemleri",
          "Yargı ve soruşturma süreçlerinde beyanların aktarılması",
          "Kurumların resmi tutanak düzenlediği görüşmeler",
        ],
      },
      {
        h: "Yeminli ve bilirkişi kimlikli",
        p: [
          "Tercümanımız hem yeminli hem de bilirkişi kimliğine sahiptir. Bu, özellikle hukuki süreçlerde tutanak düzenine, tarafsızlık ilkesine ve beyanın birebir aktarılmasına hâkim biriyle çalıştığınız anlamına gelir.",
        ],
      },
    ],
    bring: [
      "İşlemin türü ve yapılacağı kurum",
      "Tarih ve saat",
      "Kimlik kartı",
    ],
    faqs: [
      [
        "Her işaret dili tercümanı yeminli midir?",
        "Hayır. Yeminli olmak ayrı bir süreçtir. Resmi işlemlerde tercümanın yeminli olup olmadığını önceden sormanızı öneririz.",
      ],
      [
        "Yakınım yeminli değilse noterde tercümanlık yapabilir mi?",
        "Yazıyla anlaşma imkânı olmayan durumlarda yeminli tercüman şartı aranır. Yeminli olmayan bir yakının tercümanlığı genellikle kabul edilmez.",
      ],
    ],
    related: ["noter-isaret-dili-tercumani", "tapu-isaret-dili-tercumani", "mahkeme-isaret-dili-tercumani"],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<string, Service>;

export const homeFaqs: [string, string][] = [
  [
    "İşaret dili tercümanına nasıl ulaşırım?",
    "Telefonla arayabilir ya da WhatsApp'tan yazabilirsiniz. İşlemin türünü, yerini, tarihini ve saatini paylaşmanız planlama için yeterlidir.",
  ],
  [
    "Tercümanınız yeminli mi?",
    "Evet. Tercümanımız yeminli ve bilirkişi kimliğine sahiptir; noter, tapu ve yargı süreçlerinde resmi işlemlere katılabilir.",
  ],
  [
    "İstanbul dışında hizmet veriyor musunuz?",
    "Online görüntülü tercümanlıkla Türkiye'nin her ilinden destek veriyoruz. Yüz yüze tercümanlık İstanbul'un tüm ilçelerinde planlanıyor.",
  ],
  [
    "Ücret nasıl belirlenir?",
    "İşlemin türüne, süresine, yerine ve hazırlık ihtiyacına göre belirlenir. Randevu kesinleşmeden önce ücret açıkça paylaşılır.",
  ],
  [
    "Aynı gün tercüman bulabilir miyim?",
    "Takvim uygunsa aynı gün içinde planlama yapılabiliyor. Acil talepler için telefonla aramanız en hızlı yoldur.",
  ],
];
