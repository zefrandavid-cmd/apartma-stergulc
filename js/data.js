/* ============================================================
   APARTMA STERGULC – VSA VSEBINA STRANI JE V TEJ DATOTEKI
   Tukaj urejate: kontakt, besedila, apartmaje, cene, slike
   in zasedene termine. Besedila so v 4 jezikih (sl/en/de/it).
   ============================================================ */
window.SITE = {
  name: "Apartma Stergulc",

  // --- KONTAKT (zamenjajte s pravimi podatki) ---
  email: "apartma.stergulc@gmail.com",
  phone: "+386 31 754 481",
  address: "Soča 85, 5232 Soča, Slovenija",
  // Iskalni niz za Google zemljevid (npr. "Borovška cesta 1, Kranjska Gora"). Prazno = brez zemljevida.
  mapQuery: "Soča 85, 5232 Soča, Slovenija",

  // Neposredno pošiljanje obrazca prek storitve Web3Forms (web3forms.com).
  // Sem vpišite ključ (access key), ki ga storitev pošlje na vaš e-naslov.
  // Dokler je ključ prazen, obrazec odpre gostov e-poštni program z izpolnjenim sporočilom.
  formEndpoint: "https://api.web3forms.com/submit",
  formAccessKey: "1b4bedeb-0e5d-42ad-8012-7f866836ca70",

  // Gumba za klepet: številka brez presledkov. Prazno = gumb se ne prikaže.
  whatsapp: "",     // npr. "38631754481" (brez znaka +)
  viber: "",        // npr. "+38631754481" (z znakom +)

  // Velika slika na vrhu prve strani
  heroImage: "images/hero.jpg",
  // Po želji posebna pokončna slika za telefone; prazno = ista slika kot na računalniku
  heroImageMobile: "",
  // Fotografije hiše in okolice pod uvodnim besedilom
  gallery: ["images/hisa/1.jpg", "images/hisa/2.jpg"],
  // Velika fotografija čez celo širino med razdelkoma Apartmaji in Aktivnosti (prazno = brez)
  bandImage: "images/razgled.jpg",

  tagline: {
    sl: "V osrčju Julijskih Alp, ob reki Soči",
    en: "In the heart of the Julian Alps, by the Soča river",
    de: "Im Herzen der Julischen Alpen, am Fluss Soča",
    it: "Nel cuore delle Alpi Giulie, lungo l'Isonzo"
  },

  about: {
    sl: "V osrčju Julijskih Alp, ob reki Soči se nahaja stanovanjska hiša z lepim vrtom in čudovitim razgledom.\n\nNavdušeni boste vsi ljubitelji neokrnjene narave in miru. Je odlično izhodišče za gorske ture v Julijskih Alpah.",
    en: "In the heart of the Julian Alps, beside the Soča river, stands a house with a lovely garden and a wonderful view.\n\nIt will delight everyone who loves unspoilt nature and peace, and it is an excellent starting point for mountain tours in the Julian Alps.",
    de: "Im Herzen der Julischen Alpen, am Fluss Soča, steht ein Wohnhaus mit schönem Garten und herrlicher Aussicht.\n\nBegeistert sein werden alle, die unberührte Natur und Ruhe lieben. Es ist ein idealer Ausgangspunkt für Bergtouren in den Julischen Alpen.",
    it: "Nel cuore delle Alpi Giulie, lungo il fiume Isonzo (Soča), si trova una casa con un bel giardino e una vista meravigliosa.\n\nNe saranno entusiasti tutti gli amanti della natura incontaminata e della tranquillità. È un ottimo punto di partenza per escursioni in montagna nelle Alpi Giulie."
  },

  locationText: {
    sl: "To idilo boste našli med Bovcem in Trento, v vasici Soča. Mirna lega ob reki je odlično izhodišče za pohode in izlete po Dolini Soče.",
    en: "You will find this idyll between Bovec and Trenta, in the village of Soča. The quiet riverside setting is an excellent base for hikes and trips around the Soča Valley.",
    de: "Diese Idylle finden Sie zwischen Bovec und Trenta, im Dorf Soča. Die ruhige Lage am Fluss ist ein idealer Ausgangspunkt für Wanderungen und Ausflüge im Soča-Tal.",
    it: "Troverete questo idillio tra Bovec e Trenta, nel villaggio di Soča. La posizione tranquilla lungo il fiume è un'ottima base per escursioni e gite nella Valle dell'Isonzo."
  },

  /* --- ZASEDENOST IZ PREGLEDNICE ---
     Naslov objavljene Googlove preglednice v obliki CSV (Datoteka → Skupna raba → Objavi v spletu → CSV).
     Stolpci: apartma (Lojz ali Veliki, Vera ali Mali, Oba – npr. za zimsko zaprtje), prihod, odhod. Datum kot 20.1.2027 ali 2027-01-20. Dan odhoda je prost.
     Prazno = koledar uporablja samo termine, vpisane spodaj pri apartmajih (booked). */
  // Do kdaj koledar prikazuje termine: "leto" = do konca tekočega leta (1. 1. se samodejno odpre novo leto),
  // lahko pa vpišete točen datum, npr. "2028-12-31". Prazno = 18 mesecev naprej.
  calendarUntil: "leto",

  bookingsCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSaWlsvMKDVPkLoWDT2TTVZNqHRM7jmGEtlac-j1pE1ZXkAnqVZE6fjrFeN5lNq4A/pub?gid=1958524970&single=true&output=csv",

  /* --- MNENJA GOSTOV ---
     Prikažejo se na prvi strani, ko je vpisano vsaj eno. Primer:
     { name: "Ana, Ljubljana", date: "avgust 2026", text: { sl: "...", en: "...", de: "...", it: "..." } }  */
  reviews: [
    { name: "Hailey", date: "",
      text: {
        en: "Had a really amazing stay here! The apartment was clean, comfortable and had everything we needed, and the location is insanely beautiful. It’s a great spot for exploring the Soča Valley and all the amazing nature around it, while still being a really peaceful place to come back to. We really enjoyed our few days here and would definitely recommend it to anyone visiting the area!",
        sl: "Bivanje tukaj je bilo res čudovito! Apartma je bil čist, udoben in imel je vse, kar smo potrebovali, lokacija pa je neverjetno lepa. Odlično izhodišče za raziskovanje Doline Soče in vse čudovite narave okoli nje, hkrati pa zelo miren kraj, kamor se rad vrneš. V teh nekaj dneh smo res uživali in ga zagotovo priporočamo vsem, ki obiščejo te kraje!",
        de: "Wir hatten hier einen wirklich tollen Aufenthalt! Das Apartment war sauber, gemütlich und hatte alles, was wir brauchten, und die Lage ist unglaublich schön. Ein idealer Ausgangspunkt, um das Soča-Tal und die wunderbare Natur ringsum zu erkunden, und zugleich ein sehr ruhiger Ort, an den man gern zurückkehrt. Wir haben unsere paar Tage hier sehr genossen und empfehlen es jedem, der die Gegend besucht!",
        it: "Un soggiorno davvero fantastico! L’appartamento era pulito, confortevole e aveva tutto ciò che ci serviva, e la posizione è incredibilmente bella. È un ottimo punto di partenza per esplorare la Valle dell’Isonzo e la splendida natura circostante, pur restando un posto molto tranquillo in cui tornare. Abbiamo apprezzato molto i nostri giorni qui e lo consigliamo sicuramente a chiunque visiti la zona!"
      } },
    { name: "Matthew", date: "",
      text: {
        en: "The most beautiful location in all of Slovenia! In very close proximity to the Great Soča Gorge. House was very spacious, comfortable and well taken care of, would definitely visit again!",
        sl: "Najlepša lokacija v vsej Sloveniji! Čisto blizu Velikih korit Soče. Hiša je bila zelo prostorna, udobna in lepo vzdrževana, zagotovo bi jo obiskal znova!",
        de: "Die schönste Lage in ganz Slowenien! Ganz in der Nähe der Großen Soča-Tröge. Das Haus war sehr geräumig, gemütlich und gut gepflegt, ich würde auf jeden Fall wiederkommen!",
        it: "La posizione più bella di tutta la Slovenia! Vicinissima alle Grandi gole dell’Isonzo. La casa era molto spaziosa, confortevole e ben curata, ci tornerei sicuramente!"
      } },
    // izvirnik v poljščini: "Wspaniały dom z pięknym widokiem na góry!!! ..."
    { name: "Dominika", date: "",
      text: {
        sl: "Čudovita hiša s prelepim razgledom na gore! Velik apartma, v katerem smo prenočevali, je čist, urejen in popolnoma opremljen, idealen za počitnice v Dolini Soče. Zelo prijazni in prisrčni gostitelji. Hvala in priporočamo!",
        en: "A wonderful house with a beautiful view of the mountains! The large apartment we stayed in was clean, well kept and fully equipped, ideal for a holiday in the Soča Valley. Very kind, lovely hosts. Thank you, we recommend it!",
        de: "Ein wunderbares Haus mit herrlichem Blick auf die Berge! Das große Apartment, in dem wir übernachtet haben, war sauber, gepflegt und voll ausgestattet, ideal für einen Urlaub im Soča-Tal. Sehr nette, herzliche Gastgeber. Vielen Dank, wir empfehlen es weiter!",
        it: "Una casa splendida con una bellissima vista sulle montagne! Il grande appartamento in cui abbiamo soggiornato era pulito, curato e completamente attrezzato, ideale per una vacanza nella Valle dell’Isonzo. Padroni di casa gentilissimi e molto simpatici. Grazie, lo consigliamo!"
      } }
  ],

  /* --- RAZDALJE ---
     Cestne razdalje od hiše z avtom (približno). km = kilometri, min = minute vožnje. */
  distances: [
    { km: 3.5, min: 6,  name: { sl: "Velika korita Soče", en: "Great Soča Gorge", de: "Große Soča-Tröge", it: "Grandi gole dell'Isonzo" } },
    { km: 8,   min: 10, name: { sl: "Trenta – Dom Trenta (info središče TNP)", en: "Trenta – Triglav National Park centre", de: "Trenta – Infozentrum des Nationalparks", it: "Trenta – centro del Parco nazionale" } },
    { km: 14,  min: 18, name: { sl: "Bovec", en: "Bovec", de: "Bovec", it: "Bovec (Plezzo)" } },
    { km: 14,  min: 17, name: { sl: "Izvir Soče", en: "Source of the Soča", de: "Soča-Quelle", it: "Sorgente dell'Isonzo" } },
    { km: 20,  min: 23, name: { sl: "Slap Boka", en: "Boka waterfall", de: "Boka-Wasserfall", it: "Cascata Boka" } },
    { km: 21,  min: 30, name: { sl: "Prelaz Vršič", en: "Vršič Pass", de: "Vršič-Pass", it: "Passo Vršič" } },
    { km: 33,  min: 45, name: { sl: "Kranjska Gora", en: "Kranjska Gora", de: "Kranjska Gora", it: "Kranjska Gora" } },
    { km: 35,  min: 37, name: { sl: "Kobarid", en: "Kobarid", de: "Kobarid", it: "Kobarid (Caporetto)" } }
  ],

  /* --- DRUŽBENA OMREŽJA ---
     Vpišite celoten naslov profila. Prazno = povezava se ne prikaže. */
  social: {
    facebook: "",
    instagram: "https://www.instagram.com/apartma_stergulc/"
  },

  /* --- O GOSTITELJIH --- slika: images/gostitelji.jpg
     show: false = razdelek je skrit. Ko vpišete besedilo in dodate sliko, nastavite na true. */
  hosts: {
    show: false,
    image: "images/gostitelji.jpg",
    text: {
      sl: "[Začasno besedilo] Predstavite se gostom: kdo ste, kako dolgo oddajate apartmaje, kaj vam pomeni dolina Soče in s čim gostom radi pomagate – nasveti za ture, izlete in dobre gostilne.",
      en: "[Placeholder text] Introduce yourselves: who you are, how long you have been hosting, what the Soča valley means to you and how you like to help guests – tips for tours, trips and good restaurants.",
      de: "[Platzhaltertext] Stellen Sie sich vor: wer Sie sind, wie lange Sie schon vermieten, was Ihnen das Soča-Tal bedeutet und wobei Sie Gästen gerne helfen – Tipps für Touren, Ausflüge und gute Gasthäuser.",
      it: "[Testo provvisorio] Presentatevi: chi siete, da quanto tempo ospitate, cosa significa per voi la valle dell'Isonzo e come aiutate volentieri gli ospiti – consigli per gite, escursioni e buone trattorie."
    }
  },

  /* --- POGOSTA VPRAŠANJA ---
     Vprašanja z "hidden: true" so skrita, ker imajo še začasen odgovor.
     Ko odgovor popravite, vrstico "hidden: true," izbrišite. */
  faq: [
    {
      q: { sl: "Kdaj sta prihod in odhod?", en: "What are the check-in and check-out times?", de: "Wann sind An- und Abreise?", it: "Quali sono gli orari di arrivo e partenza?" },
      a: {
        sl: "Prihod je mogoč med 16. in 20. uro, odhod do 10. ure.",
        en: "Check-in is between 4 pm and 8 pm, check-out until 10 am.",
        de: "Anreise zwischen 16 und 20 Uhr, Abreise bis 10 Uhr.",
        it: "Arrivo tra le 16 e le 20, partenza entro le 10."
      }
    },
    {
      q: { sl: "Ali je na voljo parkirišče?", en: "Is parking available?", de: "Gibt es einen Parkplatz?", it: "C'è un parcheggio?" },
      a: {
        sl: "Da, gostom je na voljo parkirišče.",
        en: "Yes, parking is available for guests.",
        de: "Ja, für Gäste steht ein Parkplatz zur Verfügung.",
        it: "Sì, gli ospiti hanno a disposizione un parcheggio."
      }
    },
    {
      hidden: true,
      q: { sl: "Ali so dovoljeni hišni ljubljenčki?", en: "Are pets allowed?", de: "Sind Haustiere erlaubt?", it: "Sono ammessi animali domestici?" },
      a: {
        sl: "[Začasno] Po predhodnem dogovoru. Prosimo, navedite to v povpraševanju.",
        en: "[Placeholder] By prior arrangement. Please mention it in your inquiry.",
        de: "[Platzhalter] Nach vorheriger Absprache. Bitte geben Sie dies in Ihrer Anfrage an.",
        it: "[Provvisorio] Previo accordo. Vi preghiamo di indicarlo nella richiesta."
      }
    },
    {
      q: { sl: "Kako poteka rezervacija in plačilo?", en: "How do booking and payment work?", de: "Wie funktionieren Buchung und Zahlung?", it: "Come funzionano prenotazione e pagamento?" },
      a: {
        sl: "Pošljete nezavezujoče povpraševanje, mi vam termin potrdimo po e-pošti. Plačilo je možno v gotovini ali z bančnim nakazilom.",
        en: "You send a non-binding inquiry and we confirm the dates by email. Payment is possible in cash or by bank transfer.",
        de: "Sie senden eine unverbindliche Anfrage, wir bestätigen den Termin per E-Mail. Die Zahlung ist bar oder per Banküberweisung möglich.",
        it: "Inviate una richiesta non vincolante e noi confermiamo le date via e-mail. Il pagamento è possibile in contanti o tramite bonifico bancario."
      }
    },
    {
      hidden: true,
      q: { sl: "Ali je turistična taksa vključena v ceno?", en: "Is the tourist tax included in the price?", de: "Ist die Kurtaxe im Preis enthalten?", it: "La tassa di soggiorno è inclusa nel prezzo?" },
      a: {
        sl: "[Začasno] Turistična taksa ni vključena v ceno in se plača ob prihodu.",
        en: "[Placeholder] The tourist tax is not included in the price and is paid on arrival.",
        de: "[Platzhalter] Die Kurtaxe ist nicht im Preis enthalten und wird bei Anreise bezahlt.",
        it: "[Provvisorio] La tassa di soggiorno non è inclusa nel prezzo e si paga all'arrivo."
      }
    },
    {
      hidden: true,
      q: { sl: "Kakšni so pogoji odpovedi?", en: "What is the cancellation policy?", de: "Wie sind die Stornobedingungen?", it: "Quali sono le condizioni di cancellazione?" },
      a: {
        sl: "[Začasno] Brezplačna odpoved je mogoča do 14 dni pred prihodom.",
        en: "[Placeholder] Free cancellation is possible up to 14 days before arrival.",
        de: "[Platzhalter] Kostenlose Stornierung bis 14 Tage vor Anreise möglich.",
        it: "[Provvisorio] Cancellazione gratuita fino a 14 giorni prima dell'arrivo."
      }
    }
  ],

  /* --- AKTIVNOSTI ---
     Vsaka aktivnost ima sliko, naslov in kratek opis.
     credit = avtor in licenca fotografije (Wikimedia Commons); pri lastni sliki vrstico izbrišite. */
  activities: [
    {
      image: "images/aktivnosti/pohodnistvo.jpg",
      credit: { text: "NH53, CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Second_Triglav_Lake_(by_Ko%C4%8Da_pri_Triglavskij_jezerih_hut)_(5144204820).jpg" },
      title: { sl: "Pohodništvo in gorske ture", en: "Hiking and mountain tours", de: "Wandern und Bergtouren", it: "Escursioni e gite in montagna" },
      text: {
        sl: "Hiša je izhodišče za ture v Julijskih Alpah in Triglavskem narodnem parku – od lahkih sprehodov po dolini do zahtevnih vzponov na okoliške vrhove.",
        en: "The house is a starting point for tours in the Julian Alps and Triglav National Park – from easy valley walks to demanding ascents of the surrounding peaks.",
        de: "Das Haus ist Ausgangspunkt für Touren in den Julischen Alpen und im Triglav-Nationalpark – von leichten Talspaziergängen bis zu anspruchsvollen Gipfelanstiegen.",
        it: "La casa è un punto di partenza per gite nelle Alpi Giulie e nel Parco nazionale del Triglav – dalle facili passeggiate in valle alle salite impegnative sulle cime circostanti."
      }
    },
    {
      image: "images/aktivnosti/korita.jpg",
      credit: { text: "MartinThoma, CC0", url: "https://commons.wikimedia.org/wiki/File:Soca-trail-27.jpg" },
      title: { sl: "Soška pot in korita Soče", en: "Soča Trail and the Soča gorges", de: "Soča-Weg und Soča-Tröge", it: "Sentiero dell'Isonzo e le gole" },
      text: {
        sl: "Ob smaragdni reki vodi urejena Soška pot z visečimi mostovi, tolmuni in Velikimi koriti Soče, ki so le kratek sprehod stran.",
        en: "Along the emerald river runs the Soča Trail with suspension bridges, pools and the Great Soča Gorge, just a short walk away.",
        de: "Am smaragdgrünen Fluss entlang führt der Soča-Weg mit Hängebrücken, Gumpen und den Großen Soča-Trögen, die nur einen kurzen Spaziergang entfernt sind.",
        it: "Lungo il fiume color smeraldo corre il Sentiero dell'Isonzo con ponti sospesi, pozze e le Grandi gole dell'Isonzo, a pochi passi."
      }
    },
    {
      image: "images/aktivnosti/voda.jpg",
      credit: { text: "ProgresiveSlo, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kayak-soca-third-gorge.jpg" },
      title: { sl: "Kajak, rafting in soteskanje", en: "Kayaking, rafting and canyoning", de: "Kajak, Rafting und Canyoning", it: "Kayak, rafting e canyoning" },
      text: {
        sl: "Soča je ena najlepših rek za vodne športe. V dolini delujejo ponudniki vodenih spustov za začetnike in izkušene.",
        en: "The Soča is one of the most beautiful rivers for water sports. Local outfitters offer guided trips for beginners and experienced paddlers alike.",
        de: "Die Soča ist einer der schönsten Flüsse für Wassersport. Im Tal bieten Veranstalter geführte Touren für Anfänger und Erfahrene an.",
        it: "L'Isonzo è uno dei fiumi più belli per gli sport acquatici. In valle operano agenzie con discese guidate per principianti ed esperti."
      }
    },
    {
      image: "images/aktivnosti/kolesarjenje.jpg",
      credit: { text: "Petar Milošević, CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Road_to_Vr%C5%A1i%C4%8D_pass.jpg" },
      title: { sl: "Kolesarjenje", en: "Cycling", de: "Radfahren", it: "Ciclismo" },
      text: {
        sl: "Dolina Soče in Trenta ponujata mirne ceste in gozdne poti, za zahtevnejše pa vzpon na prelaz Vršič.",
        en: "The Soča and Trenta valleys offer quiet roads and forest tracks, and for the more ambitious the climb to the Vršič pass.",
        de: "Das Soča- und das Trenta-Tal bieten ruhige Straßen und Waldwege, für Ambitionierte den Anstieg zum Vršič-Pass.",
        it: "Le valli dell'Isonzo e della Trenta offrono strade tranquille e sentieri nel bosco e, per i più allenati, la salita al passo Vršič."
      }
    },
    {
      image: "images/aktivnosti/ribolov.jpg",
      credit: { text: "Ivanlaharnar, CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Fly-fishing-the-Soca-river-Slovenia.jpg" },
      title: { sl: "Ribolov", en: "Fishing", de: "Angeln", it: "Pesca" },
      text: {
        sl: "Soča je med muharji znana po kristalno čisti vodi in soški postrvi. Ribolovne dovolilnice se kupijo pri lokalni ribiški družini.",
        en: "The Soča is renowned among fly fishers for its crystal-clear water and marble trout. Fishing permits are available from the local angling club.",
        de: "Die Soča ist bei Fliegenfischern für ihr kristallklares Wasser und die Marmorataforelle bekannt. Angelkarten gibt es beim örtlichen Fischereiverein.",
        it: "L'Isonzo è noto tra i pescatori a mosca per l'acqua cristallina e la trota marmorata. I permessi si acquistano presso l'associazione di pesca locale."
      }
    },
    {
      image: "images/aktivnosti/izleti.jpg",
      credit: { text: "Brane Blokar, javna last", url: "https://commons.wikimedia.org/wiki/File:Soca_izvir_2917.jpg" },
      title: { sl: "Izleti v okolici", en: "Trips nearby", de: "Ausflüge in der Umgebung", it: "Gite nei dintorni" },
      text: {
        sl: "Bovec, dolina Trente, izvir Soče, slap Boka in gorska cesta čez Vršič so prijetni cilji za poldnevni ali celodnevni izlet.",
        en: "Bovec, the Trenta valley, the source of the Soča, the Boka waterfall and the mountain road over Vršič make pleasant half-day or full-day trips.",
        de: "Bovec, das Trenta-Tal, die Soča-Quelle, der Boka-Wasserfall und die Bergstraße über den Vršič sind schöne Ziele für Halbtages- oder Tagesausflüge.",
        it: "Bovec, la val Trenta, la sorgente dell'Isonzo, la cascata Boka e la strada di montagna del Vršič sono piacevoli mete per mezza giornata o una giornata intera."
      }
    }
  ],

  /* --- APARTMAJI ---
     images:    poti do slik; prva je naslovna. Slike shranite v images/<id>/
     amenities: wifi, parking, kitchen, balcony, tv, heating, washer, dishwasher,
                bedding, pets, ski, garden, bbq, ac, view
     booked:    zasedeni termini ["prihod", "odhod"] v obliki LLLL-MM-DD.
                Dan odhoda je prost za prihod naslednjega gosta.            */
  apartments: [
    {
      id: "veliki", alias: ["lojz", "grande"],   // alias = druga imena; veljajo v preglednici in v starih povezavah
      name: { sl: "Veliki apartma", en: "Large Apartment", de: "Großes Apartment", it: "Appartamento grande" },
      // priceFrom: cena na noč v EUR; null = prikaže se »Cena po povpraševanju«
      guests: 5, bedrooms: 2, size: 55, priceFrom: null, minNights: 3,
      images: ["images/grande/1.jpg", "images/grande/2.jpg", "images/grande/3.jpg", "images/grande/4.jpg", "images/grande/5.jpg"],
      amenities: ["wifi", "parking", "kitchen", "garden", "tv", "ac", "bedding"],
      short: {
        sl: "Večji apartma z dvema spalnicama za 3 do 5 oseb.",
        en: "The larger apartment with two bedrooms for 3 to 5 guests.",
        de: "Das größere Apartment mit zwei Schlafzimmern für 3 bis 5 Personen.",
        it: "L'appartamento più grande con due camere per 3–5 persone."
      },
      description: {
        sl: "Večji apartma nudi dve udobni spalnici za do 5 oseb, kuhinjo z jedilnico, kopalnico in zunanji vrt z vrtnim pohištvom.\n\nMirna lokacija zagotavlja gostu prijeten oddih in odlično izletniško točko za številne pohode v osrčju Julijskih Alp. Obiščite in raziščite Dolino Soče!",
        en: "The larger apartment offers two comfortable bedrooms for up to 5 guests, a kitchen with dining area, a bathroom and an outdoor garden with garden furniture.\n\nThe quiet location ensures a pleasant stay and is an excellent base for numerous hikes in the heart of the Julian Alps. Come and explore the Soča Valley!",
        de: "Das größere Apartment bietet zwei komfortable Schlafzimmer für bis zu 5 Personen, eine Küche mit Essbereich, ein Badezimmer und einen Garten mit Gartenmöbeln.\n\nDie ruhige Lage sorgt für einen angenehmen Aufenthalt und ist ein idealer Ausgangspunkt für zahlreiche Wanderungen im Herzen der Julischen Alpen. Besuchen und entdecken Sie das Soča-Tal!",
        it: "L'appartamento più grande offre due comode camere da letto fino a 5 persone, cucina con zona pranzo, bagno e giardino esterno con mobili da giardino.\n\nLa posizione tranquilla garantisce un soggiorno piacevole ed è un ottimo punto di partenza per numerose escursioni nel cuore delle Alpi Giulie. Venite a scoprire la Valle dell'Isonzo!"
      },
      booked: []
    },
    {
      id: "mali", alias: ["vera"],
      name: { sl: "Mali apartma", en: "Small Apartment", de: "Kleines Apartment", it: "Appartamento piccolo" },
      guests: 2, bedrooms: 1, size: 28, priceFrom: null, minNights: 3,
      images: ["images/mali/1.jpg", "images/mali/2.jpg"],
      amenities: ["wifi", "parking", "kitchen", "garden", "bedding"],
      short: {
        sl: "Manjši apartma z eno spalnico za 1 do 2 osebi.",
        en: "The smaller apartment with one bedroom for 1 to 2 guests.",
        de: "Das kleinere Apartment mit einem Schlafzimmer für 1 bis 2 Personen.",
        it: "L'appartamento più piccolo con una camera per 1–2 persone."
      },
      description: {
        sl: "Manjši apartma ponuja udobno spalnico, kuhinjo z jedilnico, kopalnico in zunanji vrt z vrtnim pohištvom.\n\nMirna lokacija zagotavlja gostu prijeten oddih in odlično izletniško točko za številne pohode v osrčju Julijskih Alp. Obiščite in raziščite Dolino Soče!",
        en: "The smaller apartment offers a comfortable bedroom, a kitchen with dining area, a bathroom and an outdoor garden with garden furniture.\n\nThe quiet location ensures a pleasant stay and is an excellent base for numerous hikes in the heart of the Julian Alps. Come and explore the Soča Valley!",
        de: "Das kleinere Apartment bietet ein komfortables Schlafzimmer, eine Küche mit Essbereich, ein Badezimmer und einen Garten mit Gartenmöbeln.\n\nDie ruhige Lage sorgt für einen angenehmen Aufenthalt und ist ein idealer Ausgangspunkt für zahlreiche Wanderungen im Herzen der Julischen Alpen. Besuchen und entdecken Sie das Soča-Tal!",
        it: "L'appartamento più piccolo offre una comoda camera da letto, cucina con zona pranzo, bagno e giardino esterno con mobili da giardino.\n\nLa posizione tranquilla garantisce un soggiorno piacevole ed è un ottimo punto di partenza per numerose escursioni nel cuore delle Alpi Giulie. Venite a scoprire la Valle dell'Isonzo!"
      },
      booked: []
    }
  ]
};
