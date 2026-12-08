/* =========================================================
   Bober – Kursinhalte Polnisch (für Deutschsprachige)
   Wörter:  [polnisch, deutsch, emoji]
   Sätze:   [polnisch, deutsch]
   ========================================================= */

const COURSE = [
  /* ===================== ABSCHNITT 1 ===================== */
  {
    title: "Abschnitt 1: Grundlagen",
    desc: "Begrüßen, vorstellen, zählen",
    color: "#d7263d",
    icon: "🌱",
    units: [
      {
        id: "greet", title: "Begrüßung", icon: "👋",
        words: [
          ["cześć", "hallo / tschüss", "👋"],
          ["dzień dobry", "guten Tag", "☀️"],
          ["dobry wieczór", "guten Abend", "🌆"],
          ["do widzenia", "auf Wiedersehen", "🚪"],
          ["dobranoc", "gute Nacht", "🌙"],
          ["tak", "ja", "✅"],
          ["nie", "nein", "❌"],
          ["proszę", "bitte", "🙏"],
          ["dziękuję", "danke", "💐"],
          ["przepraszam", "Entschuldigung", "😅"],
          ["na razie", "bis dann", "✌️"],
          ["dobrze", "gut", "👍"]
        ],
        sentences: [
          ["Dzień dobry!", "Guten Tag!"],
          ["Cześć, jak się masz?", "Hallo, wie geht es dir?"],
          ["Dziękuję bardzo.", "Vielen Dank."],
          ["Nie, dziękuję.", "Nein, danke."],
          ["Tak, proszę.", "Ja, bitte."],
          ["Przepraszam, nie rozumiem.", "Entschuldigung, ich verstehe nicht."],
          ["Do widzenia!", "Auf Wiedersehen!"],
          ["Dobranoc, mamo.", "Gute Nacht, Mama."],
          ["Wszystko dobrze.", "Alles gut."],
          ["Na razie!", "Bis dann!"],
          ["Dobry wieczór, panie Janie.", "Guten Abend, Herr Jan."]
        ],
        tip: `
<h3>Formell oder informell?</h3>
<p><b>Cześć</b> benutzt du mit Freunden, Familie und Gleichaltrigen – zur Begrüßung <i>und</i> zum Abschied. Bei Fremden, im Geschäft oder Büro sagst du <b>dzień dobry</b> (tagsüber) oder <b>dobry wieczór</b> (abends).</p>
<h3>Proszę – das Multitalent</h3>
<p><b>Proszę</b> bedeutet „bitte", aber auch „bitte schön" beim Überreichen und „Wie bitte?" (<i>Proszę?</i>).</p>
<div class="ex-line"><b>Proszę.</b> – Bitte (schön).</div>
<div class="ex-line"><b>Dziękuję. – Proszę.</b> – Danke. – Bitte.</div>
<h3>Betonung</h3>
<p>Im Polnischen liegt die Betonung fast immer auf der <b>vorletzten Silbe</b>: dzię-<b>ku</b>-ję, prze-<b>pra</b>-szam, do wi-<b>dze</b>-nia.</p>`
      },
      {
        id: "intro", title: "Sich vorstellen", icon: "🙋",
        words: [
          ["ja", "ich", "🙋"],
          ["ty", "du", "👉"],
          ["on", "er", "👨"],
          ["ona", "sie (Sg.)", "👩"],
          ["my", "wir", "👨‍👩‍👧"],
          ["imię", "Vorname", "🪪"],
          ["jestem", "ich bin", "🧍"],
          ["Niemiec", "Deutscher", "🇩🇪"],
          ["Niemka", "Deutsche", "🇩🇪"],
          ["Polak", "Pole", "🇵🇱"],
          ["Polka", "Polin", "🇵🇱"],
          ["Polska", "Polen", "🗺️"],
          ["Niemcy", "Deutschland", "🗺️"],
          ["po polsku", "auf Polnisch", "💬"]
        ],
        sentences: [
          ["Nazywam się Anna.", "Ich heiße Anna."],
          ["Jak masz na imię?", "Wie heißt du?"],
          ["Mam na imię Tomek.", "Mein Name ist Tomek."],
          ["Jestem z Niemiec.", "Ich bin aus Deutschland."],
          ["Skąd jesteś?", "Woher kommst du?"],
          ["Jestem Niemką.", "Ich bin Deutsche."],
          ["On jest Polakiem.", "Er ist Pole."],
          ["Miło mi cię poznać.", "Freut mich, dich kennenzulernen."],
          ["Ona jest z Polski.", "Sie ist aus Polen."],
          ["Mieszkam w Berlinie.", "Ich wohne in Berlin."],
          ["Mówisz po polsku?", "Sprichst du Polnisch?"],
          ["Mówię trochę po polsku.", "Ich spreche ein bisschen Polnisch."]
        ],
        tip: `
<h3>Das Verb <i>być</i> (sein)</h3>
<table><tr><th>ja</th><td>jestem</td><th>my</th><td>jesteśmy</td></tr>
<tr><th>ty</th><td>jesteś</td><th>wy</th><td>jesteście</td></tr>
<tr><th>on/ona/ono</th><td>jest</td><th>oni/one</th><td>są</td></tr></table>
<p>Das Personalpronomen fällt meist weg, weil die Endung schon zeigt, wer gemeint ist: <b>Jestem</b> Anna. = <i>Ich bin</i> Anna.</p>
<h3>Nationalität mit Instrumental</h3>
<p>Nach <b>być</b> + Substantiv steht der Instrumental (Werkzeugfall):</p>
<div class="ex-line">Polak → Jestem <b>Polakiem</b>. · Niemka → Jestem <b>Niemką</b>.</div>
<p>Aber mit <b>z</b> + Genitiv sagst du, woher du kommst: <b>z Niemiec</b>, <b>z Polski</b>, <b>z Austrii</b>.</p>`
      },
      {
        id: "numbers", title: "Zahlen", icon: "🔢",
        words: [
          ["zero", "null", "0️⃣"],
          ["jeden", "eins", "1️⃣"],
          ["dwa", "zwei", "2️⃣"],
          ["trzy", "drei", "3️⃣"],
          ["cztery", "vier", "4️⃣"],
          ["pięć", "fünf", "5️⃣"],
          ["sześć", "sechs", "6️⃣"],
          ["siedem", "sieben", "7️⃣"],
          ["osiem", "acht", "8️⃣"],
          ["dziewięć", "neun", "9️⃣"],
          ["dziesięć", "zehn", "🔟"],
          ["jedenaście", "elf", "⚽"],
          ["dwanaście", "zwölf", "🕛"],
          ["dwadzieścia", "zwanzig", "💶"],
          ["sto", "hundert", "💯"]
        ],
        sentences: [
          ["Mam dwadzieścia lat.", "Ich bin zwanzig Jahre alt."],
          ["Ile masz lat?", "Wie alt bist du?"],
          ["Ile to kosztuje?", "Wie viel kostet das?"],
          ["To kosztuje pięć złotych.", "Das kostet fünf Zloty."],
          ["Mam jednego brata.", "Ich habe einen Bruder."],
          ["Mam dwie siostry.", "Ich habe zwei Schwestern."],
          ["Mam trzy pytania.", "Ich habe drei Fragen."],
          ["Tu jest dziesięć osób.", "Hier sind zehn Personen."],
          ["Dwa plus dwa to cztery.", "Zwei plus zwei ist vier."]
        ],
        tip: `
<h3>Zahlen und das Hauptwort</h3>
<p>Nach <b>2, 3, 4</b> steht das Nomen im Nominativ Plural, ab <b>5</b> im Genitiv Plural:</p>
<div class="ex-line">dwa <b>koty</b> · trzy <b>koty</b> · pięć <b>kotów</b></div>
<div class="ex-line">dwa <b>złote</b> · pięć <b>złotych</b></div>
<h3>„zwei" hat mehrere Formen</h3>
<p><b>dwa</b> (männlich/sächlich), <b>dwie</b> (weiblich): dwa domy, <b>dwie</b> siostry. Für Kinder und gemischte Gruppen gibt es Sammelzahlen: <b>dwoje</b> dzieci.</p>
<h3>Alter</h3>
<p>Auf Polnisch „hat" man Jahre: <b>Mam</b> dwadzieścia <b>lat</b>. (wörtlich: Ich habe zwanzig Jahre.)</p>`
      },
      {
        id: "family", title: "Familie", icon: "👨‍👩‍👧",
        words: [
          ["rodzina", "Familie", "👨‍👩‍👧‍👦"],
          ["mama", "Mama", "👩"],
          ["tata", "Papa", "👨"],
          ["matka", "Mutter", "🤱"],
          ["ojciec", "Vater", "🧔"],
          ["brat", "Bruder", "👦"],
          ["siostra", "Schwester", "👧"],
          ["syn", "Sohn", "🧒"],
          ["córka", "Tochter", "👧"],
          ["babcia", "Oma", "👵"],
          ["dziadek", "Opa", "👴"],
          ["mąż", "Ehemann", "🤵"],
          ["żona", "Ehefrau", "👰"],
          ["dziecko", "Kind", "👶"],
          ["rodzice", "Eltern", "👫"]
        ],
        sentences: [
          ["To jest moja mama.", "Das ist meine Mama."],
          ["Mój brat ma na imię Piotr.", "Mein Bruder heißt Piotr."],
          ["Mam dwoje dzieci.", "Ich habe zwei Kinder."],
          ["Moja siostra jest studentką.", "Meine Schwester ist Studentin."],
          ["Babcia mieszka w Krakowie.", "Oma wohnt in Krakau."],
          ["Kocham moją rodzinę.", "Ich liebe meine Familie."],
          ["Czy masz rodzeństwo?", "Hast du Geschwister?"],
          ["Mój tata jest lekarzem.", "Mein Papa ist Arzt."],
          ["To jest mój mąż.", "Das ist mein Mann."],
          ["Nasi rodzice są w domu.", "Unsere Eltern sind zu Hause."]
        ],
        tip: `
<h3>Drei Geschlechter</h3>
<p>Wie im Deutschen gibt es männlich, weiblich und sächlich – meist an der Endung erkennbar:</p>
<table><tr><th>männlich</th><td>Konsonant</td><td>brat, syn, dom</td></tr>
<tr><th>weiblich</th><td>-a</td><td>mama, siostra, córka</td></tr>
<tr><th>sächlich</th><td>-o, -e, -ę</td><td>dziecko, imię</td></tr></table>
<p>Ausnahmen: <b>tata</b>, <b>dziadek</b>, <b>mężczyzna</b> sind männlich.</p>
<h3>Mein, dein …</h3>
<table><tr><th></th><th>m</th><th>w</th><th>s</th></tr>
<tr><td>mein</td><td>mój</td><td>moja</td><td>moje</td></tr>
<tr><td>dein</td><td>twój</td><td>twoja</td><td>twoje</td></tr>
<tr><td>unser</td><td>nasz</td><td>nasza</td><td>nasze</td></tr></table>
<p>Es gibt keine Artikel wie „der, die, das" – <b>To jest mama</b> heißt „Das ist die/eine Mama".</p>`
      },
      {
        id: "food", title: "Essen & Trinken", icon: "🍞",
        words: [
          ["chleb", "Brot", "🍞"],
          ["masło", "Butter", "🧈"],
          ["ser", "Käse", "🧀"],
          ["jajko", "Ei", "🥚"],
          ["mleko", "Milch", "🥛"],
          ["woda", "Wasser", "💧"],
          ["kawa", "Kaffee", "☕"],
          ["herbata", "Tee", "🍵"],
          ["sok", "Saft", "🧃"],
          ["jabłko", "Apfel", "🍎"],
          ["zupa", "Suppe", "🍲"],
          ["mięso", "Fleisch", "🥩"],
          ["ziemniak", "Kartoffel", "🥔"],
          ["pierogi", "Piroggen", "🥟"],
          ["piwo", "Bier", "🍺"]
        ],
        sentences: [
          ["Poproszę kawę.", "Einen Kaffee, bitte."],
          ["Jem chleb z masłem.", "Ich esse Brot mit Butter."],
          ["Piję wodę.", "Ich trinke Wasser."],
          ["Lubię pierogi.", "Ich mag Piroggen."],
          ["Czy masz herbatę?", "Hast du Tee?"],
          ["Ta zupa jest bardzo dobra.", "Diese Suppe ist sehr gut."],
          ["Nie jem mięsa.", "Ich esse kein Fleisch."],
          ["Jestem głodny.", "Ich habe Hunger."],
          ["Chce mi się pić.", "Ich habe Durst."],
          ["Smacznego!", "Guten Appetit!"],
          ["Poproszę sok jabłkowy.", "Einen Apfelsaft, bitte."]
        ],
        tip: `
<h3>Der Akkusativ (biernik)</h3>
<p>Nach Verben wie <b>mieć</b> (haben), <b>jeść</b> (essen), <b>pić</b> (trinken), <b>lubić</b> (mögen) steht der Akkusativ. Bei weiblichen Wörtern wird <b>-a</b> zu <b>-ę</b>:</p>
<div class="ex-line">kawa → Poproszę <b>kawę</b>. · woda → Piję <b>wodę</b>.</div>
<p>Sächliche und unbelebte männliche Wörter bleiben gleich: Jem <b>chleb</b>. Piję <b>mleko</b>.</p>
<h3>Verneinung → Genitiv</h3>
<p>Nach <b>nie</b> wechselt das Objekt in den Genitiv:</p>
<div class="ex-line">Jem mięso. → Nie jem <b>mięsa</b>. · Mam kawę. → Nie mam <b>kawy</b>.</div>`
      },
      {
        id: "colors", title: "Farben", icon: "🎨",
        words: [
          ["kolor", "Farbe", "🎨"],
          ["czerwony", "rot", "🟥"],
          ["biały", "weiß", "⬜"],
          ["czarny", "schwarz", "⬛"],
          ["zielony", "grün", "🟩"],
          ["niebieski", "blau", "🟦"],
          ["żółty", "gelb", "🟨"],
          ["pomarańczowy", "orange", "🟧"],
          ["różowy", "rosa", "🌸"],
          ["fioletowy", "lila", "🟪"],
          ["szary", "grau", "🐘"],
          ["brązowy", "braun", "🟫"]
        ],
        sentences: [
          ["Mój samochód jest czerwony.", "Mein Auto ist rot."],
          ["Niebo jest niebieskie.", "Der Himmel ist blau."],
          ["Trawa jest zielona.", "Das Gras ist grün."],
          ["Lubię żółty kolor.", "Ich mag die Farbe Gelb."],
          ["Jaki to kolor?", "Welche Farbe ist das?"],
          ["Mam czarnego kota.", "Ich habe eine schwarze Katze."],
          ["Polska flaga jest biało-czerwona.", "Die polnische Flagge ist weiß-rot."],
          ["Ten dom jest biały.", "Dieses Haus ist weiß."],
          ["Jaki jest twój ulubiony kolor?", "Was ist deine Lieblingsfarbe?"]
        ],
        tip: `
<h3>Adjektive passen sich an</h3>
<p>Adjektive richten sich nach dem Geschlecht des Nomens:</p>
<table><tr><th>männlich</th><td>-y / -i</td><td>czerwon<b>y</b> samochód, niebiesk<b>i</b> dom</td></tr>
<tr><th>weiblich</th><td>-a</td><td>czerwon<b>a</b> kurtka, niebiesk<b>a</b> torba</td></tr>
<tr><th>sächlich</th><td>-e</td><td>czerwon<b>e</b> jabłko, niebiesk<b>ie</b> niebo</td></tr></table>
<p>Nach <b>k</b> und <b>g</b> steht <b>-i</b> statt <b>-y</b>: niebiesk<b>i</b>, drog<b>i</b>.</p>`
      }
    ]
  },

  /* ===================== ABSCHNITT 2 ===================== */
  {
    title: "Abschnitt 2: Alltag",
    desc: "Zuhause, Zeit, Wetter, Körper",
    color: "#2f7fd1",
    icon: "🏡",
    units: [
      {
        id: "animals", title: "Tiere", icon: "🐕",
        words: [
          ["zwierzę", "Tier", "🐾"],
          ["pies", "Hund", "🐕"],
          ["kot", "Katze", "🐈"],
          ["koń", "Pferd", "🐎"],
          ["krowa", "Kuh", "🐄"],
          ["ptak", "Vogel", "🐦"],
          ["mysz", "Maus", "🐭"],
          ["świnia", "Schwein", "🐖"],
          ["kura", "Huhn", "🐔"],
          ["kaczka", "Ente", "🦆"],
          ["królik", "Kaninchen", "🐇"],
          ["niedźwiedź", "Bär", "🐻"],
          ["wilk", "Wolf", "🐺"],
          ["lis", "Fuchs", "🦊"],
          ["żaba", "Frosch", "🐸"]
        ],
        sentences: [
          ["Mam psa.", "Ich habe einen Hund."],
          ["Kot pije mleko.", "Die Katze trinkt Milch."],
          ["Pies jest duży.", "Der Hund ist groß."],
          ["Lubię zwierzęta.", "Ich mag Tiere."],
          ["Koń biega szybko.", "Das Pferd läuft schnell."],
          ["Ptak śpiewa.", "Der Vogel singt."],
          ["W lesie mieszka wilk.", "Im Wald lebt ein Wolf."],
          ["Czy masz kota?", "Hast du eine Katze?"],
          ["Krowa daje mleko.", "Die Kuh gibt Milch."],
          ["Lis jest rudy.", "Der Fuchs ist rot."]
        ],
        tip: `
<h3>Belebte männliche Nomen im Akkusativ</h3>
<p>Männliche Lebewesen bekommen im Akkusativ die Endung <b>-a</b> (wie der Genitiv):</p>
<div class="ex-line">pies → Mam <b>psa</b>. · kot → Mam <b>kota</b>. · brat → Mam <b>brata</b>.</div>
<p>Unbelebte bleiben gleich: Mam <b>dom</b>. Mam <b>samochód</b>.</p>
<p>Beachte: Bei <b>pies</b> fällt das <b>e</b> weg (bewegliches e): pies → psa, psy.</p>`
      },
      {
        id: "home", title: "Zuhause", icon: "🏠",
        words: [
          ["dom", "Haus", "🏠"],
          ["mieszkanie", "Wohnung", "🏢"],
          ["pokój", "Zimmer", "🚪"],
          ["kuchnia", "Küche", "🍳"],
          ["łazienka", "Badezimmer", "🛁"],
          ["sypialnia", "Schlafzimmer", "🛏️"],
          ["okno", "Fenster", "🪟"],
          ["drzwi", "Tür", "🚪"],
          ["stół", "Tisch", "🍽️"],
          ["krzesło", "Stuhl", "🪑"],
          ["łóżko", "Bett", "🛏️"],
          ["szafa", "Schrank", "🗄️"],
          ["lampa", "Lampe", "💡"],
          ["ogród", "Garten", "🌻"]
        ],
        sentences: [
          ["Mieszkam w małym mieszkaniu.", "Ich wohne in einer kleinen Wohnung."],
          ["Kuchnia jest duża.", "Die Küche ist groß."],
          ["Gdzie jest łazienka?", "Wo ist das Badezimmer?"],
          ["Otwórz okno, proszę.", "Öffne bitte das Fenster."],
          ["Na stole jest lampa.", "Auf dem Tisch ist eine Lampe."],
          ["Mój pokój jest jasny.", "Mein Zimmer ist hell."],
          ["Mamy ogród.", "Wir haben einen Garten."],
          ["Kot śpi na łóżku.", "Die Katze schläft auf dem Bett."],
          ["Zamknij drzwi.", "Schließ die Tür."],
          ["Jestem w domu.", "Ich bin zu Hause."]
        ],
        tip: `
<h3>Wo? – Der Lokativ (miejscownik)</h3>
<p>Nach <b>w</b> (in) und <b>na</b> (auf) steht bei Ortsangaben der Lokativ:</p>
<div class="ex-line">stół → na <b>stole</b> · łóżko → na <b>łóżku</b> · Kraków → w <b>Krakowie</b></div>
<div class="ex-line">kuchnia → w <b>kuchni</b> · mieszkanie → w <b>mieszkaniu</b></div>
<h3>Achtung: drzwi</h3>
<p><b>drzwi</b> (Tür) gibt es nur im Plural: Drzwi <b>są</b> otwarte.</p>`
      },
      {
        id: "time", title: "Wochentage & Zeit", icon: "📅",
        words: [
          ["poniedziałek", "Montag", "1️⃣"],
          ["wtorek", "Dienstag", "2️⃣"],
          ["środa", "Mittwoch", "3️⃣"],
          ["czwartek", "Donnerstag", "4️⃣"],
          ["piątek", "Freitag", "5️⃣"],
          ["sobota", "Samstag", "6️⃣"],
          ["niedziela", "Sonntag", "7️⃣"],
          ["dzisiaj", "heute", "📍"],
          ["jutro", "morgen", "➡️"],
          ["wczoraj", "gestern", "⬅️"],
          ["tydzień", "Woche", "🗓️"],
          ["dzień", "Tag", "🌞"],
          ["rano", "morgens", "🌅"],
          ["wieczorem", "abends", "🌃"],
          ["godzina", "Stunde / Uhr", "⏰"]
        ],
        sentences: [
          ["Dzisiaj jest poniedziałek.", "Heute ist Montag."],
          ["Jutro jest sobota.", "Morgen ist Samstag."],
          ["Która jest godzina?", "Wie spät ist es?"],
          ["Jest ósma.", "Es ist acht Uhr."],
          ["W niedzielę odpoczywam.", "Am Sonntag ruhe ich mich aus."],
          ["Do zobaczenia w piątek!", "Bis Freitag!"],
          ["Wczoraj byłem w pracy.", "Gestern war ich bei der Arbeit."],
          ["Pracuję od poniedziałku do piątku.", "Ich arbeite von Montag bis Freitag."],
          ["Rano piję kawę.", "Morgens trinke ich Kaffee."],
          ["Tydzień ma siedem dni.", "Eine Woche hat sieben Tage."]
        ],
        tip: `
<h3>Am Montag, am Dienstag …</h3>
<p>„Am + Wochentag" heißt <b>w</b> + Akkusativ: w poniedział<b>ek</b>, we wtor<b>ek</b>, w środ<b>ę</b>, w czwart<b>ek</b>, w piąt<b>ek</b>, w sobot<b>ę</b>, w niedziel<b>ę</b>.</p>
<p>Vor <b>wtorek</b> wird <b>w</b> zu <b>we</b>, weil es sonst schwer auszusprechen ist.</p>
<h3>Uhrzeit</h3>
<p>Die Uhrzeit wird mit Ordnungszahlen in weiblicher Form angegeben (godzina ist weiblich): <b>pierwsza</b> (1 Uhr), <b>druga</b>, <b>trzecia</b>, <b>czwarta</b>, <b>piąta</b>, <b>szósta</b>, <b>siódma</b>, <b>ósma</b> …</p>
<div class="ex-line">Jest <b>ósma</b>. – Es ist acht. · o <b>ósmej</b> – um acht</div>`
      },
      {
        id: "months", title: "Monate & Datum", icon: "🗓️",
        words: [
          ["styczeń", "Januar", "❄️"],
          ["luty", "Februar", "⛄"],
          ["marzec", "März", "🌱"],
          ["kwiecień", "April", "🌷"],
          ["maj", "Mai", "🌼"],
          ["czerwiec", "Juni", "🍓"],
          ["lipiec", "Juli", "🏖️"],
          ["sierpień", "August", "🌾"],
          ["wrzesień", "September", "🎒"],
          ["październik", "Oktober", "🍂"],
          ["listopad", "November", "🌧️"],
          ["grudzień", "Dezember", "🎄"],
          ["miesiąc", "Monat", "📆"],
          ["rok", "Jahr", "🎆"]
        ],
        sentences: [
          ["Mam urodziny w maju.", "Ich habe im Mai Geburtstag."],
          ["W lipcu jest gorąco.", "Im Juli ist es heiß."],
          ["Grudzień to ostatni miesiąc roku.", "Dezember ist der letzte Monat des Jahres."],
          ["Który dzisiaj jest?", "Der Wievielte ist heute?"],
          ["Dzisiaj jest pierwszy marca.", "Heute ist der erste März."],
          ["Rok ma dwanaście miesięcy.", "Ein Jahr hat zwölf Monate."],
          ["We wrześniu zaczyna się szkoła.", "Im September beginnt die Schule."],
          ["W styczniu pada śnieg.", "Im Januar schneit es."]
        ],
        tip: `
<h3>Monatsnamen</h3>
<p>Die polnischen Monatsnamen stammen nicht aus dem Lateinischen, sondern aus der Natur: <b>listopad</b> = „Blätterfall", <b>kwiecień</b> von <i>kwiat</i> (Blume), <b>lipiec</b> von <i>lipa</i> (Linde).</p>
<h3>Im Januar, im Mai …</h3>
<p>„Im + Monat" = <b>w</b> + Lokativ: w styczni<b>u</b>, w lut<b>ym</b>, w marc<b>u</b>, w kwietni<b>u</b>, w maj<b>u</b>, w czerwc<b>u</b>, w lipc<b>u</b>, w sierpni<b>u</b>, we wrześni<b>u</b>, w październik<b>u</b>, w listopadzi<b>e</b>, w grudni<b>u</b>.</p>
<h3>Datum</h3>
<p>Beim Datum steht der Monat im Genitiv: <b>pierwszy marca</b> (1. März), <b>trzeci maja</b> (3. Mai – polnischer Nationalfeiertag).</p>`
      },
      {
        id: "weather", title: "Wetter", icon: "🌦️",
        words: [
          ["pogoda", "Wetter", "🌤️"],
          ["słońce", "Sonne", "☀️"],
          ["deszcz", "Regen", "🌧️"],
          ["śnieg", "Schnee", "❄️"],
          ["wiatr", "Wind", "💨"],
          ["chmura", "Wolke", "☁️"],
          ["burza", "Gewitter", "⛈️"],
          ["ciepło", "warm", "🌡️"],
          ["zimno", "kalt", "🥶"],
          ["gorąco", "heiß", "🥵"],
          ["wiosna", "Frühling", "🌷"],
          ["lato", "Sommer", "🌞"],
          ["jesień", "Herbst", "🍁"],
          ["zima", "Winter", "☃️"]
        ],
        sentences: [
          ["Jaka jest dzisiaj pogoda?", "Wie ist heute das Wetter?"],
          ["Pada deszcz.", "Es regnet."],
          ["Pada śnieg.", "Es schneit."],
          ["Jest bardzo zimno.", "Es ist sehr kalt."],
          ["Świeci słońce.", "Die Sonne scheint."],
          ["Lubię lato.", "Ich mag den Sommer."],
          ["Zimą jest zimno.", "Im Winter ist es kalt."],
          ["Wieje silny wiatr.", "Es weht ein starker Wind."],
          ["Jutro będzie ciepło.", "Morgen wird es warm."],
          ["Jesienią liście są żółte.", "Im Herbst sind die Blätter gelb."]
        ],
        tip: `
<h3>Unpersönliche Sätze</h3>
<p>Für Temperatur benutzt man <b>jest</b> + Adverb (auf -o): <b>Jest zimno.</b> (Es ist kalt.) · <b>Jest ciepło.</b> (Es ist warm.)</p>
<p>Auch Gefühle drückt man so aus: <b>Jest mi zimno.</b> – Mir ist kalt.</p>
<h3>Jahreszeiten als Zeitangabe</h3>
<p>„Im Sommer/Winter" ist einfach der Instrumental ohne Präposition:</p>
<div class="ex-line">wiosna → <b>wiosną</b> · lato → <b>latem</b> · jesień → <b>jesienią</b> · zima → <b>zimą</b></div>`
      },
      {
        id: "body", title: "Körper & Gesundheit", icon: "🫀",
        words: [
          ["głowa", "Kopf", "🗣️"],
          ["oko", "Auge", "👁️"],
          ["ucho", "Ohr", "👂"],
          ["nos", "Nase", "👃"],
          ["usta", "Mund", "👄"],
          ["ręka", "Hand / Arm", "✋"],
          ["noga", "Bein", "🦵"],
          ["brzuch", "Bauch", "🤰"],
          ["serce", "Herz", "❤️"],
          ["ząb", "Zahn", "🦷"],
          ["plecy", "Rücken", "🔙"],
          ["lekarz", "Arzt", "🧑‍⚕️"],
          ["apteka", "Apotheke", "💊"],
          ["chory", "krank", "🤒"]
        ],
        sentences: [
          ["Boli mnie głowa.", "Ich habe Kopfschmerzen."],
          ["Boli mnie brzuch.", "Ich habe Bauchschmerzen."],
          ["Boli mnie ząb.", "Ich habe Zahnschmerzen."],
          ["Mam niebieskie oczy.", "Ich habe blaue Augen."],
          ["Muszę iść do lekarza.", "Ich muss zum Arzt gehen."],
          ["Gdzie jest apteka?", "Wo ist die Apotheke?"],
          ["Jestem chory.", "Ich bin krank."],
          ["Umyj ręce!", "Wasch dir die Hände!"],
          ["Czuję się dobrze.", "Ich fühle mich gut."],
          ["Mam gorączkę.", "Ich habe Fieber."]
        ],
        tip: `
<h3>Schmerzen ausdrücken</h3>
<p><b>Boli mnie</b> + Körperteil (Nominativ) = „Mir tut … weh":</p>
<div class="ex-line"><b>Boli mnie</b> głowa. · Bolą mnie nogi. (Plural → <b>bolą</b>)</div>
<h3>Unregelmäßige Plurale</h3>
<p><b>oko → oczy</b> (Augen), <b>ucho → uszy</b> (Ohren), <b>ręka → ręce</b> (Hände). <b>usta</b> (Mund) und <b>plecy</b> (Rücken) gibt es nur im Plural.</p>`
      },
      {
        id: "clothes", title: "Kleidung", icon: "👕",
        words: [
          ["koszula", "Hemd", "👔"],
          ["koszulka", "T-Shirt", "👕"],
          ["spodnie", "Hose", "👖"],
          ["sukienka", "Kleid", "👗"],
          ["spódnica", "Rock", "🩱"],
          ["kurtka", "Jacke", "🧥"],
          ["buty", "Schuhe", "👟"],
          ["czapka", "Mütze", "🧢"],
          ["sweter", "Pullover", "🧶"],
          ["skarpetki", "Socken", "🧦"],
          ["szalik", "Schal", "🧣"],
          ["rękawiczki", "Handschuhe", "🧤"]
        ],
        sentences: [
          ["Noszę czarne spodnie.", "Ich trage eine schwarze Hose."],
          ["Ta kurtka jest za mała.", "Diese Jacke ist zu klein."],
          ["Czy mogę to przymierzyć?", "Kann ich das anprobieren?"],
          ["Potrzebuję nowych butów.", "Ich brauche neue Schuhe."],
          ["Ona ma piękną sukienkę.", "Sie hat ein schönes Kleid."],
          ["Załóż czapkę, jest zimno.", "Setz eine Mütze auf, es ist kalt."],
          ["Jaki to rozmiar?", "Welche Größe ist das?"],
          ["Gdzie są moje skarpetki?", "Wo sind meine Socken?"]
        ],
        tip: `
<h3>Nur-Plural-Wörter</h3>
<p><b>spodnie</b> (Hose) ist – wie im Englischen „trousers" – immer Plural: Moje spodnie <b>są</b> czarne.</p>
<h3>Anziehen & tragen</h3>
<table><tr><th>nosić</th><td>tragen (regelmäßig)</td></tr>
<tr><th>założyć / ubrać</th><td>anziehen</td></tr>
<tr><th>zdjąć</th><td>ausziehen</td></tr>
<tr><th>przymierzyć</th><td>anprobieren</td></tr></table>
<p><b>potrzebować</b> (brauchen) verlangt den Genitiv: Potrzebuję <b>nowych butów</b>.</p>`
      }
    ]
  },

  /* ===================== ABSCHNITT 3 ===================== */
  {
    title: "Abschnitt 3: Unterwegs",
    desc: "Einkaufen, Verkehr, Restaurant, Reisen",
    color: "#3aa856",
    icon: "🧳",
    units: [
      {
        id: "shopping", title: "Einkaufen", icon: "🛒",
        words: [
          ["sklep", "Geschäft", "🏪"],
          ["pieniądze", "Geld", "💰"],
          ["cena", "Preis", "🏷️"],
          ["drogi", "teuer", "💎"],
          ["tani", "billig", "🪙"],
          ["kasa", "Kasse", "🧾"],
          ["paragon", "Kassenbon", "🧾"],
          ["reszta", "Wechselgeld", "💱"],
          ["karta", "Karte", "💳"],
          ["gotówka", "Bargeld", "💵"],
          ["torba", "Tasche / Tüte", "🛍️"],
          ["piekarnia", "Bäckerei", "🥐"],
          ["targ", "Markt", "🧺"],
          ["złoty", "Zloty", "🇵🇱"]
        ],
        sentences: [
          ["Ile kosztuje ten chleb?", "Wie viel kostet dieses Brot?"],
          ["To jest za drogie.", "Das ist zu teuer."],
          ["Czy mogę zapłacić kartą?", "Kann ich mit Karte bezahlen?"],
          ["Płacę gotówką.", "Ich zahle bar."],
          ["Poproszę paragon.", "Den Kassenbon, bitte."],
          ["Sklep jest zamknięty.", "Das Geschäft ist geschlossen."],
          ["Szukam piekarni.", "Ich suche eine Bäckerei."],
          ["Poproszę torbę.", "Eine Tüte, bitte."],
          ["Poproszę kilogram jabłek.", "Ein Kilo Äpfel, bitte."],
          ["Czy to wszystko?", "Ist das alles?"]
        ],
        tip: `
<h3>Poproszę – die Zauberformel</h3>
<p>Mit <b>Poproszę</b> + Akkusativ bestellst und kaufst du höflich alles: <b>Poproszę</b> chleb / kawę / bilet.</p>
<h3>Mengen + Genitiv</h3>
<p>Nach Mengenangaben steht der Genitiv:</p>
<div class="ex-line">kilogram <b>jabłek</b> · butelka <b>wody</b> · trochę <b>sera</b> · dużo <b>pieniędzy</b></div>
<h3>Bezahlen</h3>
<p>Womit man bezahlt, steht im Instrumental: płacić <b>kartą</b>, <b>gotówką</b>.</p>`
      },
      {
        id: "city", title: "Stadt & Verkehr", icon: "🚋",
        words: [
          ["ulica", "Straße", "🛣️"],
          ["dworzec", "Bahnhof", "🚉"],
          ["lotnisko", "Flughafen", "✈️"],
          ["przystanek", "Haltestelle", "🚏"],
          ["autobus", "Bus", "🚌"],
          ["tramwaj", "Straßenbahn", "🚋"],
          ["pociąg", "Zug", "🚆"],
          ["samochód", "Auto", "🚗"],
          ["bilet", "Fahrkarte", "🎫"],
          ["prosto", "geradeaus", "⬆️"],
          ["w lewo", "nach links", "⬅️"],
          ["w prawo", "nach rechts", "➡️"],
          ["daleko", "weit", "🔭"],
          ["blisko", "nah", "📍"],
          ["most", "Brücke", "🌉"]
        ],
        sentences: [
          ["Gdzie jest dworzec?", "Wo ist der Bahnhof?"],
          ["Proszę iść prosto.", "Gehen Sie bitte geradeaus."],
          ["Skręć w lewo.", "Bieg links ab."],
          ["Czy to daleko?", "Ist das weit?"],
          ["Hotel jest blisko.", "Das Hotel ist in der Nähe."],
          ["Jadę autobusem.", "Ich fahre mit dem Bus."],
          ["Kiedy odjeżdża pociąg?", "Wann fährt der Zug ab?"],
          ["Poproszę bilet do Warszawy.", "Eine Fahrkarte nach Warschau, bitte."],
          ["Zgubiłem się.", "Ich habe mich verlaufen."],
          ["Gdzie jest przystanek tramwajowy?", "Wo ist die Straßenbahnhaltestelle?"]
        ],
        tip: `
<h3>Gehen oder fahren?</h3>
<p>Polnisch unterscheidet streng: <b>iść</b> (zu Fuß gehen) und <b>jechać</b> (mit einem Fahrzeug fahren).</p>
<div class="ex-line"><b>Idę</b> do sklepu. – Ich gehe (zu Fuß) zum Laden.</div>
<div class="ex-line"><b>Jadę</b> do Krakowa. – Ich fahre nach Krakau.</div>
<h3>Verkehrsmittel = Instrumental</h3>
<p>jechać <b>autobusem</b>, <b>tramwajem</b>, <b>pociągiem</b>, <b>samochodem</b>.</p>
<h3>Wohin? = do + Genitiv</h3>
<p>do Warszaw<b>y</b>, do dworc<b>a</b>, do dom<b>u</b>.</p>`
      },
      {
        id: "restaurant", title: "Im Restaurant", icon: "🍽️",
        words: [
          ["restauracja", "Restaurant", "🍽️"],
          ["kelner", "Kellner", "🤵"],
          ["menu", "Speisekarte", "📜"],
          ["stolik", "Tisch (Restaurant)", "🪑"],
          ["śniadanie", "Frühstück", "🥞"],
          ["obiad", "Mittagessen", "🍝"],
          ["kolacja", "Abendessen", "🍷"],
          ["deser", "Nachtisch", "🍰"],
          ["sałatka", "Salat", "🥗"],
          ["sól", "Salz", "🧂"],
          ["widelec", "Gabel", "🍴"],
          ["nóż", "Messer", "🔪"],
          ["łyżka", "Löffel", "🥄"],
          ["rachunek", "Rechnung", "🧾"],
          ["lody", "Eis", "🍨"]
        ],
        sentences: [
          ["Poproszę stolik dla dwóch osób.", "Einen Tisch für zwei Personen, bitte."],
          ["Poproszę menu.", "Die Speisekarte, bitte."],
          ["Co pan poleca?", "Was empfehlen Sie?"],
          ["Jestem wegetarianinem.", "Ich bin Vegetarier."],
          ["Było pyszne!", "Es war lecker!"],
          ["Czy mogę prosić o wodę?", "Kann ich bitte Wasser bekommen?"],
          ["Zapłacimy osobno.", "Wir zahlen getrennt."],
          ["Na deser poproszę lody.", "Zum Nachtisch nehme ich ein Eis."],
          ["Poproszę rachunek.", "Die Rechnung, bitte."],
          ["Czy to jest ostre?", "Ist das scharf?"]
        ],
        tip: `
<h3>Höfliche Anrede: pan / pani</h3>
<p>Statt „Sie" sagt man <b>pan</b> (zu einem Mann) oder <b>pani</b> (zu einer Frau) und benutzt das Verb in der 3. Person:</p>
<div class="ex-line">Co <b>pan poleca</b>? – Was empfehlen Sie? (zu einem Mann)</div>
<div class="ex-line">Czy <b>pani ma</b> stolik? – Haben Sie einen Tisch? (zu einer Frau)</div>
<p>Gegenüber Gruppen: <b>państwo</b> (Damen und Herren).</p>
<h3>Mahlzeiten</h3>
<p><b>śniadanie</b> (Frühstück), <b>obiad</b> (warme Hauptmahlzeit, oft am Nachmittag!), <b>kolacja</b> (Abendessen).</p>`
      },
      {
        id: "travel", title: "Reisen & Hotel", icon: "🧳",
        words: [
          ["hotel", "Hotel", "🏨"],
          ["rezerwacja", "Reservierung", "📋"],
          ["paszport", "Reisepass", "🛂"],
          ["walizka", "Koffer", "🧳"],
          ["wakacje", "Ferien / Urlaub", "🏝️"],
          ["klucz", "Schlüssel", "🔑"],
          ["recepcja", "Rezeption", "🛎️"],
          ["wycieczka", "Ausflug", "🚌"],
          ["turysta", "Tourist", "📸"],
          ["noc", "Nacht", "🌃"],
          ["mapa", "Landkarte", "🗺️"],
          ["granica", "Grenze", "🚧"],
          ["zwiedzać", "besichtigen", "🏰"]
        ],
        sentences: [
          ["Mam rezerwację.", "Ich habe eine Reservierung."],
          ["Czy jest wolny pokój?", "Gibt es ein freies Zimmer?"],
          ["Na ile nocy?", "Für wie viele Nächte?"],
          ["Gdzie jest mój klucz?", "Wo ist mein Schlüssel?"],
          ["Jadę na wakacje do Polski.", "Ich fahre in den Urlaub nach Polen."],
          ["Zwiedzamy Gdańsk.", "Wir besichtigen Danzig."],
          ["Czy śniadanie jest wliczone w cenę?", "Ist das Frühstück im Preis inbegriffen?"],
          ["Zgubiłem paszport.", "Ich habe meinen Pass verloren."],
          ["O której jest wymeldowanie?", "Wann ist der Check-out?"]
        ],
        tip: `
<h3>Polnische Städtenamen</h3>
<table><tr><th>Warszawa</th><td>Warschau</td><th>Kraków</th><td>Krakau</td></tr>
<tr><th>Gdańsk</th><td>Danzig</td><th>Wrocław</th><td>Breslau</td></tr>
<tr><th>Poznań</th><td>Posen</td><th>Szczecin</th><td>Stettin</td></tr></table>
<h3>Ja (m) und ja (w) in der Vergangenheit</h3>
<p>In der Vergangenheit zeigt das Verb das Geschlecht des Sprechers: zgubi<b>łem</b> (Mann) – zgubi<b>łam</b> (Frau). Mehr dazu in der Einheit „Vergangenheit".</p>`
      },
      {
        id: "nature", title: "Natur", icon: "🌲",
        words: [
          ["las", "Wald", "🌲"],
          ["drzewo", "Baum", "🌳"],
          ["kwiat", "Blume", "🌸"],
          ["rzeka", "Fluss", "🏞️"],
          ["jezioro", "See", "💧"],
          ["góra", "Berg", "⛰️"],
          ["morze", "Meer", "🌊"],
          ["plaża", "Strand", "🏖️"],
          ["wyspa", "Insel", "🏝️"],
          ["niebo", "Himmel", "🌌"],
          ["gwiazda", "Stern", "⭐"],
          ["księżyc", "Mond", "🌙"],
          ["kamień", "Stein", "🪨"],
          ["pole", "Feld", "🌾"]
        ],
        sentences: [
          ["Idziemy do lasu.", "Wir gehen in den Wald."],
          ["Nad jeziorem jest cicho.", "Am See ist es ruhig."],
          ["Wisła to najdłuższa rzeka w Polsce.", "Die Weichsel ist der längste Fluss in Polen."],
          ["W Tatrach są wysokie góry.", "In der Tatra gibt es hohe Berge."],
          ["Na niebie świecą gwiazdy.", "Am Himmel leuchten die Sterne."],
          ["Ten kwiat pięknie pachnie.", "Diese Blume duftet schön."],
          ["Morze Bałtyckie jest zimne.", "Die Ostsee ist kalt."],
          ["Dzieci bawią się na plaży.", "Die Kinder spielen am Strand."]
        ],
        tip: `
<h3>nad = an (Gewässern)</h3>
<p>Wenn man an einem Gewässer ist, sagt man <b>nad</b> + Instrumental: <b>nad morzem</b> (am Meer), <b>nad jeziorem</b> (am See), <b>nad rzeką</b> (am Fluss).</p>
<p>Wohin? <b>nad</b> + Akkusativ: Jedziemy <b>nad morze</b>.</p>
<h3>w górach</h3>
<p>In den Bergen: <b>w górach</b> · In die Berge: <b>w góry</b>.</p>`
      },
      {
        id: "free", title: "Freizeit", icon: "⚽",
        words: [
          ["muzyka", "Musik", "🎵"],
          ["film", "Film", "🎬"],
          ["kino", "Kino", "🍿"],
          ["piłka nożna", "Fußball", "⚽"],
          ["gra", "Spiel", "🎲"],
          ["taniec", "Tanz", "💃"],
          ["gitara", "Gitarre", "🎸"],
          ["rower", "Fahrrad", "🚲"],
          ["basen", "Schwimmbad", "🏊"],
          ["spacer", "Spaziergang", "🚶"],
          ["zdjęcie", "Foto", "📷"],
          ["weekend", "Wochenende", "🛋️"],
          ["hobby", "Hobby", "🎯"]
        ],
        sentences: [
          ["Lubię słuchać muzyki.", "Ich höre gern Musik."],
          ["Gram w piłkę nożną.", "Ich spiele Fußball."],
          ["W weekend jeżdżę na rowerze.", "Am Wochenende fahre ich Fahrrad."],
          ["Idziemy na spacer?", "Gehen wir spazieren?"],
          ["Latem jedziemy nad morze.", "Im Sommer fahren wir ans Meer."],
          ["Gram na gitarze.", "Ich spiele Gitarre."],
          ["Jakie masz hobby?", "Was für Hobbys hast du?"],
          ["Oglądamy film.", "Wir schauen einen Film."],
          ["Chodzę na basen.", "Ich gehe ins Schwimmbad."],
          ["Robię dużo zdjęć.", "Ich mache viele Fotos."]
        ],
        tip: `
<h3>Spielen: grać w / grać na</h3>
<div class="ex-line">Ein Spiel/Sport: <b>grać w</b> + Akkusativ → grać <b>w piłkę</b>, <b>w szachy</b>, <b>w tenisa</b></div>
<div class="ex-line">Ein Instrument: <b>grać na</b> + Lokativ → grać <b>na gitarze</b>, <b>na pianinie</b></div>
<h3>Gern tun: lubić + Infinitiv</h3>
<p>Lubię <b>czytać</b>. – Ich lese gern. · Lubię <b>słuchać</b> muzyki. (słuchać verlangt den Genitiv!)</p>`
      }
    ]
  },

  /* ===================== ABSCHNITT 4 ===================== */
  {
    title: "Abschnitt 4: Sprache vertiefen",
    desc: "Verben, Zeiten, Gefühle, Kultur",
    color: "#8b5cf6",
    icon: "🚀",
    units: [
      {
        id: "verbs", title: "Wichtige Verben", icon: "🏃",
        words: [
          ["robić", "machen", "🛠️"],
          ["iść", "gehen", "🚶"],
          ["jechać", "fahren", "🚗"],
          ["mieć", "haben", "🤲"],
          ["chcieć", "wollen", "🙏"],
          ["móc", "können", "💪"],
          ["wiedzieć", "wissen", "🧠"],
          ["mówić", "sprechen", "🗣️"],
          ["czytać", "lesen", "📖"],
          ["pisać", "schreiben", "✍️"],
          ["spać", "schlafen", "😴"],
          ["pracować", "arbeiten", "💼"],
          ["uczyć się", "lernen", "📚"],
          ["gotować", "kochen", "🍳"],
          ["rozumieć", "verstehen", "💡"]
        ],
        sentences: [
          ["Co robisz?", "Was machst du?"],
          ["Czytam książkę.", "Ich lese ein Buch."],
          ["Piszę list.", "Ich schreibe einen Brief."],
          ["Uczę się polskiego.", "Ich lerne Polnisch."],
          ["Ona gotuje obiad.", "Sie kocht das Mittagessen."],
          ["Chcę spać.", "Ich will schlafen."],
          ["Nie wiem.", "Ich weiß nicht."],
          ["Możesz mi pomóc?", "Kannst du mir helfen?"],
          ["Idziemy do kina.", "Wir gehen ins Kino."],
          ["Oni pracują w biurze.", "Sie arbeiten im Büro."],
          ["Rozumiesz mnie?", "Verstehst du mich?"]
        ],
        tip: `
<h3>Drei Konjugationsmuster</h3>
<table><tr><th></th><th>-am / -asz</th><th>-ę / -esz</th><th>-ę / -isz</th></tr>
<tr><td>Infinitiv</td><td>czytać</td><td>pisać</td><td>mówić</td></tr>
<tr><td>ja</td><td>czyt<b>am</b></td><td>pisz<b>ę</b></td><td>mówi<b>ę</b></td></tr>
<tr><td>ty</td><td>czyt<b>asz</b></td><td>pisz<b>esz</b></td><td>mówi<b>sz</b></td></tr>
<tr><td>on/ona</td><td>czyt<b>a</b></td><td>pisz<b>e</b></td><td>mówi</td></tr>
<tr><td>my</td><td>czyt<b>amy</b></td><td>pisz<b>emy</b></td><td>mówi<b>my</b></td></tr>
<tr><td>wy</td><td>czyt<b>acie</b></td><td>pisz<b>ecie</b></td><td>mówi<b>cie</b></td></tr>
<tr><td>oni</td><td>czyt<b>ają</b></td><td>pisz<b>ą</b></td><td>mówi<b>ą</b></td></tr></table>
<h3>Verben auf -ować</h3>
<p><b>-ować</b> wird zu <b>-uję</b>: prac<b>ować</b> → prac<b>uję</b>, prac<b>ujesz</b> … gotować → got<b>uję</b>.</p>
<h3>Reflexives się</h3>
<p><b>uczyć się</b> (lernen), <b>nazywać się</b> (heißen) – das <b>się</b> steht meist nach dem ersten betonten Wort: Uczę <b>się</b> polskiego.</p>`
      },
      {
        id: "work", title: "Arbeit & Schule", icon: "💼",
        words: [
          ["praca", "Arbeit", "💼"],
          ["biuro", "Büro", "🏢"],
          ["szef", "Chef", "👔"],
          ["kolega", "Kollege / Freund", "🤝"],
          ["szkoła", "Schule", "🏫"],
          ["nauczyciel", "Lehrer", "🧑‍🏫"],
          ["uczeń", "Schüler", "🧑‍🎓"],
          ["uniwersytet", "Universität", "🎓"],
          ["zadanie", "Aufgabe", "📝"],
          ["spotkanie", "Treffen / Meeting", "📅"],
          ["komputer", "Computer", "💻"],
          ["książka", "Buch", "📚"],
          ["długopis", "Kugelschreiber", "🖊️"],
          ["zeszyt", "Heft", "📓"]
        ],
        sentences: [
          ["Gdzie pracujesz?", "Wo arbeitest du?"],
          ["Pracuję jako inżynier.", "Ich arbeite als Ingenieur."],
          ["Mam dzisiaj spotkanie.", "Ich habe heute ein Meeting."],
          ["Mój szef jest miły.", "Mein Chef ist nett."],
          ["Studiuję medycynę.", "Ich studiere Medizin."],
          ["Nauczyciel czyta książkę.", "Der Lehrer liest ein Buch."],
          ["Mam dużo pracy.", "Ich habe viel Arbeit."],
          ["Lekcja zaczyna się o ósmej.", "Der Unterricht beginnt um acht."],
          ["Czy masz długopis?", "Hast du einen Kugelschreiber?"],
          ["Jutro mam egzamin.", "Morgen habe ich eine Prüfung."]
        ],
        tip: `
<h3>Berufe – männlich und weiblich</h3>
<table><tr><th>männlich</th><th>weiblich</th></tr>
<tr><td>nauczyciel</td><td>nauczyciel<b>ka</b></td></tr>
<tr><td>student</td><td>student<b>ka</b></td></tr>
<tr><td>lekarz</td><td>lekar<b>ka</b></td></tr>
<tr><td>kelner</td><td>kelner<b>ka</b></td></tr></table>
<h3>Ich bin … von Beruf</h3>
<p>Wieder mit Instrumental: Jestem <b>nauczycielem</b>. · Jestem <b>lekarką</b>. Oder: Pracuję <b>jako</b> inżynier.</p>`
      },
      {
        id: "questions", title: "Fragen stellen", icon: "❓",
        words: [
          ["co", "was", "❓"],
          ["kto", "wer", "🧑"],
          ["gdzie", "wo", "📍"],
          ["kiedy", "wann", "⏰"],
          ["dlaczego", "warum", "🤔"],
          ["jak", "wie", "🔧"],
          ["ile", "wie viel", "🔢"],
          ["który", "welcher", "☝️"],
          ["czyj", "wessen", "🏷️"],
          ["skąd", "woher", "🛬"],
          ["dokąd", "wohin", "🛫"],
          ["czy", "ob (Fragepartikel)", "❔"]
        ],
        sentences: [
          ["Kto to jest?", "Wer ist das?"],
          ["Co to jest?", "Was ist das?"],
          ["Gdzie mieszkasz?", "Wo wohnst du?"],
          ["Kiedy przyjdziesz?", "Wann kommst du?"],
          ["Dlaczego nie?", "Warum nicht?"],
          ["Jak to powiedzieć po polsku?", "Wie sagt man das auf Polnisch?"],
          ["Dokąd idziesz?", "Wohin gehst du?"],
          ["Czyj to jest telefon?", "Wessen Telefon ist das?"],
          ["Który autobus jedzie do centrum?", "Welcher Bus fährt ins Zentrum?"],
          ["Czy możesz powtórzyć?", "Kannst du das wiederholen?"]
        ],
        tip: `
<h3>Ja-/Nein-Fragen mit czy</h3>
<p>Ja/Nein-Fragen beginnen oft mit <b>czy</b> – die Wortstellung bleibt wie im Aussagesatz:</p>
<div class="ex-line">Masz kota. → <b>Czy</b> masz kota? – Hast du eine Katze?</div>
<p>Umgangssprachlich reicht auch die Satzmelodie: Masz kota?</p>
<h3>Fragewörter mit Endungen</h3>
<p><b>który / która / które</b> und <b>czyj / czyja / czyje</b> passen sich wie Adjektive an: <b>Która</b> godzina? <b>Czyja</b> to torba?</p>`
      },
      {
        id: "feelings", title: "Gefühle & Eigenschaften", icon: "😊",
        words: [
          ["duży", "groß", "🐘"],
          ["mały", "klein", "🐁"],
          ["dobry", "gut", "👍"],
          ["zły", "schlecht / böse", "👎"],
          ["nowy", "neu", "✨"],
          ["stary", "alt", "🏚️"],
          ["młody", "jung", "🧒"],
          ["ładny", "hübsch", "🌹"],
          ["szczęśliwy", "glücklich", "😊"],
          ["smutny", "traurig", "😢"],
          ["zmęczony", "müde", "😩"],
          ["łatwy", "leicht", "🪶"],
          ["trudny", "schwierig", "🧗"],
          ["szybki", "schnell", "🐆"],
          ["wolny", "langsam / frei", "🐢"]
        ],
        sentences: [
          ["Jestem zmęczony.", "Ich bin müde."],
          ["Ona jest szczęśliwa.", "Sie ist glücklich."],
          ["To jest trudne.", "Das ist schwierig."],
          ["Polski nie jest łatwy.", "Polnisch ist nicht leicht."],
          ["Mamy nowy samochód.", "Wir haben ein neues Auto."],
          ["Dlaczego jesteś smutny?", "Warum bist du traurig?"],
          ["To był dobry dzień.", "Das war ein guter Tag."],
          ["Mój dziadek jest stary.", "Mein Opa ist alt."],
          ["Ten pociąg jest bardzo szybki.", "Dieser Zug ist sehr schnell."],
          ["Czy to miejsce jest wolne?", "Ist dieser Platz frei?"]
        ],
        tip: `
<h3>Steigerung</h3>
<table><tr><th>Grundform</th><th>Komparativ</th><th>Superlativ</th></tr>
<tr><td>nowy</td><td>now<b>szy</b></td><td><b>naj</b>nowszy</td></tr>
<tr><td>łatwy</td><td>łatwi<b>ejszy</b></td><td><b>naj</b>łatwiejszy</td></tr>
<tr><td>dobry</td><td><b>lepszy</b></td><td><b>najlepszy</b></td></tr>
<tr><td>zły</td><td><b>gorszy</b></td><td><b>najgorszy</b></td></tr>
<tr><td>duży</td><td><b>większy</b></td><td><b>największy</b></td></tr>
<tr><td>mały</td><td><b>mniejszy</b></td><td><b>najmniejszy</b></td></tr></table>
<p>„als" heißt <b>niż</b>: Kraków jest starszy <b>niż</b> Warszawa.</p>`
      },
      {
        id: "past", title: "Vergangenheit", icon: "⏮️",
        words: [
          ["byłem", "ich war (m)", "🧍‍♂️"],
          ["byłam", "ich war (w)", "🧍‍♀️"],
          ["byliśmy", "wir waren", "👥"],
          ["miałem", "ich hatte (m)", "🤲"],
          ["poszedłem", "ich ging (m)", "🚶‍♂️"],
          ["poszłam", "ich ging (w)", "🚶‍♀️"],
          ["kupiłem", "ich kaufte (m)", "🛍️"],
          ["widziałam", "ich sah (w)", "👀"],
          ["zjadłem", "ich aß auf (m)", "🍽️"],
          ["spotkałem", "ich traf (m)", "🤝"],
          ["rok temu", "vor einem Jahr", "⏳"],
          ["dawno", "vor langer Zeit", "📜"]
        ],
        sentences: [
          ["Wczoraj byłam w kinie.", "Gestern war ich im Kino."],
          ["Kupiłem nowy telefon.", "Ich habe ein neues Handy gekauft."],
          ["Co robiłeś w weekend?", "Was hast du am Wochenende gemacht?"],
          ["Widziałam ten film.", "Ich habe diesen Film gesehen."],
          ["Pojechaliśmy do Krakowa.", "Wir sind nach Krakau gefahren."],
          ["Zjadłem już śniadanie.", "Ich habe schon gefrühstückt."],
          ["Spotkałem starego przyjaciela.", "Ich habe einen alten Freund getroffen."],
          ["Byliśmy nad morzem.", "Wir waren am Meer."],
          ["Rok temu mieszkałem w Polsce.", "Vor einem Jahr habe ich in Polen gewohnt."],
          ["Gdzie byłeś?", "Wo warst du?"]
        ],
        tip: `
<h3>Bildung der Vergangenheit</h3>
<p>Infinitiv ohne <b>-ć</b> + <b>-ł</b> + Personalendung. Die Form hängt vom Geschlecht ab!</p>
<table><tr><th></th><th>männlich</th><th>weiblich</th></tr>
<tr><td>ja</td><td>był<b>em</b></td><td>był<b>am</b></td></tr>
<tr><td>ty</td><td>był<b>eś</b></td><td>był<b>aś</b></td></tr>
<tr><td>on / ona</td><td>był</td><td>był<b>a</b></td></tr>
<tr><td>my</td><td>byli<b>śmy</b></td><td>był<b>yśmy</b></td></tr>
<tr><td>wy</td><td>byli<b>ście</b></td><td>był<b>yście</b></td></tr>
<tr><td>oni / one</td><td>byli</td><td>był<b>y</b></td></tr></table>
<p>Die Form <b>-li</b> wird benutzt, sobald mindestens ein Mann in der Gruppe ist.</p>
<h3>Aspekt: perfektiv & imperfektiv</h3>
<p>Fast jedes Verb gibt es doppelt: <b>robić</b> (tun, Vorgang) – <b>zrobić</b> (erledigen, abgeschlossen). <i>Czytałem książkę</i> = ich las (habe gelesen, vielleicht nicht fertig) · <i>Przeczytałem książkę</i> = ich habe das Buch ausgelesen.</p>`
      },
      {
        id: "future", title: "Zukunft & Pläne", icon: "⏭️",
        words: [
          ["będę", "ich werde (sein)", "🔮"],
          ["będziesz", "du wirst (sein)", "👉"],
          ["zrobię", "ich werde erledigen", "✅"],
          ["pojadę", "ich werde fahren", "🚗"],
          ["zadzwonię", "ich rufe an", "📞"],
          ["przyjdę", "ich komme (vorbei)", "🚪"],
          ["wkrótce", "bald", "⏱️"],
          ["kiedyś", "irgendwann", "🌈"],
          ["pojutrze", "übermorgen", "📆"],
          ["plan", "Plan", "🗺️"],
          ["za tydzień", "in einer Woche", "🗓️"],
          ["w przyszłym roku", "nächstes Jahr", "🎆"]
        ],
        sentences: [
          ["Jutro będę w domu.", "Morgen werde ich zu Hause sein."],
          ["Zadzwonię do ciebie.", "Ich rufe dich an."],
          ["Za tydzień pojadę do Polski.", "In einer Woche fahre ich nach Polen."],
          ["Będę się uczyć polskiego.", "Ich werde Polnisch lernen."],
          ["Co będziesz robić w sobotę?", "Was wirst du am Samstag machen?"],
          ["Zobaczymy się wkrótce.", "Wir sehen uns bald."],
          ["W przyszłym roku chcę kupić dom.", "Nächstes Jahr will ich ein Haus kaufen."],
          ["Przyjdę o szóstej.", "Ich komme um sechs."],
          ["Jakie masz plany na weekend?", "Was hast du am Wochenende vor?"]
        ],
        tip: `
<h3>Zwei Wege in die Zukunft</h3>
<p><b>1. Imperfektive Verben:</b> <b>być</b> (Zukunft) + Infinitiv:</p>
<div class="ex-line"><b>Będę</b> czytać. – Ich werde lesen (Vorgang).</div>
<table><tr><th>ja</th><td>będę</td><th>my</th><td>będziemy</td></tr>
<tr><th>ty</th><td>będziesz</td><th>wy</th><td>będziecie</td></tr>
<tr><th>on/ona</th><td>będzie</td><th>oni</th><td>będą</td></tr></table>
<p><b>2. Perfektive Verben:</b> Die Präsensform bedeutet Zukunft!</p>
<div class="ex-line"><b>Zrobię</b> to. – Ich werde das erledigen. · <b>Zadzwonię</b>. – Ich rufe (gleich) an.</div>`
      },
      {
        id: "phone", title: "Telefon & Internet", icon: "📱",
        words: [
          ["telefon", "Telefon", "☎️"],
          ["komórka", "Handy", "📱"],
          ["wiadomość", "Nachricht", "💬"],
          ["internet", "Internet", "🌐"],
          ["e-mail", "E-Mail", "📧"],
          ["hasło", "Passwort", "🔑"],
          ["strona", "Webseite / Seite", "🖥️"],
          ["aplikacja", "App", "📲"],
          ["ekran", "Bildschirm", "🖥️"],
          ["ładowarka", "Ladegerät", "🔌"],
          ["bateria", "Akku", "🔋"],
          ["numer", "Nummer", "#️⃣"],
          ["dzwonić", "anrufen", "📞"]
        ],
        sentences: [
          ["Zadzwoń do mnie.", "Ruf mich an."],
          ["Wyślę ci wiadomość.", "Ich schicke dir eine Nachricht."],
          ["Jaki masz numer telefonu?", "Wie ist deine Telefonnummer?"],
          ["Bateria jest rozładowana.", "Der Akku ist leer."],
          ["Nie ma internetu.", "Es gibt kein Internet."],
          ["Jakie jest hasło do Wi-Fi?", "Wie lautet das WLAN-Passwort?"],
          ["Czy mogę naładować telefon?", "Kann ich mein Handy aufladen?"],
          ["Halo, kto mówi?", "Hallo, wer spricht da?"],
          ["Napisz do mnie e-mail.", "Schreib mir eine E-Mail."]
        ],
        tip: `
<h3>Nie ma – es gibt nicht</h3>
<p><b>Jest</b> (es gibt) wird verneint zu <b>nie ma</b> + Genitiv:</p>
<div class="ex-line">Jest internet. → <b>Nie ma</b> internet<b>u</b>.</div>
<div class="ex-line">Jest kawa. → <b>Nie ma</b> kaw<b>y</b>.</div>
<h3>Imperativ</h3>
<p>Aufforderungen an „du": <b>Zadzwoń!</b> (Ruf an!) · <b>Napisz!</b> (Schreib!) · <b>Chodź!</b> (Komm!)</p>
<p>Höflicher wird es mit <b>proszę</b> + Infinitiv: <b>Proszę zadzwonić</b>. – Bitte rufen Sie an.</p>`
      },
      {
        id: "culture", title: "Feste & Kultur", icon: "🎄",
        words: [
          ["święta", "Feiertage", "🎉"],
          ["Boże Narodzenie", "Weihnachten", "🎄"],
          ["Wigilia", "Heiligabend", "🕯️"],
          ["Wielkanoc", "Ostern", "🐣"],
          ["pisanka", "Osterei", "🥚"],
          ["prezent", "Geschenk", "🎁"],
          ["urodziny", "Geburtstag", "🎂"],
          ["choinka", "Weihnachtsbaum", "🌲"],
          ["życzenia", "Glückwünsche", "💌"],
          ["impreza", "Party", "🥳"],
          ["tort", "Torte", "🍰"],
          ["Nowy Rok", "Neujahr", "🎆"],
          ["opłatek", "Oblate", "⚪"]
        ],
        sentences: [
          ["Wesołych Świąt!", "Frohe Weihnachten!"],
          ["Wszystkiego najlepszego!", "Alles Gute!"],
          ["Sto lat!", "Hoch soll er leben!"],
          ["Szczęśliwego Nowego Roku!", "Frohes neues Jahr!"],
          ["W Wigilię jemy barszcz.", "An Heiligabend essen wir Rote-Bete-Suppe."],
          ["Dostałem piękny prezent.", "Ich habe ein schönes Geschenk bekommen."],
          ["Zapraszam cię na urodziny.", "Ich lade dich zum Geburtstag ein."],
          ["Ubieramy choinkę.", "Wir schmücken den Weihnachtsbaum."],
          ["Wesołych Świąt Wielkanocnych!", "Frohe Ostern!"],
          ["Na zdrowie!", "Prost!"]
        ],
        tip: `
<h3>Wigilia</h3>
<p>Am Heiligabend (<b>Wigilia</b>) beginnt das Essen, wenn der erste Stern am Himmel erscheint. Man teilt die <b>opłatek</b> (Oblate) und wünscht sich alles Gute. Traditionell gibt es <b>12 Gerichte</b> ohne Fleisch, z. B. <b>barszcz</b> mit <i>uszka</i>, Karpfen und Piroggen. Ein Gedeck bleibt frei für einen unerwarteten Gast.</p>
<h3>Glückwünsche im Genitiv</h3>
<p>Wünsche stehen im Genitiv, weil eigentlich <i>życzę</i> (ich wünsche) davor steht:</p>
<div class="ex-line">(Życzę) <b>Wesołych Świąt</b> · <b>Wszystkiego najlepszego</b> · <b>Szczęśliwego Nowego Roku</b></div>
<h3>Sto lat!</h3>
<p>Das polnische Geburtstagslied wünscht „hundert Jahre" – <b>Sto lat!</b> ruft man auch beim Anstoßen.</p>`
      }
    ]
  }
];

