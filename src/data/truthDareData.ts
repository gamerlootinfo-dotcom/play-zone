export type TDType = 'truth' | 'dare';

export interface TDCategory {
  id: string;
  name: string;
  icon: string;
}

export interface TDItem {
  catId: string;
  type: TDType;
  text: string;
}

export const TD_CATEGORIES: TDCategory[] = [
  { id: 'all', name: 'Qarışıq (Hamısı)', icon: '🎲' },
  { id: 'friends', name: 'Dostlar', icon: '🤝' },
  { id: 'funny', name: 'Gülməli', icon: '😂' },
  { id: 'spicy', name: 'Çətin / Sərt', icon: '🔥' },
];

export const TD_ITEMS: TDItem[] = [
  // =========================================================================
  // DOĞRULUQ (TRUTH) — DOSTLAR
  // =========================================================================
  { catId: 'friends', type: 'truth', text: 'Bu otaqdakı kimə ilk görüşdə tam başqa cür baxırdın, amma sonradan fikrin dəyişdi?' },
  { catId: 'friends', type: 'truth', text: 'Ən yaxşı dostunun arxasınca dediyin, amma üzünə deməyə çəkindiyin bir şey olubmu?' },
  { catId: 'friends', type: 'truth', text: 'Qrup çatında səssizcə oxuyub cavab yazmadığın ən son mesaj nə idi?' },
  { catId: 'friends', type: 'truth', text: 'Bu otaqda kimin telefonunu 5 dəqiqəlik yoxlamaq istəyərdin?' },
  { catId: 'friends', type: 'truth', text: 'Dostlarından gizlətdiyin ən gülməli vərdişin nədir?' },
  { catId: 'friends', type: 'truth', text: 'İndiyə qədər "işdəyəm" və ya "yatmışam" deyib əslində nə etmisən?' },
  { catId: 'friends', type: 'truth', text: 'Bu otaqda kimin zövqünü (geyim və ya musiqi) gizlincə bəyənmirsən?' },
  { catId: 'friends', type: 'truth', text: 'Bir sirrini açmalı olsan, bu otaqda ilk kimə etibar edərdin?' },
  { catId: 'friends', type: 'truth', text: 'Ən son nə vaxt və kimə görə qısqanclıq hiss etmisən?' },
  { catId: 'friends', type: 'truth', text: 'Pul borcu alıb unutduğun və ya gecikdirdiyin biri olubmu?' },
  { catId: 'friends', type: 'truth', text: 'Bu qrupda ən çox kimin yerində olmaq istəyərdin və niyə?' },
  { catId: 'friends', type: 'truth', text: 'Uşaqlıqda etdiyin və hələ də heç kimə demədiyin ən dəcəl iş nədir?' },
  { catId: 'friends', type: 'truth', text: 'Ən son kimi sosial şəbəkədə gizlicə izləmisən (stalk etmisən)?' },
  { catId: 'friends', type: 'truth', text: 'Bu otaqda kimlə tək başına 1 həftə kimsəsiz adada qala bilərdin?' },
  { catId: 'friends', type: 'truth', text: 'Dostların arasında ən çox kimin yalanını tutmusan?' },

  // =========================================================================
  // DOĞRULUQ (TRUTH) — GÜLMƏLİ
  // =========================================================================
  { catId: 'funny', type: 'truth', text: 'Aynanın qarşısında tək olanda etdiyin ən qəribə hərəkət nədir?' },
  { catId: 'funny', type: 'truth', text: 'İndiyə qədər səhv adama göndərdiyin ən biabırçı mesaj nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Hamının yanında yıxılıb heç nə olmamış kimi durduğun anı danış!' },
  { catId: 'funny', type: 'truth', text: 'Telefonunda ən utanverici axtarış tarixçəsi (Google search) nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Gecə saat 3-də acından gizlicə yediyin ən qəribə yemək qarışımı nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Duşda tək olanda hansı mahnını konsert verirmiş kimi oxuyursan?' },
  { catId: 'funny', type: 'truth', text: 'İndiyə qədər yalandan "bunu mən də bilirəm" dediyin ən gülməli mövzu nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Bir heyvan olsaydın, xasiyyətinə görə hansı olardın?' },
  { catId: 'funny', type: 'truth', text: 'Səsini yazıb sonradan qulaq asanda özündən utandığın an olubmu?' },
  { catId: 'funny', type: 'truth', text: 'Ən son nə vaxt uşaq kimi ağlamısan və səbəbi nə idi?' },
  { catId: 'funny', type: 'truth', text: 'Məktəb və ya universitetdə etdiyin ən böyük "şparqalka" hiyləsi nə idi?' },
  { catId: 'funny', type: 'truth', text: 'Qaranlıqdan və ya qəribə bir şeydən hələ də qorxursan?' },
  { catId: 'funny', type: 'truth', text: 'İndiyə qədər aldığın ən mənasız və gülməli hədiyyə nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Bir dəfə də olsa başqasının yeməyini gizlicə yemisən?' },
  { catId: 'funny', type: 'truth', text: 'Ən çox hansı emojini səhv mənada işlətmisən?' },

  // =========================================================================
  // DOĞRULUQ (TRUTH) — ÇƏTİN / SƏRT
  // =========================================================================
  { catId: 'spicy', type: 'truth', text: 'Bu otaqdakı biri ilə 1 günlük həyatını dəyişməli olsan, kimi seçərdin?' },
  { catId: 'spicy', type: 'truth', text: 'Keçmiş sevgilinə və ya xoşladığın birinə yazdığın, amma silib göndərmədiyin ən son mesaj nə idi?' },
  { catId: 'spicy', type: 'truth', text: 'Bu otaqda səni ən çox qıcıqlandıran xüsusiyyət kimdədir?' },
  { catId: 'spicy', type: 'truth', text: 'İndiyə qədər etdiyin və "kaş heç etməzdim" dediyin ən böyük səhv nədir?' },
  { catId: 'spicy', type: 'truth', text: 'Hazırda telefonunda kiminsə görməsini istəmədiyin bir şəkil və ya çat varmı?' },
  { catId: 'spicy', type: 'truth', text: 'Bir münasibətdə etdiyin ən böyük eqoistlik nə olub?' },
  { catId: 'spicy', type: 'truth', text: 'Bu otaqdakı bir nəfəri qrupdan çıxarmalı olsan (oyun üçün), kimi seçərdin?' },
  { catId: 'spicy', type: 'truth', text: 'Ən son nə vaxt yalan danışıb tamamilə quru çıxmısan?' },
  { catId: 'spicy', type: 'truth', text: 'Səni sevən birinin qəlbini bilərəkdən qırdığın an olubmu?' },
  { catId: 'spicy', type: 'truth', text: 'Bu otaqda kimin sənə qarşı səmimi olmadığını düşünürsən?' },
  { catId: 'spicy', type: 'truth', text: 'Həyatında ən çox kimi aldatmısan — özünü, yoxsa başqasını?' },
  { catId: 'spicy', type: 'truth', text: '1 milyon manat versələr, bu otaqdakı ən yaxın dostunla 1 il danışmamağa razı olarsan?' },

  // =========================================================================
  // CƏSARƏT (DARE) — DOSTLAR
  // =========================================================================
  { catId: 'friends', type: 'dare', text: 'Sağındakı oyunçunun telefonunda ən son çəkilmiş 3 şəklə bax (icazə ilə) və birini təriflə!' },
  { catId: 'friends', type: 'dare', text: 'Bu otaqdakı hər kəsə növbə ilə bir səmimi kompliment de.' },
  { catId: 'friends', type: 'dare', text: 'Qarşındakı oyunçunun səsini və ya danışığını 15 saniyə boyunca təqlid et.' },
  { catId: 'friends', type: 'dare', text: 'Telefonunda "Sevimlilər" (Favorites) siyahısındakı ilk adama "Sənə bir sirr açmalıyam..." yaz (sonra oyun olduğunu de).' },
  { catId: 'friends', type: 'dare', text: 'Solundakı oyunçuya telefonunu ver, sənin adından bir dostuna "Salam, necəsən?" yazsın.' },
  { catId: 'friends', type: 'dare', text: 'Otaqdakı ən yaxşı dostuna 10 saniyə gözünü qırpmadan bax və gülmə!' },
  { catId: 'friends', type: 'dare', text: 'Qrupun seçdiyi bir mahnını 20 saniyə boyunca rəqs edərək oxu.' },
  { catId: 'friends', type: 'dare', text: 'Özün haqqında 2 doğru, 1 yalan fakt de — qrup yalanı tapsın.' },
  { catId: 'friends', type: 'dare', text: 'Növbəti 2 raund boyunca yalnız pıçıltı ilə danış.' },
  { catId: 'friends', type: 'dare', text: 'Qarşındakı oyunçunun əlini sıxıb ona ən böyük arzusunun nə olduğunu təxmin et.' },

  // =========================================================================
  // CƏSARƏT (DARE) — GÜLMƏLİ
  // =========================================================================
  { catId: 'funny', type: 'dare', text: 'Ayağa qalx və 15 saniyə boyunca heç bir musiqi olmadan "robot rəqsi" et!' },
  { catId: 'funny', type: 'dare', text: 'Ağzına su al (və ya boş ağızla) və ən sevdiyin mahnını zümzümə et, digərləri tapsın.' },
  { catId: 'funny', type: 'dare', text: 'Növbəti raunda qədər bütün suallara yalnız "Mən kartofam" deyərək cavab ver.' },
  { catId: 'funny', type: 'dare', text: 'Telefonun ön kamerasını aç və ən gülməli üz ifadəni edib hamıya göstər.' },
  { catId: 'funny', type: 'dare', text: 'Bir məşhurun və ya müəlliminin səsini 15 saniyə boyunca təqlid et.' },
  { catId: 'funny', type: 'dare', text: 'Gözlərini bağla və otaqdakı bir əşyanı əlinlə toxunaraq təxmin et.' },
  { catId: 'funny', type: 'dare', text: '10 saniyə boyunca tək ayaq üstündə durub əlifbanı tərsdən saymağa çalış.' },
  { catId: 'funny', type: 'dare', text: 'Qrupdan biri sənə 3 təsadüfi söz desin, sən onlardan dərhal 10 saniyəlik rep oxu!' },
  { catId: 'funny', type: 'dare', text: 'Növbəti 2 dəqiqə ərzində hər cümlənin sonuna "miyov" əlavə et.' },
  { catId: 'funny', type: 'dare', text: 'Qələmi (və ya barmağını) mikrofon kimi tutub otaqdakı birindən "eksklüziv müsahibə" al.' },

  // =========================================================================
  // CƏSARƏT (DARE) — ÇƏTİN / SƏRT
  // =========================================================================
  { catId: 'spicy', type: 'dare', text: 'Telefonunda ən son yazdığın 3 mesajı (adları demədən) ucadan oxu!' },
  { catId: 'spicy', type: 'dare', text: 'Instagram və ya WhatsApp-da ən son kiminlə danışmısansa, ona "İndi sənin haqqında danışırıq 👀" yaz.' },
  { catId: 'spicy', type: 'dare', text: 'Qrupun seçdiyi bir şəxsə zəng et və 10 saniyə ərzində heç nə demədən yalnız "Alo, eşidirsən?" de.' },
  { catId: 'spicy', type: 'dare', text: 'Telefonunun qalereyasından ən son çəkdiyin şəkli qrupa göstər (şəxsi deyilsə).' },
  { catId: 'spicy', type: 'dare', text: 'Bu otaqdakı ən çox güvəndiyin və ən az tanıdığın adamı üzünə de.' },
  { catId: 'spicy', type: 'dare', text: 'Növbəti raundda 10 ədəd jim (push-up) və ya oturub-durma (squat) et!' },
  { catId: 'spicy', type: 'dare', text: 'Telefonunun ekran vaxtını (Screen Time) aç və ən çox hansı tətbiqdə vaxt keçirdiyini hamıya göstər.' },
  { catId: 'spicy', type: 'dare', text: 'Qrupun seçdiyi bir sözü WhatsApp statusunda və ya story-də 5 dəqiqəlik paylaş (sonra silə bilərsən).' },
  { catId: 'spicy', type: 'dare', text: 'Solundakı oyunçuya 15 saniyə boyunca səmimi şəkildə niyə yaxşı dost olduğunu de.' },
  { catId: 'spicy', type: 'dare', text: 'Özünlə bağlı indiyə qədər heç kimin bilmədiyi 1 kiçik sirri indi aç!' },

  // =========================================================================
  // ƏLAVƏ DOĞRULUQ (TRUTH) — MARAQLI & GÜLMƏLİ
  // =========================================================================
  { catId: 'friends', type: 'truth', text: 'Bu otaqdakı biri ilə səhvən eyni vaxtda xoşladığınız adam olubmu? Kim idi?' },
  { catId: 'friends', type: 'truth', text: 'Dostlarının yanında özünü ağıllı göstərmək üçün uydurduğun ən böyük yalan nə olub?' },
  { catId: 'friends', type: 'truth', text: 'İndiyə qədər "işim var" deyib ləğv etdiyin görüşün əsl səbəbi nə idi?' },
  { catId: 'friends', type: 'truth', text: 'Bu qrupda kimin maşınına və ya sürücülüyünə minəndə gizlicə qorxursan?' },
  { catId: 'friends', type: 'truth', text: 'Ən son nə vaxt birinin ad gününü və ya vacib gününü unudub son anda yola vermisən?' },
  { catId: 'funny', type: 'truth', text: 'İctimai nəqliyyatda və ya küçədə səhvən tanımadığın adama əl sallayıb ya da danışmısan?' },
  { catId: 'funny', type: 'truth', text: 'Qonaqlıqda yeməyi bəyənməyib, amma ev sahibinin xətrinə "çox dadlıdır" dediyin anı danış!' },
  { catId: 'funny', type: 'truth', text: 'Telefonun ekranını sındıranda və ya itirəndə evdəkilərə dediyin ən yaradıcı bəhanə nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Bir filmə baxıb hamıdan gizli ağlamısan? Hansı film idi?' },
  { catId: 'funny', type: 'truth', text: 'Uşaqlıqda inandığın ən gülməli xurafat və ya yalan nə idi?' },
  { catId: 'spicy', type: 'truth', text: 'Bu otaqda kiminlə heç vaxt ortaq iş (biznes) qurmazdın və niyə?' },
  { catId: 'spicy', type: 'truth', text: 'Ən son kimi WhatsApp-da və ya Instagram-da səssizə (mute) almısan?' },
  { catId: 'spicy', type: 'truth', text: 'Birinin sənə dediyi, amma hələ də unuda bilmədiyin ən sərt söz nə olub?' },
  { catId: 'spicy', type: 'truth', text: 'Bu qrupda ən çox kimin qərarlarına güvənmirsən?' },
  { catId: 'spicy', type: 'truth', text: 'Keçmişdə etdiyin hansı hərəkətə görə indi özünə "bunu necə etmişəm?" deyirsən?' },

  // =========================================================================
  // ƏLAVƏ CƏSARƏT (DARE) — GÜLMƏLİ & CİDDİ REAKSİYA YARADAN
  // =========================================================================
  { catId: 'friends', type: 'dare', text: 'Qarşındakı oyunçuya sanki 10 ildir görmədiyin köhnə dostunmuş kimi sarılıb dramatik salam ver!' },
  { catId: 'friends', type: 'dare', text: 'Telefonunda "Qeydlər" (Notes) tətbiqini aç və ən son yazdığın qeydin ilk 2 sətrini oxu.' },
  { catId: 'friends', type: 'dare', text: 'Qrupun seçdiyi bir şəxsə səsli mesaj (voice) at: "Təcili məsləhətinə ehtiyacım var, 5 dəqiqəyə yaz" (sonra oyun olduğunu de).' },
  { catId: 'friends', type: 'dare', text: 'Bu otaqdakı ən sakit adamı 20 saniyə ərzində güldürməyə çalış — əl vurmaq olmaz!' },
  { catId: 'friends', type: 'dare', text: 'Solundakı oyunçunun ayaqqabısını və ya saatını sanki lüks brend reklamı edirmiş kimi 15 saniyə təriflə!' },
  { catId: 'funny', type: 'dare', text: 'Otağın bir başından o biri başına sanki podiumda modelmiş kimi ciddi üzlə yeri və dön!' },
  { catId: 'funny', type: 'dare', text: 'Ağzında su olmadan 15 saniyə ərzində "xəbər aparıcısı" kimi ciddi səslə bu günkü havanı təqdim et.' },
  { catId: 'funny', type: 'dare', text: 'Qrupdan birinin seçdiyi 3 emojini üz ifadənlə ardıcıl göstər, digərləri hansı emojilər olduğunu tapsın.' },
  { catId: 'funny', type: 'dare', text: 'Telefonunu tərs tutub (ekranı görmədən) qrupun seçdiyi bir dostuna 5 sözlük mesaj yaz.' },
  { catId: 'funny', type: 'dare', text: '20 saniyə boyunca sanki ağır çəkili boksçu kimi kölgə boksu et və arada rəqibə baxış at!' },
  { catId: 'spicy', type: 'dare', text: 'Instagram-da ən son "like" etdiyin 3 paylaşımı qrupa göstər!' },
  { catId: 'spicy', type: 'dare', text: 'Bu otaqdakı hər kəsə növbə ilə 1 cümləlik səmimi tənqid və ya məsləhət de.' },
  { catId: 'spicy', type: 'dare', text: 'Telefonunda ən çox danışdığın 3 adamın adını (sadəcə adlarını) ucadan oxu.' },
  { catId: 'spicy', type: 'dare', text: 'Qrupun seçdiyi birinə zəng et və "Mənə təcili 50 manat lazımdır, sabah qaytaracam" de, reaksiyasını dinlə!' },
  { catId: 'spicy', type: 'dare', text: 'Növbəti 3 raund boyunca heç bir suala "bəli" və ya "xeyr" sözlərini işlətmədən cavab ver.' },

  // =========================================================================
  // DAHA ÇOX DOĞRULUQ (TRUTH)
  // =========================================================================
  { catId: 'friends', type: 'truth', text: 'Bu otaqdakı kimin geyim tərzini gizlincə bəyənib özünə də almaq istəmisən?' },
  { catId: 'friends', type: 'truth', text: 'Dostlarının arasında ən çox kimin zarafatlarına məcburən gülürsən?' },
  { catId: 'friends', type: 'truth', text: 'Qrup görüşlərində ən çox hansı bəhanə ilə evə tez qayıtmısan?' },
  { catId: 'friends', type: 'truth', text: 'Bu otaqda kiminlə eyni evdə (otaq yoldaşı kimi) yaşamaq ən çətin olardı?' },
  { catId: 'friends', type: 'truth', text: 'İndiyə qədər birinə verdiyin, amma əslində heç özün də inanmadığın məsləhət nə olub?' },
  { catId: 'funny', type: 'truth', text: 'Telefonunda ən çox silib-yazdığın, göndərməyə cəsarət etmədiyin mesaj kimə idi?' },
  { catId: 'funny', type: 'truth', text: 'Qonaqlıqda və ya restoranda hesabı ödəməmək üçün "tualetə gedirəm" bəhanəsi etmisənmi?' },
  { catId: 'funny', type: 'truth', text: 'Ən son nə vaxt öz-özünə danışarkən kiməsə yaxalanmısan?' },
  { catId: 'funny', type: 'truth', text: 'Birinin adını unudub ona 5 dəqiqə "qardaş", "dostum" və ya "canım" deyə müraciət etmisənmi?' },
  { catId: 'funny', type: 'truth', text: 'Uşaqlıqda valideynlərindən gizli nəyi sındırıb günahı başqasının (və ya pişiyin) üstünə atmısan?' },
  { catId: 'spicy', type: 'truth', text: 'Bu otaqdakı bir nəfərin sosial şəbəkə hesabını həmişəlik silmək şansın olsa, kimi seçərdin?' },
  { catId: 'spicy', type: 'truth', text: 'İndiyə qədər etdiyin ən böyük "ikiüzlülük" və ya yalandan tərif nə olub?' },
  { catId: 'spicy', type: 'truth', text: 'Səni tərk edən və ya uzaqlaşan birinin arxasınca gizlicə peşman olmusanmı?' },
  { catId: 'spicy', type: 'truth', text: 'Bu qrupda ən çox kimin sənə paxıllıq etdiyini düşünürsən?' },
  { catId: 'spicy', type: 'truth', text: 'Ən yaxın dostunun sevgilisini və ya xoşladığı adamı bəyənmisənmi?' },

  // =========================================================================
  // DAHA ÇOX CƏSARƏT (DARE)
  // =========================================================================
  { catId: 'friends', type: 'dare', text: 'Sağındakı oyunçunun saçını və ya geyimini 15 saniyə ərzində öz əlinlə "stilist" kimi düzəlt!' },
  { catId: 'friends', type: 'dare', text: 'Qrupun seçdiyi bir mahnıya 15 saniyəlik "dramatik klip" çəkirmiş kimi oynamaq!' },
  { catId: 'friends', type: 'dare', text: 'Telefonunda ən son çəkdiyin 5 şəklin hekayəsini (nə vaxt, niyə çəkildiyini) danış.' },
  { catId: 'friends', type: 'dare', text: 'Bu otaqdakı ən uzun və ya ən qısa boylu adamla 10 saniyəlik "Titanik" pozu ver!' },
  { catId: 'friends', type: 'dare', text: 'Növbəti raunda qədər əllərini birləşdirib yalnız ayaqlarınla və ya dirsəyinlə nəyəsə toxun.' },
  { catId: 'funny', type: 'dare', text: 'Otaqdakı bir stulu və ya divanı 20 saniyə boyunca sanki ən bahalı avtomobili satırmış kimi reklam et!' },
  { catId: 'funny', type: 'dare', text: 'Ayağa qalx və 10 saniyə boyunca sanki ayaqqabının içi su dolubmuş kimi yeri.' },
  { catId: 'funny', type: 'dare', text: 'Qrupdan birinin səsini təqlid edərək "Mən bu oyunun kralıyam!" de.' },
  { catId: 'funny', type: 'dare', text: '15 saniyə boyunca heç gülmədən, tam ciddi üzlə qrupun qarşısında "uşaq şeiri" söylə.' },
  { catId: 'funny', type: 'dare', text: 'Solundakı oyunçunun qarşısında diz çöküb sanki film səhnəsiymiş kimi ondan üzr istə!' },
  { catId: 'spicy', type: 'dare', text: 'Telefonunda "Bloklananlar" (Blocked) siyahısını aç və neçə nəfərin blokda olduğunu de.' },
  { catId: 'spicy', type: 'dare', text: 'WhatsApp-da ən son səsli mesaj atdığın adamın səsini (öz səsini) qrupa dinlət!' },
  { catId: 'spicy', type: 'dare', text: 'Bu otaqdakı hər kəsə 1-dən 10-a qədər "zarafat qabiliyyəti" balı ver.' },
  { catId: 'spicy', type: 'dare', text: 'Qrupun seçdiyi bir şəxsə "Səni dünən yuxumda gördüm, çox qəribə idi..." yaz!' },
  { catId: 'spicy', type: 'dare', text: 'Öz telefonunu 1 dəqiqəlik masanın ortasına kilidsiz qoy (heç kim mesajlara girə bilməz, sadəcə ekrana baxa bilər).' },
];