/* ---------- Aussprache / Alphabet ---------- */
const ALPHABET = [
  ["a", "wie deutsches „a“ in Mann", "mama", "Mama"],
  ["ą", "nasales „o“ (wie frz. „bon“)", "są", "sie sind"],
  ["c", "wie deutsches „z“ (ts)", "noc", "Nacht"],
  ["ć / ci", "weiches „tsch“", "ciocia", "Tante"],
  ["ch / h", "wie „ch“ in „Bach“", "chleb", "Brot"],
  ["cz", "hartes „tsch“", "czas", "Zeit"],
  ["dz", "stimmhaftes „ds“", "dzwon", "Glocke"],
  ["dź / dzi", "weiches „dsch“", "dziecko", "Kind"],
  ["dż", "hartes „dsch“ (Dschungel)", "dżem", "Marmelade"],
  ["e", "offenes „e“ wie in „Bett“", "ten", "dieser"],
  ["ę", "nasales „e“ (wie frz. „fin“)", "ręka", "Hand"],
  ["g", "immer wie „g“ in „gut“", "góra", "Berg"],
  ["i", "wie „i“, macht davor weich", "ile", "wie viel"],
  ["j", "wie deutsches „j“", "jajko", "Ei"],
  ["ł", "wie englisches „w“ (water)", "łóżko", "Bett"],
  ["ń / ni", "wie „gn“ in „Cognac“", "koń", "Pferd"],
  ["o", "offenes „o“ wie in „Sonne“", "okno", "Fenster"],
  ["ó", "wie „u“", "góra", "Berg"],
  ["r", "gerolltes Zungen-„r“", "ryba", "Fisch"],
  ["rz / ż", "stimmhaftes „sch“ (wie „g“ in Garage)", "rzeka", "Fluss"],
  ["s", "immer stimmlos wie „ß“", "sok", "Saft"],
  ["ś / si", "weiches „sch“", "śnieg", "Schnee"],
  ["sz", "hartes „sch“", "szkoła", "Schule"],
  ["szcz", "„sch“ + „tsch“", "szczęście", "Glück"],
  ["u", "wie „u“", "ucho", "Ohr"],
  ["w", "wie deutsches „w“", "woda", "Wasser"],
  ["y", "dumpfes „i“ (zwischen i und e)", "my", "wir"],
  ["z", "stimmhaftes „s“ wie in „Sonne“", "zupa", "Suppe"],
  ["ź / zi", "weiches, stimmhaftes „sch“", "źle", "schlecht"],
  ["ż", "wie „rz“ – stimmhaftes „sch“", "żaba", "Frosch"]
];

/* Zungenbrecher zum Üben */
const TONGUE_TWISTERS = [
  ["W Szczebrzeszynie chrząszcz brzmi w trzcinie.", "In Szczebrzeszyn summt ein Käfer im Schilf."],
  ["Stół z powyłamywanymi nogami.", "Ein Tisch mit abgebrochenen Beinen."],
  ["Król Karol kupił królowej Karolinie korale koloru koralowego.", "König Karl kaufte Königin Karoline Korallen in Korallenfarbe."],
  ["Czy tata czyta cytaty Tacyta?", "Liest Papa Zitate von Tacitus?"]
];
