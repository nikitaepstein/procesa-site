(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     i18n
     ========================================================= */
  var translations = {
    lt: {
      'meta.title': "Procesaa — pardavimų analizė didmeninės prekybos ir gamybos įmonėms",
      'meta.description': "Parodome, kurie klientai nustojo pirkti ir kur nuteka marža, ir padedame susigrąžinti pinigus. Taip pat automatizuojame užsakymus iš el. pašto, pasiūlymus ir dokumentus.",
      'a11y.skip': "Praleisti į turinį",
      'nav.paslaugos': "Paslaugos",
      'nav.skaiciuokle': "Skaičiuoklė",
      'nav.parama': "ES parama",
      'nav.kontaktai': "Kontaktai",
      'nav.cta': "Susitarti dėl pokalbio",
      'hero.eyebrow': "PARDAVIMŲ ANALIZĖ DIDMENINĖS PREKYBOS IR GAMYBOS ĮMONĖMS",
      'hero.h1': "Parodome, kurie klientai nustojo pirkti – ir padedame juos susigrąžinti",
      'hero.lead': "Sistema peržiūri Jūsų pardavimų istoriją ir parodo, kurie klientai nutolo, kas perka rečiau ir kur nuteka marža – su suma eurais. Kiekvienam klientui paruošia laišką ar kitą konkretų veiksmą.",
      'hero.cta1': "Susitarti dėl pokalbio",
      'hero.cta2': "Išbandyti demonstraciją",
      'hero.phone': "arba skambinkite",
      'demo.title': "Užsakymų apdorojimas",
      'demo.tag': "Demonstracija",
      'demo.s1': "Perskaityta",
      'demo.s2': "Atpažinta",
      'demo.s3': "Sutikrinta su kainoraščiu",
      'demo.s4': "Paruošta",
      'demo.col.item': "Prekė",
      'demo.col.qty': "Kiekis",
      'demo.col.price': "Kaina",
      'demo.col.sum': "Suma",
      'demo.client': "Klientas",
      'demo.pricelist': "sutartinės kainos",
      'demo.total': "Iš viso be PVM",
      'demo.stamp': "Paruošta",
      'demo.review': "Juodraštis laukia patvirtinimo",
      'demo.caption': "Demonstracija: kliento el. laiškas automatiškai paverčiamas užsakymo eilutėmis su prekių kodais, kiekiais ir sutartinėmis kainomis.",
      'nav.demo': "Demonstracija",
      'hero.guar.t': "Diegimas – 599 €.",
      'hero.guar.b': "Mokate tik tada, kai pirmą klientų sąrašą patikrinate savo sistemoje. Toliau – 99 €/mėn.",
      'facts.label2c': "diegimas: mokate tik patikrinę pirmą sąrašą",
      'faq.q12.q': "O jei rezultatas netiks?",
      'faq.q12.a': "Sąskaitą už diegimą išrašome tik tada, kai pirmą sąrašą patikrinate savo sistemoje ir sutinkate, kad jis teisingas. Kiekvienas klientas sąraše susietas su konkrečiomis sąskaitomis, todėl patikrinimas užtrunka kelias minutes. Jei sąrašas Jums nenaudingas – nemokate.",
      'start.g.t': "Diegimas – 599 €",
      'start.g.b': "Mokate tik patikrinę pirmą sąrašą savo sistemoje.",
      'services.sys': "Tinka duomenys iš",
      'loss.title': "Kiek kainuoja nutolę klientai?",
      'loss.lead': "Įveskite savo skaičius. Tai apytikslis skaičiavimas, tikrą sumą parodome iš Jūsų duomenų.",
      'loss.f1': "Aktyvūs klientai",
      'loss.f2': "Vidutiniai kliento pirkimai per metus",
      'loss.f3': "Kiek klientų per metus nustoja pirkti",
      'loss.r1': "Klientų per metus nutolsta",
      'loss.r2': "Jie pirkdavo už",
      'loss.r3': "Susigrąžinus kas penktą – papildomai per metus",
      'loss.cta': "Patikrinti su mano duomenimis",
      'loss.note': "Prielaida: pavyksta susigrąžinti kas penktą nutolusį klientą. Skaičiavimas iliustracinis, maržos nutekėjimas čia neįskaičiuotas.",
      'ex.title': "Ką randame tipiniame didmenininke",
      'ex.lead': "Pavyzdys: didmenininkas Vilniuje, apie 400 aktyvių klientų. Skaičiai pavyzdiniai – tikrus parodome iš Jūsų duomenų per savaitę.",
      'ex.list.title': "Toks sąrašas ateina vadybininkui",
      'ex.r1.n': "Kavinė, Vilnius",
      'ex.r1.d': "Pirko kas savaitę, 6 savaites – nieko",
      'ex.r2.n': "Viešbutis, Trakai",
      'ex.r2.d': "Užsakymai sumažėjo nuo 4 iki 1 per mėnesį",
      'ex.r3.n': "Gamybos įmonė, Vilniaus r.",
      'ex.r3.d': "Nebeperka pirštinių, kitas prekes perka",
      'ex.r4.n': "Nitrilinės pirštinės M",
      'ex.r4.d': "Tiekėjo kaina +12 %, 9 klientams kaina sena",
      'ex.r4.tag': "marža",
      'ex.peryear': "/m.",
      'ex.card.tag': "Pavyzdys",
      'ex.k1': "Klientai, kurie perka 40 % mažiau ar nustojo",
      'ex.k2': "Jų pirkimų sumažėjimas per metus",
      'ex.k3': "Prekės, parduodamos sena kaina po brangimo",
      'ex.k4': "Sprendimo kaina per metus",
      'ex.sum': "Vien maržos pataisymai padengia metų kainą du kartus. Klientai atsiperka, jei susigrąžinate maždaug 5 iš 23 (esant ~20 % maržai).",
      'ex.cta': "Patikrinti su mano duomenimis",
      'process.get': "Gaunate:",
      'process.p1.get': "aiškus atsakymas, ar Jums tai apsimoka",
      'process.p2.get': "ataskaita su suma eurais ir planas, nuo ko pradėti",
      'process.p3.get': "kas pirmadienį kiekvienas vadybininkas gauna 5–7 klientus ir laiškų juodraščius",
      'process.p4.get': "mėnesio ataskaita su rezultatais eurais",
      'faq.q11.q': "Ar sprendimai atitinka BDAR ir ES dirbtinio intelekto aktą?",
      'faq.q11.a': "Taip. Duomenis tvarkome ES serveriuose pagal duomenų tvarkymo sutartį. Pagal ES DI aktą mūsų sprendimai nėra didelės rizikos sistemos: jie analizuoja pardavimų duomenis ir ruošia juodraščius, o galutinį sprendimą visada priima Jūsų žmogus.",
      'start.title': "Kaip pradedame",
      'start.s1.t': "Pokalbis, 30 min",
      'start.s1.b': "Išsiaiškiname, kaip parduodate ir kur matote problemas.",
      'start.s2.t': "Pardavimų eksportas",
      'start.s2.b': "Vienas darbuotojas iškelia duomenis iš Finvalda, Rivilė, Directo ar kitos sistemos – tai užtrunka kelias minutes.",
      'start.s3.t': "Analizė per savaitę",
      'start.s3.b': "Sąrašas: kurie klientai nutolo, kur nuteka marža ir kiek tai kainuoja eurais.",
      'facts.label1c': "iki pirmo sąrašo, kurį patikrinsite patys",
      'services.g1': "Pinigai, kuriuos prarandate",
      'services.g2': "Rankinis darbas, kuris valgo laiką",
      'honesty.title2': "Kam tai netinka",
      'honesty.body2': "Jei turite keliolika klientų ir kiekvieną pažįstate asmeniškai, nutolusį klientą pastebėsite ir be sistemos. Jei pardavimų istorijos nevedate jokioje sistemoje, analizuoti nėra ko. Tokiu atveju taip ir pasakysime per pirmą pokalbį. Bet jei klientų šimtai, o pardavimų istorija guli ERP ar apskaitos programoje ir niekas jos neanalizuoja, būtent ten dažniausiai ir slypi pinigai.",
      'calc.opt.klientai.title': "Nutolę ir retėjantys klientai",
      'calc.opt.klientai.note': "sąrašas kas savaitę ir laiškai klientams",
      'calc.opt.marza.title': "Maržos nutekėjimas",
      'calc.opt.marza.note': "kainos, nuolaidos, savikaina",
      'faq.q10.q': "Iš kur sistema žino, kurie klientai nutolo?",
      'faq.q10.a': "Iš Jūsų pardavimų istorijos. Vienas darbuotojas reguliariai padaro eksportą iš apskaitos ar ERP sistemos, o sistema palygina, kaip dažnai ir už kiek kiekvienas klientas pirkdavo anksčiau ir kaip perka dabar. Maržai papildomai reikia savikainos ir kainoraščio duomenų.",
      'hero.vid.try': "Išbandyti interaktyviai",
      'hero.vid.cap': "Sistema randa klientus, kurie nustojo pirkti ar perka rečiau, ir vietas, kur nuteka marža. Parodo, kiek tai kainuoja, ir paruošia laiškus bei sprendimus.",
      'facts.unit1b': "sav.",
      'services.m1.title': "Klientai, kurie nustojo pirkti",
      'services.m1.body': "Sistema kas savaitę peržiūri pardavimų istoriją ir parodo, kurie klientai nustojo pirkti ar perka vis rečiau, ir kiek tai kainuoja per metus. Primena ir tiems, kurie pirko tik kartą. Kas pirmadienį kiekvienas vadybininkas el. paštu gauna 5–7 klientus, kuriems verta paskambinti, su laiškų juodraščiais.",
      'services.m1.metric': "Žiūrėti demonstraciją",
      'services.m2.title': "Maržos nutekėjimas",
      'services.m2.body': "Sistema sutikrina kiekvieną pardavimą su savikaina ir sutartimis: kur nuolaida per didelė, kur kaina nepakelta po tiekėjo pabrangimo, kur prekė parduodama beveik be uždarbio. Gaunate sąrašą su suma eurais.",
      'story.title': "Vienas užsakymas. Dvi versijos.",
      'story.lead': "Tipinis užsakymas iš el. laiško: kiek laiko jis užima šiandien ir kiek su automatizacija. Skaičiai iliustraciniai, Jūsų įmonės skaičius paskaičiuojame per įvertinimą.",
      'story.clock': "Vienam užsakymui",
      'story.bar1': "Šiandien",
      'story.bar2': "Su automatizacija",
      'story.week': "Kai per savaitę ateina 30 tokių užsakymų:",
      'story.week1': "5 val.",
      'story.week2': "1 val.",
      'story.manual': "Šiandien: rankomis",
      'story.auto': "Su mumis: automatiškai",
      'story.m1': "Perskaityti laišką ir suprasti, ko nori klientas",
      'story.m2': "Rasti prekes kataloge, sutikrinti kodus",
      'story.m3': "Pasitikrinti kliento sutartines kainas",
      'story.m4': "Suvesti eilutes į ERP ranka",
      'story.m5': "Parengti ir išsiųsti patvirtinimą",
      'story.risk': "klaidos rizika",
      'story.sum': "Iš viso",
      'story.a1': "Laiškas perskaitomas, prekės atpažįstamos",
      'story.a2': "Kodai ir sutartinės kainos sutikrinamos",
      'story.a3': "Paruošiamas užsakymo juodraštis",
      'story.a4': "Vadybininkas peržiūri ir patvirtina",
      'story.autolabel': "automatiškai",
      'facts.unit1': "sav.",
      'facts.label1': "nuo pokalbio iki veikiančio sprendimo",
      'facts.unit2': "€",
      'facts.label2': "pirmas pokalbis ir įvertinimas",
      'facts.upto': "iki",
      'facts.label3': "per mėnesį: sąrašai vadybininkams kas savaitę",
      'honesty.title': "Ar jums tikrai reikia DI?",
      'honesty.body': "Ne kiekvienam verslui automatizavimas apsimoka, ir mes tai pasakome atvirai. Jei gaunate mažiau nei 30–50 užklausų per mėnesį, o rutininiai darbai atima mažiau nei valandą per dieną, DI sprendimas Jums greičiausiai bus brangi dekoracija. Taip ir pasakysime per pirmą pokalbį. Bet jei Jūsų žmonės kasdien perrašinėja duomenis iš laiškų, ruošia pasiūlymus ranka ar atsakinėja į tuos pačius klausimus, skaičiuokite toliau.",
      'services.title': "Ką darome",
      'services.lead': "Pirmiausia randame pinigus, kurie jau išteka. Tada perimame rutiną, kad žmonės dirbtų su klientais, o ne su lentelėmis.",
      'services.s1.title': "Užsakymų priėmimas iš el. pašto",
      'services.s1.body': "Sistema perskaito gaunamus užsakymus bet kokia forma ir kalba, atpažįsta pozicijas ir kiekius, sutikrina su katalogu bei kliento sutartinėmis kainomis ir paruošia užsakymo juodraštį.",
      'services.s1.metric': "Atsakymas klientui: nuo valandų iki minučių",
      'services.s2.title': "Komerciniai pasiūlymai ir sąmatos",
      'services.s2.body': "Pagal užklausą ir Jūsų kainodarą sistema parengia pasiūlymo juodraštį su skaičiavimais. Vadybininkas ar inžinierius tik peržiūri ir išsiunčia.",
      'services.s3.title': "Dokumentai užsakymams",
      'services.s3.body': "Sąskaitos, važtaraščiai, kokybės ir eksporto dokumentai generuojami automatiškai iš užsakymo duomenų, be perrašinėjimo ranka.",
      'calc.title': "Kiek kainuotų Jūsų sprendimas?",
      'calc.lead': "Pasirinkite, kas aktualu: kaina ir terminas persiskaičiuoja iškart. Tai orientacinis įvertinimas, tikslią kainą pateikiame po nemokamo pokalbio.",
      'calc.step1.title': "Kas Jums aktualu?",
      'calc.step1.hint': "galima pasirinkti kelis",
      'calc.opt.uzklausos.title': "Užsakymų priėmimas iš el. pašto",
      'calc.opt.uzklausos.note': "el. paštas, svetainės formos",
      'calc.opt.pasiulymai.title': "Pasiūlymai ir sąmatos",
      'calc.opt.pasiulymai.note': "kainodaros logika, skaičiavimai",
      'calc.opt.dokumentai.title': "Dokumentų generavimas",
      'calc.opt.dokumentai.note': "šablonai, duomenų perkėlimas",
      'calc.step2.title': "Priedai",
      'calc.addon.kalbos.title': "Kelios kalbos",
      'calc.addon.integracija.title': "Integracija su ERP ar esama sistema",
      'calc.addon.mokymai.title': "Komandos mokymai",
      'calc.step3.title': "Mėnesinė priežiūra",
      'calc.step3.unit': "per mėnesį už procesą",
      'calc.step3.i1': "Sprendimo stebėjimas",
      'calc.step3.i2': "Atnaujinimai ir patobulinimai pagal realų naudojimą",
      'calc.step3.i3': "Mėnesio ataskaita: rezultatai eurais ir valandomis",
      'calc.step3.note': "Tiksli suma priklauso nuo procesų skaičiaus ir apimties. Ją užfiksuojame pasiūlyme.",
      'calc.result.total': "Viso, vienkartinis diegimas",
      'calc.result.from': "nuo",
      'calc.result.weeks': "Terminas",
      'calc.result.maintenance': "Priežiūra",
      'calc.dock.label': 'Orientacinė kaina',
      'calc.dock.go': 'Sąmata',
      'calc.result.empty': "Pasirinkite bent vieną procesą",
      'calc.result.discount': "Kelių procesų nuolaida",
      'calc.parama.question': "Mūsų įmonė gamybinė (EVRK C), veikia 2+ metus, metinės pajamos nuo 145 000 €",
      'calc.parama.eligible': "Pagal ankstesnio kvietimo sąlygas toks projektas gali atitikti ES paramą: iki 50 % tinkamų išlaidų, iki 70 000 € projektui. Paraiškos priimamos 2027-01-29 – 2027-04-29. Galutinės ir regioninės sąlygos dar nepaskelbtos, atitikimą patikriname nemokamai.",
      'calc.parama.smaller': "Pasirinktas sprendimas mažesnės apimties: tokie diegiami be paramos ir atsiperka patys. Paramai labiau tinka kompleksiniai projektai nuo ~15 000 €.",
      'calc.cta': "Gauti tikslų pasiūlymą",
      'calc.disclaimer': "Kainos orientacinės. Tikslią pateikiame po nemokamo pokalbio, atsakome per 24 val.",
      'calc.mail.subject': "Pasiūlymo užklausa iš skaičiuoklės",
      'calc.mail.processes': "Pasirinkti procesai",
      'calc.mail.addons': "Priedai",
      'calc.mail.none': "nepasirinkta",
      'calc.mail.maintenance': "Mėnesinė priežiūra",
      'calc.mail.price': "Orientacinė kaina",
      'calc.mail.weeks': "Terminas",
      'calc.mail.parama': "Domina ES parama",
      'calc.mail.discount': "Taikyta kelių procesų nuolaida −10%",
      'parama.title': "ES parama: iki pusės diegimo išlaidų",
      'parama.lead': "Gamybos įmonėms planuojamas kvietimas „Dirbtinio intelekto sprendimų diegimas“ Nr. 02-132-K. Įvertiname atitikimą, parengiame paraišką ir įdiegiame patį sprendimą. Didmeninės prekybos ir kitoms įmonėms ši parama netaikoma – joms sprendimus diegiame be paramos, nedideliais etapais.",
      'parama.t1.date': "Dabar",
      'parama.t1.title': "Procesų įvertinimas ir projekto planas",
      'parama.t1.body': "Peržiūrime Jūsų procesus, įvertiname atitikimą žinomiems kriterijams ir suplanuojame projektą. Mažesnius sprendimus, kurie atsiperka patys, galima diegti jau dabar.",
      'parama.t2.date': "Paskelbus kvietimo aprašą",
      'parama.t2.title': "Paraiška pagal galutines sąlygas",
      'parama.t2.body': "Galutinės kvietimo sąlygos dar nepaskelbtos. Kai tik bus paskelbtos, patiksliname paraišką pagal jas.",
      'parama.t3.title': "Paraiškų priėmimas",
      'parama.t3.body': "Atranka konkursinė, todėl pasiruošimas iš anksto yra realus pranašumas.",
      'parama.criteria.title': "Kas gali gauti paramą",
      'parama.criteria.c1': "Gamybos MVĮ (apdirbamoji gamyba, EVRK C sekcija)",
      'parama.criteria.c2': "Veikia ne trumpiau kaip 2 metus",
      'parama.criteria.c3': "Metinės pajamos nuo 145 000 €",
      'parama.criteria.c4': "Regioninės sąlygos bus patikslintos kvietimo apraše",
      'parama.criteria.footnote': "Pagal ankstesnio kvietimo sąlygas. Galutinės 2027 m. kvietimo sąlygos dar nepaskelbtos. Nemokamai patikriname, ar Jūsų įmonė atitinka.",
      'process.title': "Kaip dirbame",
      'process.lead': "Nuo pirmo pokalbio iki veikiančio sprendimo. Pokalbis nemokamas, o už diegimą mokate tik patikrinę pirmą rezultatą.",
      'process.p1.title': "Pokalbis",
      'process.p1.body': "Atvažiuojame arba susiskambiname. Išsiaiškiname, kaip parduodate, kokius duomenis turite ir kur dingsta daugiausia laiko.",
      'process.p1.meta': "30 min, nemokamai",
      'process.p2.title': "Pirmas sąrašas su Jūsų duomenimis",
      'process.p2.body': "Iš pardavimų eksporto parodome, kurie klientai nutolo, kur nuteka marža ir kiek tai kainuoja – eurais. Sąskaitą už diegimą išrašome tik tada, kai sąrašą patikrinate savo sistemoje.",
      'process.p2.meta': "~1 sav.",
      'process.p3.title': "Diegimas",
      'process.p3.body': "Sprendimas dirba su duomenimis iš Jūsų esamų sistemų – dažniausiai pakanka reguliaraus eksporto. Į pačias sistemas nesikišame. Galutinį žodį visada turi Jūsų žmogus.",
      'process.p3.meta': "2–4 sav.",
      'why.title': "Kodėl mes",
      'why.c1.title': "Gamyba ir didmena — mūsų fokusas",
      'why.c1.body': "Dirbame tik su gamybos ir didmeninės prekybos įmonėmis: pardavimų istorija, kainodara, užsakymai, dokumentai. Sprendimus kuriame būtent tokiems duomenims ir procesams.",
      'why.c2.title': "Jūsų duomenys lieka ES",
      'why.c2.body': "Duomenis tvarkome ES esančiuose serveriuose pagal duomenų tvarkymo sutartį ir nenaudojame jų DI modeliams mokyti. Įvertiname, įdiegiame ir prižiūrime patys, be tarpininkų.",
      'why.c3.title': "Fiksuota kaina, be įsipareigojimų",
      'why.c3.body': "Prieš pradedant darbus žinote tikslią kainą. Priežiūrą galite nutraukti bet kada, įspėję prieš mėnesį – duomenis ir nustatymus atiduodame Jums.",
      'why.c4.title': "Lietuviškai, atvažiuojame patys",
      'why.c4.body': "Susitinkame Jūsų įmonėje, Vilniuje ar regionuose. Kalbame lietuvių, anglų ir rusų kalbomis.",
      'faq.title': "Dažniausi klausimai",
      'faq.q1.q': "Kiek tai kainuoja?",
      'faq.q1.a': "Diegimas – 599 €: į jį įeina pirma analizė su Jūsų duomenimis ir sistemos paleidimas. Sąskaitą išrašome tik tada, kai pirmą sąrašą patikrinate savo sistemoje. Toliau – 99 € per mėnesį: kas savaitę sąrašai vadybininkams ir trumpa suvestinė vadovybei. Kiti procesai įvertinami atskirai.",
      'faq.q2.q': "Ar DI supranta lietuviškai?",
      'faq.q2.a': "Taip. Šiuolaikiniai modeliai gerai supranta ir rašo lietuviškai. Kiekvieną sprendimą papildomai pritaikome Jūsų srities terminams ir prekių pavadinimams.",
      'faq.q3.q': "Ar mano įmonė gali gauti ES paramą?",
      'faq.q3.a': "Parama skirta tik gamybos MVĮ (EVRK C), veikiančioms 2+ metus, su metinėmis pajamomis nuo 145 000 €. Kvietimas „Dirbtinio intelekto sprendimų diegimas“ Nr. 02-132-K: paraiškos 2027-01-29 – 2027-04-29, iki 70 000 € projektui, iki 50 % tinkamų išlaidų. Galutinės ir regioninės sąlygos dar nepaskelbtos, atitikimą patikriname nemokamai.",
      'faq.q4.q': "Ar reikės keisti mūsų esamas sistemas?",
      'faq.q4.a': "Ne. Į Jūsų sistemas nesikišame: dažniausiai pakanka, kad vienas darbuotojas reguliariai padarytų eksportą, tai užtrunka kelias minutes. Tinka eksportas iš Finvalda, Rivilė, Directo, Business Central, B1.lt ar tiesiog Excel. Jei norite, kad ir šis žingsnis vyktų automatiškai, galima integracija su ERP – ją aptariame atskirai.",
      'faq.q5.q': "Kiek trunka diegimas?",
      'faq.q5.a': "Vienas procesas – 2–4 savaitės. Kelis procesus diegiame paeiliui, kad Jūsų žmonės spėtų priprasti.",
      'faq.q6.q': "Ar DI pakeis mūsų darbuotojus?",
      'faq.q6.a': "Ne. Jis perima rutiną: duomenų suvedimą, juodraščius, tipinius atsakymus. Galutinį žodį visada turi Jūsų žmogus, o darbuotojai gauna laiko darbams, kurie kuria vertę.",
      'faq.q7.q': "Kas prižiūri sprendimą po paleidimo?",
      'faq.q7.a': "Mes. Mėnesinė priežiūra apima stebėjimą, atnaujinimus ir patobulinimus pagal realų naudojimą, plius mėnesio ataskaitą su rezultatais eurais ir valandomis.",
      'faq.q8.q': "Kur saugomi mūsų duomenys?",
      'faq.q8.a': "ES esančiuose serveriuose. Su klientu pasirašome duomenų tvarkymo sutartį, duomenis naudojame tik Jūsų sprendimui ir nenaudojame DI modeliams mokyti. Kur DI nereikia, pavyzdžiui, skaičiuojant skolas, duomenys jam išvis neperduodami. Plačiau – privatumo politikoje.",
      'faq.q9.q': "Kas nutinka, jei nustojame mokėti už priežiūrą?",
      'faq.q9.a': "Priežiūrą galite nutraukti bet kada, įspėję prieš mėnesį. Visus duomenis, šablonus ir nustatymus atiduodame Jums, o iš savo serverių viską ištriname per 30 dienų. Jei norite, sprendimą perkeliame į Jūsų infrastruktūrą – tai įkainojama atskirai.",
      'contact.title': "Pradėkime nuo pusvalandžio pokalbio",
      'contact.body': "Papasakosite, kaip parduodate ir kaip vyksta Jūsų procesai, o mes parodysime, kur įmonė praranda pinigus ir laiką ir ką su tuo daryti. Jokių įsipareigojimų, atsakome per vieną darbo dieną.",
      'contact.phone_label': "Telefonas",
      'contact.email_label': "El. paštas",
      'contact.hours_label': "Darbo laikas",
      'contact.hours_value': "I–V 8:00–18:00",
      'contact.region_label': "Regionas",
      'contact.region_value': "Visa Lietuva, atvažiuojame patys",
      'footer.contact': "Kontaktai",
      'footer.sheet': "Duomenys",
      'footer.sheet_value': "Tvarkomi ES",
      'footer.scale': "Dokumentai",
      'footer.privacy': "Privatumo politika",
      'footer.place': "Vieta, metai",
      'footer.tagline': "Pardavimų analizė didmeninės prekybos ir gamybos įmonėms",
      'footer.legal': "UAB „Polana“ prekės ženklas",
      'footer.code': "Įmonės kodas",
      'footer.vat': "PVM kodas",
      'facts.from': "nuo",
      'services.s6.title': "Vėluojantys mokėjimai",
      'services.s6.body': "Mandagūs automatiniai priminimai klientams apie pradelstas sąskaitas ir savaitės suvestinė vadovui: kas, kiek ir kiek dienų vėluoja.",
      'calc.opt.mokejimai.title': "Vėluojančių mokėjimų priminimai",
      'calc.opt.mokejimai.note': "priminimai ir suvestinė vadovui",
      'calc.step2.hint': "Priedai atsiranda pasirinkus bent vieną procesą.",
      'calc.result.title': "Orientacinė sąmata",
      'parama.for': "Tik gamybos įmonėms",
      'parama.fig1': "vienam projektui",
      'parama.fig2': "tinkamų išlaidų",
      'parama.fig3': "paraiškų priėmimas",
      'process.p4.title': "Priežiūra",
      'process.p4.body': "Stebime, atnaujiname ir tobuliname pagal realų naudojimą. Kas mėnesį – ataskaita: kiek klientų sugrįžo, kiek pinigų atgauta ir kiek laiko sutaupyta.",
      'process.p4.meta': "99 €/mėn."
    },
    en: {
      'meta.title': "Procesaa — sales analysis for wholesalers and manufacturers",
      'meta.description': "We show which clients stopped buying and where margin leaks, and help you win the money back. We also automate orders from email, quotes and documents.",
      'a11y.skip': "Skip to content",
      'nav.paslaugos': "Services",
      'nav.skaiciuokle': "Calculator",
      'nav.parama': "EU grant",
      'nav.kontaktai': "Contact",
      'nav.cta': "Book a call",
      'hero.eyebrow': "SALES ANALYSIS FOR WHOLESALERS AND MANUFACTURERS",
      'hero.h1': "We show which clients stopped buying – and help you win them back",
      'hero.lead': "The system goes through your sales history and shows which clients drifted away, who is buying less and where margin leaks – with the amount in euros. It prepares an email or another concrete next step for each of them.",
      'hero.cta1': "Book a call",
      'hero.cta2': "Try the demo",
      'hero.phone': "or call",
      'demo.title': "Order intake",
      'demo.tag': "Demo",
      'demo.s1': "Read",
      'demo.s2': "Recognised",
      'demo.s3': "Matched to price list",
      'demo.s4': "Ready",
      'demo.col.item': "Item",
      'demo.col.qty': "Qty",
      'demo.col.price': "Price",
      'demo.col.sum': "Total",
      'demo.client': "Customer",
      'demo.pricelist': "contract prices",
      'demo.total': "Total excl. VAT",
      'demo.stamp': "Ready",
      'demo.review': "Draft awaiting approval",
      'demo.caption': "Demo: a customer email is automatically turned into order lines with item codes, quantities and contract prices.",
      'nav.demo': "Demo",
      'hero.guar.t': "Setup – €599.",
      'hero.guar.b': "You pay only after checking the first client list in your own system. Then €99/month.",
      'facts.label2c': "setup: you pay only after checking the first list",
      'faq.q12.q': "What if the result is not useful?",
      'faq.q12.a': "We invoice for setup only after you have checked the first list in your own system and agree it is correct. Every client on the list is tied to specific invoices, so checking takes a few minutes. If the list is not useful to you, you pay nothing.",
      'start.g.t': "Setup – €599",
      'start.g.b': "You pay only after checking the first list in your own system.",
      'services.sys': "Works with data from",
      'loss.title': "What do lost clients cost you?",
      'loss.lead': "Enter your numbers. This is a rough estimate; we show the real amount from your data.",
      'loss.f1': "Active clients",
      'loss.f2': "Average purchases per client per year",
      'loss.f3': "Share of clients who stop buying each year",
      'loss.r1': "Clients lost per year",
      'loss.r2': "They used to buy",
      'loss.r3': "Winning back one in five adds per year",
      'loss.cta': "Check it with my data",
      'loss.note': "Assumption: one in five lost clients is won back. The estimate is illustrative and does not include margin leaks.",
      'ex.title': "What we typically find at a wholesaler",
      'ex.lead': "Example: a wholesaler in Vilnius with about 400 active clients. The figures are illustrative – we show your real ones from your data within a week.",
      'ex.list.title': "This is the list a sales manager receives",
      'ex.r1.n': "Café, Vilnius",
      'ex.r1.d': "Ordered weekly, nothing for 6 weeks",
      'ex.r2.n': "Hotel, Trakai",
      'ex.r2.d': "Orders fell from 4 to 1 a month",
      'ex.r3.n': "Manufacturer, Vilnius district",
      'ex.r3.d': "Stopped buying gloves, still buys the rest",
      'ex.r4.n': "Nitrile gloves M",
      'ex.r4.d': "Supplier price +12%, old price for 9 clients",
      'ex.r4.tag': "margin",
      'ex.peryear': "/yr",
      'ex.card.tag': "Example",
      'ex.k1': "Clients buying 40% less or none at all",
      'ex.k2': "Yearly drop in their purchases",
      'ex.k3': "Items still sold at the old price after a cost increase",
      'ex.k4': "Cost of the solution per year",
      'ex.sum': "Fixing margins alone covers the yearly cost twice. The client list pays off if you win back about 5 of the 23 (at ~20% margin).",
      'ex.cta': "Check it with my data",
      'process.get': "You get:",
      'process.p1.get': "a clear answer on whether it pays off for you",
      'process.p2.get': "a report with the amount in euros and a plan for where to start",
      'process.p3.get': "every Monday each sales rep gets 5–7 clients and draft messages",
      'process.p4.get': "a monthly report with results in euros",
      'faq.q11.q': "Do your solutions comply with GDPR and the EU AI Act?",
      'faq.q11.a': "Yes. We process data on servers in the EU under a data processing agreement. Under the EU AI Act our solutions are not high-risk systems: they analyse sales data and prepare drafts, and a person on your side always makes the final decision.",
      'start.title': "How we start",
      'start.s1.t': "A 30-minute call",
      'start.s1.b': "We learn how you sell and where you see problems.",
      'start.s2.t': "A sales export",
      'start.s2.b': "One employee exports the data from Finvalda, Rivilė, Directo or another system – it takes a few minutes.",
      'start.s3.t': "Analysis within a week",
      'start.s3.b': "A list: which clients drifted away, where margin leaks and what it costs in euros.",
      'facts.label1c': "to your first list, which you check yourself",
      'services.g1': "Money you are losing",
      'services.g2': "Manual work that eats your time",
      'honesty.title2': "Who this is not for",
      'honesty.body2': "If you have a dozen clients and know each of them personally, you will notice one drifting away without any system. If your sales history isn’t kept in any system, there is nothing to analyse. In that case we’ll say so on the first call. But if you have hundreds of clients and your sales history sits in an ERP or accounting system that nobody analyses, that is usually where the money is.",
      'calc.opt.klientai.title': "Lost and slowing clients",
      'calc.opt.klientai.note': "weekly list and emails to clients",
      'calc.opt.marza.title': "Margin leaks",
      'calc.opt.marza.note': "prices, discounts, cost",
      'faq.q10.q': "How does the system know which clients drifted away?",
      'faq.q10.a': "From your sales history. One employee makes a regular export from your accounting or ERP system, and the system compares how often and how much each client used to buy with how they buy now. For margin, it also needs cost and price list data.",
      'hero.vid.try': "Try it yourself",
      'hero.vid.cap': "The system finds clients who stopped buying or are buying less, and the places where margin leaks. It shows what that costs and drafts the emails and fixes.",
      'facts.unit1b': "week",
      'services.m1.title': "Clients who stopped buying",
      'services.m1.body': "Every week the system goes through your sales history and shows which clients stopped buying or are buying less – and what it costs you per year. It follows up one-time buyers too. Every Monday each sales rep gets 5–7 clients worth calling by email, with draft messages ready.",
      'services.m1.metric': "See the demo",
      'services.m2.title': "Margin leaks",
      'services.m2.body': "The system checks every sale against cost and contract terms: where a discount is too deep, where prices didn’t move after a supplier increase, where an item sells at almost no margin. You get a list with the amount in euros.",
      'story.title': "One order. Two ways.",
      'story.lead': "A typical order arriving by email: how long it takes today and how long once it is automated. The figures are illustrative — we work out your company’s numbers during the assessment.",
      'story.clock': "Per order",
      'story.bar1': "Today",
      'story.bar2': "Automated",
      'story.week': "At 30 such orders a week:",
      'story.week1': "5 h",
      'story.week2': "1 h",
      'story.manual': "Today: by hand",
      'story.auto': "With us: automated",
      'story.m1': "Read the email and work out what the customer wants",
      'story.m2': "Find the items in the catalogue, check the codes",
      'story.m3': "Look up the customer’s contract prices",
      'story.m4': "Type the lines into the ERP by hand",
      'story.m5': "Prepare and send the confirmation",
      'story.risk': "error risk",
      'story.sum': "Total",
      'story.a1': "Email read, items recognised",
      'story.a2': "Codes and contract prices matched",
      'story.a3': "An order draft is prepared",
      'story.a4': "Manager reviews and approves",
      'story.autolabel': "automatic",
      'facts.unit1': "wks",
      'facts.label1': "from first call to a working solution",
      'facts.unit2': "€",
      'facts.label2': "first call and assessment",
      'facts.upto': "up to",
      'facts.label3': "per month: lists for your sales managers every week",
      'honesty.title': "Do you actually need AI?",
      'honesty.body': "Automation doesn’t pay off for every business, and we say so plainly. If you get fewer than 30–50 inquiries a month and routine work takes less than an hour a day, an AI solution will most likely be an expensive decoration — and that is exactly what we’ll tell you on the first call. But if your people retype data from emails every day, prepare quotes by hand or answer the same questions over and over, keep reading.",
      'services.title': "What we do",
      'services.lead': "First we find the money that is already slipping away. Then we take over the routine, so your people work with clients, not spreadsheets.",
      'services.s1.title': "Order intake from email",
      'services.s1.body': "The system reads incoming orders in any format and language, recognises the items and quantities, checks them against your catalogue and the customer’s contract prices, and prepares an order draft.",
      'services.s1.metric': "Reply to the customer: from hours to minutes",
      'services.s2.title': "Quotes and estimates",
      'services.s2.body': "From the inquiry and your pricing, the system drafts a quote with the calculations. Your manager or engineer just reviews and sends it.",
      'services.s3.title': "Order documents",
      'services.s3.body': "Invoices, delivery notes, quality and export documents are generated automatically from the order data, with no retyping.",
      'calc.title': "What would your solution cost?",
      'calc.lead': "Pick what’s relevant: price and timeline update instantly. This is an estimate — the exact price follows a free call.",
      'calc.step1.title': "What do you need?",
      'calc.step1.hint': "pick one or more",
      'calc.opt.uzklausos.title': "Order intake from email",
      'calc.opt.uzklausos.note': "email, website forms",
      'calc.opt.pasiulymai.title': "Quotes and estimates",
      'calc.opt.pasiulymai.note': "pricing logic, calculations",
      'calc.opt.dokumentai.title': "Document generation",
      'calc.opt.dokumentai.note': "templates, data transfer",
      'calc.step2.title': "Add-ons",
      'calc.addon.kalbos.title': "Multiple languages",
      'calc.addon.integracija.title': "Integration with ERP or existing system",
      'calc.addon.mokymai.title': "Team training",
      'calc.step3.title': "Monthly maintenance",
      'calc.step3.unit': "per month per process",
      'calc.step3.i1': "Monitoring of the solution",
      'calc.step3.i2': "Updates and improvements based on real use",
      'calc.step3.i3': "Monthly report: results in euros and hours",
      'calc.step3.note': "The exact amount depends on the number and scope of processes. We fix it in the proposal.",
      'calc.result.total': "Total, one-off setup",
      'calc.result.from': "from",
      'calc.result.weeks': "Timeline",
      'calc.result.maintenance': "Maintenance",
      'calc.dock.label': 'Estimate',
      'calc.dock.go': 'Details',
      'calc.result.empty': "Pick at least one process",
      'calc.result.discount': "Multi-process discount",
      'calc.parama.question': "We are a manufacturer (NACE C), trading 2+ years, annual revenue from €145,000",
      'calc.parama.eligible': "Under the previous call’s conditions, a project like this may qualify for the EU grant: up to 50% of eligible costs, up to €70,000 per project. Applications run 29 Jan – 29 Apr 2027. Final and regional conditions are not yet published; we check eligibility for free.",
      'calc.parama.smaller': "This solution is smaller in scope: projects like it are deployed without a grant and pay for themselves. The grant suits complex projects from ~€15,000.",
      'calc.cta': "Get a precise quote",
      'calc.disclaimer': "Prices are indicative. The exact price follows a free call; we reply within 24 hours.",
      'calc.mail.subject': "Quote request from the calculator",
      'calc.mail.processes': "Selected processes",
      'calc.mail.addons': "Add-ons",
      'calc.mail.none': "none selected",
      'calc.mail.maintenance': "Monthly maintenance",
      'calc.mail.price': "Estimated price",
      'calc.mail.weeks': "Timeline",
      'calc.mail.parama': "Interested in the EU grant",
      'calc.mail.discount': "Multi-process discount applied (−10%)",
      'parama.title': "EU grant: up to half of the rollout cost",
      'parama.lead': "A call for manufacturing companies is planned: “Dirbtinio intelekto sprendimų diegimas” (AI solution deployment), No. 02-132-K. We assess eligibility, prepare the application and deploy the solution itself. This grant does not apply to wholesalers and other non-manufacturers — for them we deploy without a grant, in small steps.",
      'parama.t1.date': "Now",
      'parama.t1.title': "Process assessment and project plan",
      'parama.t1.body': "We review your processes, check eligibility against the known criteria and plan the project. Smaller solutions that pay for themselves can be deployed right away.",
      'parama.t2.date': "Once the call is published",
      'parama.t2.title': "Application to the final conditions",
      'parama.t2.body': "The final call conditions have not been published yet. As soon as they are, we fine-tune the application to them.",
      'parama.t3.title': "Applications open",
      'parama.t3.body': "Selection is competitive, so preparing in advance is a real advantage.",
      'parama.criteria.title': "Who can apply",
      'parama.criteria.c1': "Manufacturing SME (NACE section C)",
      'parama.criteria.c2': "Operating for at least 2 years",
      'parama.criteria.c3': "Annual revenue from €145,000",
      'parama.criteria.c4': "Regional conditions will be specified in the call description",
      'parama.criteria.footnote': "Based on the previous call’s conditions. The final 2027 call conditions are not yet published. We check your eligibility for free.",
      'process.title': "How we work",
      'process.lead': "From the first call to a working solution. The call is free, and you pay for setup only after checking the first result.",
      'process.p1.title': "Call",
      'process.p1.body': "We come to you or call. We learn how you sell, what data you have and where most of the time goes.",
      'process.p1.meta': "30 min, free",
      'process.p2.title': "First list from your data",
      'process.p2.body': "From a sales export we show which clients drifted away, where margin leaks and what it costs – in euros. We invoice for setup only after you have checked the list in your own system.",
      'process.p2.meta': "~1 week",
      'process.p3.title': "Rollout",
      'process.p3.body': "The solution works with data from your existing systems — a regular export is usually enough. We don’t touch the systems themselves. Your people always have the final word.",
      'process.p3.meta': "2–4 wks",
      'why.title': "Why us",
      'why.c1.title': "Manufacturing and wholesale are our focus",
      'why.c1.body': "We work only with manufacturing and wholesale companies: sales history, pricing, orders, documents. Our solutions are built for exactly this kind of data and process.",
      'why.c2.title': "Your data stays in the EU",
      'why.c2.body': "We process data on servers in the EU under a data processing agreement and never use it to train AI models. We assess, deploy and maintain ourselves, with no intermediaries.",
      'why.c3.title': "Fixed price, no lock-in",
      'why.c3.body': "Before work starts you know the exact price. You can end maintenance at any time with a month’s notice — we hand your data and settings back to you.",
      'why.c4.title': "In Lithuanian, and we come to you",
      'why.c4.body': "We meet at your company, in Vilnius or in the regions. We speak Lithuanian, English and Russian.",
      'faq.title': "Frequently asked questions",
      'faq.q1.q': "How much does it cost?",
      'faq.q1.a': "Setup is €599: it includes the first analysis of your data and launching the system. We invoice only after you have checked the first list in your own system. After that it is €99 per month: lists for your sales managers every week and a short summary for management. Other processes are quoted separately.",
      'faq.q2.q': "Does the AI understand Lithuanian?",
      'faq.q2.a': "Yes. Modern models read and write Lithuanian well. We additionally tune every solution to your industry’s terms and product names.",
      'faq.q3.q': "Can my company get the EU grant?",
      'faq.q3.a': "The grant is for manufacturing SMEs (NACE C) only, trading 2+ years, with annual revenue from €145,000. Call “Dirbtinio intelekto sprendimų diegimas” No. 02-132-K: applications 29 Jan – 29 Apr 2027, up to €70,000 per project, up to 50% of eligible costs. Final and regional conditions are not yet published; we check eligibility for free.",
      'faq.q4.q': "Will we need to change our existing systems?",
      'faq.q4.a': "No. We don’t touch your systems: usually it is enough for one employee to make a regular export, which takes a few minutes. Exports from Finvalda, Rivilė, Directo, Business Central, B1.lt or plain Excel all work. If you want that step automated too, an ERP integration is possible — we discuss it separately.",
      'faq.q5.q': "How long does deployment take?",
      'faq.q5.a': "A single process takes 2–4 weeks. Several processes are rolled out one after another, so your people have time to adjust.",
      'faq.q6.q': "Will AI replace our employees?",
      'faq.q6.a': "No. It takes over the routine: data entry, drafts, standard replies. Your people always have the final word, and get time back for work that creates value.",
      'faq.q7.q': "Who maintains the solution after launch?",
      'faq.q7.a': "We do. Monthly maintenance covers monitoring, updates and improvements based on real use, plus a monthly report with results in euros and hours.",
      'faq.q8.q': "Where is our data stored?",
      'faq.q8.a': "On servers in the EU. We sign a data processing agreement with every client, use the data only for your solution and never to train AI models. Where AI isn’t needed — calculating overdue invoices, for example — the data is not sent to it at all. More in our privacy policy.",
      'faq.q9.q': "What happens if we stop paying for maintenance?",
      'faq.q9.a': "You can end maintenance at any time with a month’s notice. We hand all data, templates and settings back to you and delete everything from our servers within 30 days. If you prefer, we move the solution to your own infrastructure — priced separately.",
      'contact.title': "Let’s start with a 30-minute call",
      'contact.body': "Tell us how you sell and how your processes run, and we’ll show you where your company loses money and time – and what to do about it. No commitment; we reply within one business day.",
      'contact.phone_label': "Phone",
      'contact.email_label': "Email",
      'contact.hours_label': "Hours",
      'contact.hours_value': "Mon–Fri 8:00–18:00",
      'contact.region_label': "Region",
      'contact.region_value': "All of Lithuania, we come to you",
      'footer.contact': "Contact",
      'footer.sheet': "Data",
      'footer.sheet_value': "Processed in the EU",
      'footer.scale': "Documents",
      'footer.privacy': "Privacy policy",
      'footer.place': "Place, year",
      'footer.tagline': "Sales analysis for wholesale and manufacturing companies",
      'footer.legal': "a trade name of UAB „Polana“",
      'footer.code': "Company code",
      'footer.vat': "VAT code",
      'facts.from': "from",
      'services.s6.title': "Overdue payments",
      'services.s6.body': "Polite automatic reminders to customers about overdue invoices, plus a weekly summary for management: who owes what, and how many days late.",
      'calc.opt.mokejimai.title': "Overdue payment reminders",
      'calc.opt.mokejimai.note': "reminders plus a management summary",
      'calc.step2.hint': "Add-ons become available once you pick at least one process.",
      'calc.result.title': "Estimate",
      'parama.for': "Manufacturers only",
      'parama.fig1': "per project",
      'parama.fig2': "of eligible costs",
      'parama.fig3': "application window",
      'process.p4.title': "Maintenance",
      'process.p4.body': "We monitor, update and improve it based on real use. Every month you get a report: how many clients came back, how much money was recovered and how much time was saved.",
      'process.p4.meta': "€99/mo"
    }
  };

  function applyTranslations(lang) {
    var dict = translations[lang] || translations.lt;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined && el.textContent !== dict[key]) {
        el.textContent = dict[key];
      }
    });
    if (dict['meta.title']) document.title = dict['meta.title'];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) metaDesc.setAttribute('content', dict['meta.description']);
    document.querySelectorAll('[data-href-en]').forEach(function (a) {
      if (!a.hasAttribute('data-href-lt')) a.setAttribute('data-href-lt', a.getAttribute('href'));
      a.setAttribute('href', lang === 'en' ? a.getAttribute('data-href-en') : a.getAttribute('data-href-lt'));
    });
    document.documentElement.setAttribute('lang', lang);
    try { document.dispatchEvent(new CustomEvent('procesa:lang', { detail: lang })); } catch (e) {}
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.draft text[data-l]').forEach(function (t) { t.textContent = t.getAttribute('data-l'); });

  var currentLang = document.documentElement.getAttribute('lang') || 'lt';
  applyTranslations(currentLang);

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang === currentLang) return;
      currentLang = lang;
      applyTranslations(lang);
      try { localStorage.setItem('procesa-lang', lang); } catch (e) {}
      if (window.__procesaRecalcCalculator) window.__procesaRecalcCalculator();
    });
  });

  /* Loss calculator: lost clients x average purchases */
  var lossI1 = document.getElementById('loss-i1');
  if (lossI1) (function () {
    var i2 = document.getElementById('loss-i2'), i3 = document.getElementById('loss-i3');
    function eurFmt(v) { return currentLang === 'en' ? '€' + Math.round(v).toLocaleString('en-GB') : formatNumber(v) + ' €'; }
    function pctFmt(v) { return currentLang === 'en' ? v + '%' : v + ' %'; }
    function fill(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
    function calc() {
      var n = +lossI1.value, avg = +i2.value, pct = +i3.value;
      var lost = Math.round(n * pct / 100), eur = lost * avg, back = eur * 0.2;
      document.getElementById('loss-o1').textContent = formatNumber(n);
      document.getElementById('loss-o2').textContent = eurFmt(avg);
      document.getElementById('loss-o3').textContent = pctFmt(pct);
      document.getElementById('loss-n').textContent = formatNumber(lost);
      document.getElementById('loss-eur').textContent = eurFmt(eur);
      document.getElementById('loss-back').textContent = eurFmt(back);
      document.getElementById('loss-formula').textContent = currentLang === 'en'
        ? formatNumber(n) + ' clients × ' + pct + '% = ' + formatNumber(lost) + ' lost × ' + eurFmt(avg) + ' = ' + eurFmt(eur) + '; × 20% = ' + eurFmt(back)
        : formatNumber(n) + ' klientų × ' + pct + ' % = ' + formatNumber(lost) + ' nutolę × ' + eurFmt(avg) + ' = ' + eurFmt(eur) + '; × 20 % = ' + eurFmt(back);
      [lossI1, i2, i3].forEach(fill);
    }
    [lossI1, i2, i3].forEach(function (r) { r.addEventListener('input', calc); });
    document.addEventListener('procesa:lang', calc);
    calc();
  })();

  /* Hero demo video: LT/EN source follows the page language */
  var heroVideo = document.getElementById('hero-video');
  if (heroVideo) (function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { heroVideo.removeAttribute('autoplay'); heroVideo.setAttribute('controls', ''); }
    function setVideo(lang) {
      var l = lang === 'en' ? 'en' : 'lt', src = 'media/demo-' + l + '.mp4?v=3';
      if (heroVideo.getAttribute('src') === src) return;
      heroVideo.setAttribute('poster', 'media/demo-' + l + '.jpg?v=3');
      heroVideo.setAttribute('src', src);
      if (!reduce) { try { var pr = heroVideo.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
    }
    setVideo(currentLang);
    document.addEventListener('procesa:lang', function (e) { setVideo(e.detail); });
  })();

  /* =========================================================
     Theme toggle
     ========================================================= */
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('procesa-theme', next); } catch (e) {}
    });
  }

  /* =========================================================
     Mobile menu
     ========================================================= */
  var burger = document.getElementById('burger');
  var mobileNav = document.getElementById('mobile-nav');

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.setAttribute('inert', '');
  }
  function openMenu() {
    burger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    mobileNav.removeAttribute('inert');
  }
  if (burger && mobileNav) {
    burger.addEventListener('click', function () {
      var isOpen = burger.getAttribute('aria-expanded') === 'true';
      if (isOpen) { closeMenu(); } else { openMenu(); }
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }

  /* =========================================================
     Header scroll shadow
     ========================================================= */
  var header = document.getElementById('site-header');
  var lastScrollWasTop = true;
  function onScroll() {
    var atTop = window.scrollY < 8;
    if (atTop !== lastScrollWasTop) {
      header.style.boxShadow = atTop ? 'none' : '0 6px 18px -12px rgba(27,38,52,0.35)';
      lastScrollWasTop = atTop;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* =========================================================
     Scroll reveals
     ========================================================= */
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* =========================================================
     Count-up counters (fact strip)
     ========================================================= */
  /* Thousands separated by a space, as in Lithuanian; no Intl start-up cost. */
  function formatNumber(n) {
    var str = String(Math.round(n));
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
  function animateCounter(el) {
    var to = parseFloat(el.getAttribute('data-to'));
    var step = parseFloat(el.getAttribute('data-step')) || 1;
    var duration = 800;
    var startTime = null;
    function tick(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = to * eased;
      value = step > 1 ? Math.round(value / step) * step : Math.round(value);
      el.textContent = formatNumber(value);
      if (progress < 1) { requestAnimationFrame(tick); } else { el.textContent = formatNumber(to); }
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll('.counter');
  if (counters.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* Generic live-number animation used by the calculator result */
  function animateValueTo(el, toValue, duration) {
    var fromValue = parseFloat((el.textContent || '0').replace(/[^\d]/g, '')) || 0;
    var startTime = null;
    duration = duration || 500;
    function tick(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(fromValue + (toValue - fromValue) * eased);
      el.textContent = formatNumber(value);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = formatNumber(toValue);
    }
    if (prefersReducedMotion) {
      el.textContent = formatNumber(toValue);
    } else {
      requestAnimationFrame(tick);
    }
  }

  /* =========================================================
     Calculator — order-sheet style estimate
     ========================================================= */
  var STRIP = '<span class="odo__s"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span>';
  function setOdo(el, value) {
    var str = formatNumber(value);
    var target = str.replace(/\D/g, '').split('').map(Number);
    var shape = str.replace(/\d/g, '0');
    var prev = el._digits || [];
    if (el._shape !== shape) {
      /* Rebuild columns; each starts on the digit that sat in the same
         place (counted from the right) and rolls to its new value. */
      var html = '', di = 0, n = target.length;
      for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (/\d/.test(ch)) {
          var start = prev[prev.length - n + di];
          html += '<span class="odo__d">' + STRIP.replace('class="odo__s"', 'class="odo__s" style="transform:translateY(' + (-(start || 0)) + 'em)"') + '</span>';
          di++;
        } else {
          html += '<span class="odo__c">' + (ch === ' ' ? '\u2009' : ch) + '</span>';
        }
      }
      el.innerHTML = html;
      el._shape = shape;
    }
    var strips = el.querySelectorAll('.odo__s');
    var apply = function () { strips.forEach(function (s, idx) { s.style.transform = 'translateY(' + (-target[idx]) + 'em)'; }); };
    if (el._digits) requestAnimationFrame(function () { requestAnimationFrame(apply); }); else apply();
    el._digits = target;
  }

  var calcSection = document.getElementById('skaiciuokle');
  if (calcSection) (function () {
    var processButtons = Array.prototype.slice.call(calcSection.querySelectorAll('.calc-option:not(.calc-option--addon)'));
    var addonButtons = Array.prototype.slice.call(calcSection.querySelectorAll('.calc-option--addon'));
    var addonHint = document.getElementById('calc-addon-hint');
    var maintenanceEchoEl = document.getElementById('calc-maintenance-echo');
    var linesEl = document.getElementById('calc-lines');
    var emptyEl = document.getElementById('calc-empty');
    var minEl = document.getElementById('calc-min');
    var maxEl = document.getElementById('calc-max');
    var weeksEl = document.getElementById('calc-weeks');
    var discountEl = document.getElementById('calc-discount');
    var paramaToggle = document.getElementById('parama-toggle');
    var paramaResult = document.getElementById('calc-parama-result');
    var paramaEligibleEl = document.getElementById('calc-parama-eligible');
    var paramaSmallerEl = document.getElementById('calc-parama-smaller');
    var ctaEl = document.getElementById('calc-cta');
    var receipt = calcSection.querySelector('.receipt');
    var valueEl = calcSection.querySelector('.receipt__value');

    var PARAMA_THRESHOLD = 15000;
    var BUNDLE_DISCOUNT = 0.1;

    /* Mobile dock: keeps the running total visible while the receipt is off screen. */
    var dock = document.getElementById('calc-dock');
    var dockSum = document.getElementById('calc-dock-sum');
    var sectionVisible = false, receiptVisible = false, hasSelection = false;
    function updateDock() {
      if (!dock) return;
      var on = sectionVisible && !receiptVisible && hasSelection && window.innerWidth <= 1080;
      dock.classList.toggle('is-on', on);
      dock.setAttribute('aria-hidden', on ? 'false' : 'true');
      dock.tabIndex = on ? 0 : -1;
    }
    if (dock && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { sectionVisible = e[0].isIntersecting; updateDock(); }, { rootMargin: '-30% 0px -30% 0px' }).observe(calcSection.querySelector('.calculator'));
      new IntersectionObserver(function (e) { receiptVisible = e[0].isIntersecting; updateDock(); }, { threshold: 0.15 }).observe(receipt);
      window.addEventListener('resize', updateDock);
    }

    function dict() { return translations[currentLang] || translations.lt; }
    function pressed(list) { return list.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }); }
    function title(b) { return b.querySelector('.calc-option__title').textContent.trim(); }
    function range(b) { return [parseInt(b.getAttribute('data-price-min'), 10), parseInt(b.getAttribute('data-price-max'), 10)]; }
    function money(a, b) { return (a === b ? formatNumber(a) : formatNumber(a) + '–' + formatNumber(b)) + ' €'; }
    function wk(a, b) { return '~' + a + '–' + b + (currentLang === 'en' ? ' wks' : ' sav.'); }

    function updateAddonAvailability() {
      var any = pressed(processButtons).length > 0;
      addonButtons.forEach(function (b) {
        b.disabled = !any;
        if (!any) b.setAttribute('aria-pressed', 'false');
      });
      if (addonHint) addonHint.hidden = any;
    }

    function computeTermTier(sel) {
      var count = sel.length;
      if (count === 0) return [0, 0];
      var hasAsistentas = sel.some(function (b) { return b.getAttribute('data-id') === 'asistentas'; });
      var hasIntegracija = pressed(addonButtons).some(function (b) { return b.getAttribute('data-id') === 'integracija'; });
      if (count >= 3 || hasAsistentas) return [4, 6];
      if (count === 2 || (count === 1 && hasIntegracija)) return [3, 5];
      return [2, 3];
    }

    function computeTotals(sel, addons) {
      var pMin = 0, pMax = 0, aMin = 0, aMax = 0;
      sel.forEach(function (b) { var r = range(b); pMin += r[0]; pMax += r[1]; });
      var discounted = sel.length >= 2;
      if (discounted) { pMin = Math.round(pMin * (1 - BUNDLE_DISCOUNT)); pMax = Math.round(pMax * (1 - BUNDLE_DISCOUNT)); }
      addons.forEach(function (b) { var r = range(b); aMin += r[0]; aMax += r[1]; });
      var tier = computeTermTier(sel);
      return { min: pMin + aMin, max: pMax + aMax, weeksMin: tier[0], weeksMax: tier[1], discounted: discounted };
    }

    function renderLines(items) {
      var existing = {};
      Array.prototype.forEach.call(linesEl.children, function (li) { existing[li.getAttribute('data-id')] = li; });
      var keep = {};
      items.forEach(function (b, idx) {
        var id = b.getAttribute('data-id');
        keep[id] = true;
        var li = existing[id];
        var r = range(b);
        var isAddon = b.classList.contains('calc-option--addon');
        var text = '<span class="receipt__name">' + (isAddon ? '+ ' : '') + title(b) + '</span><span class="receipt__amt">' + money(r[0], r[1]) + '</span>';
        if (!li || li.classList.contains('is-leaving')) {
          li = document.createElement('li');
          li.setAttribute('data-id', id);
          li.className = 'receipt__line is-entering';
          li.innerHTML = text;
          var next = linesEl.children[idx];
          linesEl.insertBefore(li, next || null);
          requestAnimationFrame(function () { requestAnimationFrame(function () { li.classList.remove('is-entering'); }); });
        } else {
          li.innerHTML = text;
        }
      });
      Object.keys(existing).forEach(function (id) {
        if (!keep[id]) {
          var li = existing[id];
          if (li.classList.contains('is-leaving')) return;
          li.classList.add('is-leaving');
          setTimeout(function () { if (li.parentNode) li.parentNode.removeChild(li); }, prefersReducedMotion ? 0 : 280);
        }
      });
    }

    function buildMailBody(sel, addons, t, maintenance, paramaInterested) {
      var d = dict(), lines = [];
      lines.push(d['calc.mail.processes'] + ': ' + (sel.length ? sel.map(title).join(', ') : d['calc.mail.none']));
      lines.push(d['calc.mail.addons'] + ': ' + (addons.length ? addons.map(title).join(', ') : d['calc.mail.none']));
      lines.push(d['calc.mail.maintenance'] + ': ' + maintenanceLabel(sel.length));
      lines.push('');
      lines.push(d['calc.mail.price'] + ': ' + formatNumber(t.min) + '–' + formatNumber(t.max) + ' €');
      if (t.discounted) lines.push(d['calc.mail.discount']);
      lines.push(d['calc.mail.weeks'] + ': ' + wk(t.weeksMin, t.weeksMax));
      if (paramaInterested) { lines.push(''); lines.push(d['calc.mail.parama']); }
      return lines.join('\r\n');
    }

    function maintenanceLabel(n) {
      var en = currentLang === 'en';
      if (!n) return en ? 'from €99/mo' : 'nuo 99 €/mėn.';
      return en ? '€' + formatNumber(n * 99) + '/mo' : formatNumber(n * 99) + ' €/mėn.';
    }

    function recalc() {
      var sel = pressed(processButtons), addons = pressed(addonButtons);
      var t = computeTotals(sel, addons);
      var empty = sel.length === 0;
      renderLines(sel.concat(addons));
      emptyEl.hidden = !empty;
      receipt.classList.toggle('is-empty', empty);
      setOdo(minEl, t.min);
      setOdo(maxEl, t.max);
      valueEl.setAttribute('aria-label', empty ? dict()['calc.result.empty'] : formatNumber(t.min) + '–' + formatNumber(t.max) + ' €');
      weeksEl.textContent = empty ? '—' : wk(t.weeksMin, t.weeksMax);
      discountEl.hidden = !t.discounted;
      maintenanceEchoEl.textContent = maintenanceLabel(sel.length);

      if (paramaToggle && paramaToggle.checked) {
        paramaResult.hidden = false;
        var big = t.max >= PARAMA_THRESHOLD;
        paramaEligibleEl.hidden = !big;
        paramaSmallerEl.hidden = big;
      } else if (paramaResult) {
        paramaResult.hidden = true;
      }

      if (dockSum) dockSum.textContent = empty ? '—' : formatNumber(t.min) + '–' + formatNumber(t.max) + ' €';
      hasSelection = !empty;
      updateDock();
      if (empty) {
        ctaEl.setAttribute('aria-disabled', 'true');
        ctaEl.setAttribute('href', '#skaiciuokle');
      } else {
        ctaEl.removeAttribute('aria-disabled');
        var body = buildMailBody(sel, addons, t, null, paramaToggle && paramaToggle.checked);
        ctaEl.setAttribute('href', 'mailto:info@procesaa.lt?subject=' + encodeURIComponent(dict()['calc.mail.subject']) + '&body=' + encodeURIComponent(body));
      }
    }

    function toggle(btn, force) {
      var on = force !== undefined ? force : btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      updateAddonAvailability();
      recalc();
    }
    processButtons.concat(addonButtons).forEach(function (btn) {
      btn.addEventListener('click', function () { toggle(btn); });
    });

    if (paramaToggle) paramaToggle.addEventListener('change', recalc);
    ctaEl.addEventListener('click', function (e) { if (ctaEl.getAttribute('aria-disabled') === 'true') e.preventDefault(); });

    window.__procesaRecalcCalculator = function () { recalc(); };
    updateAddonAvailability();
    recalc();

    /* Hero quick-estimate rail: same prices as the full calculator, and
       picking a process there pre-selects it here. */
    var teaserButtons = Array.prototype.slice.call(document.querySelectorAll('.calc-teaser__opt'));
    var teaserMinEl = document.getElementById('teaser-min');
    var teaserMaxEl = document.getElementById('teaser-max');
    teaserButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        teaserButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var id = btn.getAttribute('data-teaser-id');
        var target = processButtons.filter(function (b) { return b.getAttribute('data-id') === id; })[0];
        if (!target) return;
        var r = range(target);
        animateValueTo(teaserMinEl, r[0], 400);
        animateValueTo(teaserMaxEl, r[1], 400);
        if (target.getAttribute('aria-pressed') !== 'true') toggle(target, true);
      });
    });
  })();

  /* =========================================================
     In-view markers for drawn lines (spec strip, grant dates)
     ========================================================= */
  (function () {
    var els = document.querySelectorAll('.spec-strip, .pfig--dates');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* =========================================================
     FAQ accordion
     ========================================================= */
  document.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
  });

  /* =========================================================
     Hero demo — an incoming email becomes order lines.
     Time only advances while the panel is on screen and the tab
     is visible; reduced-motion users get the finished state.
     ========================================================= */
  var SCENARIOS = [
    {
      avatar: 'R', from: 'Rasa', org: 'UAB „Švaros linija“', clock: '08:47',
      body: ['Laba diena, atvežkit ', ['10 dėžių', 1], ' ', ['nitrilinių pirštinių M', 1, true], ' ir ', ['5 rulonus', 2], ' ', ['stretch plėvelės 500 mm', 2, true], '. Jei galima — ', ['iki penktadienio', 0], '. Ačiū!'],
      rows: [
        { name: { lt: 'Nitrilinės pirštinės M, 100 vnt.', en: 'Nitrile gloves M, 100 pcs' }, code: 'PIR-NIT-M', qty: { lt: '10 dėž.', en: '10 box' }, n: 10, price: 5.9 },
        { name: { lt: 'Stretch plėvelė 500 mm, 23 µm', en: 'Stretch film 500 mm, 23 µm' }, code: 'PLV-STR-500', qty: { lt: '5 rul.', en: '5 rolls' }, n: 5, price: 12.4 }
      ]
    },
    {
      avatar: 'T', from: 'Tomas', org: 'UAB „Statmeta“', clock: '09:12',
      body: ['Sveiki, reikėtų ', ['40 vnt.', 1], ' ', ['kvadratinio vamzdžio 40×40×2', 1, true], ' ir ', ['12 lakštų', 2], ' ', ['cinkuotos skardos 2 mm', 2, true], '. Pristatymas į Kauną ', ['kitą savaitę', 0], '.'],
      rows: [
        { name: { lt: 'Vamzdis kvadratinis 40×40×2, 6 m', en: 'Square tube 40×40×2, 6 m' }, code: 'VMZ-40402-6', qty: { lt: '40 vnt.', en: '40 pcs' }, n: 40, price: 23.6 },
        { name: { lt: 'Skarda cinkuota 2 mm, 1250×2500', en: 'Galvanised sheet 2 mm, 1250×2500' }, code: 'SKR-ZN2-1225', qty: { lt: '12 lak.', en: '12 sht' }, n: 12, price: 78 }
      ]
    },
    {
      avatar: 'A', from: 'Anna', org: 'SIA „Baltic Sew“', clock: '10:05',
      body: ['Hello, please send ', ['300 m', 1], ' of ', ['cotton canvas 280 g/m²', 1, true], ', natural, and ', ['1 200 pcs', 2], ' ', ['metal buttons 15 mm', 2, true], '. Delivery to Riga ', ['by 14 March', 0], '.'],
      rows: [
        { name: { lt: 'Medvilninis brezentas 280 g/m², natūralus', en: 'Cotton canvas 280 g/m², natural' }, code: 'AUD-CNV-280N', qty: { lt: '300 m', en: '300 m' }, n: 300, price: 4.85 },
        { name: { lt: 'Metalinės sagos 15 mm', en: 'Metal buttons 15 mm' }, code: 'SAG-MET-15', qty: { lt: '1 200 vnt.', en: '1,200 pcs' }, n: 1200, price: 0.09 }
      ]
    }
  ];

  function fmtMoney(v) {
    if (currentLang === 'en') {
      return '€' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return v.toLocaleString('lt-LT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/[   ]/g, ' ') + ' €';
  }

  var demo = document.getElementById('demo');
  if (demo) (function () {
    var bodyEl = document.getElementById('demo-body');
    var rowsEl = document.getElementById('demo-rows');
    var stepsEl = document.getElementById('demo-steps');
    var stepItems = stepsEl ? Array.prototype.slice.call(stepsEl.children) : [];
    var clientEl = document.getElementById('demo-client');
    var clientNameEl = document.getElementById('demo-client-name');
    var totalEl = document.getElementById('demo-total');
    var fromEl = document.getElementById('demo-from');
    var orgEl = document.getElementById('demo-org');
    var avatarEl = document.getElementById('demo-avatar');
    var clockEl = document.getElementById('demo-clock');
    var current = null;
    var currentTotal = 0;

    var inView = false;
    var playing = function () { return inView && !document.hidden; };

    /* A sleep that only counts time while the demo is actually visible. */
    function wait(ms) {
      return new Promise(function (resolve) {
        var left = ms, last = performance.now();
        (function tick() {
          var now = performance.now();
          if (playing()) left -= (now - last);
          last = now;
          if (left <= 0) resolve();
          else setTimeout(tick, Math.min(left, 120));
        })();
      });
    }

    function setSteps(n) {
      stepsEl.style.setProperty('--p', n / 4);
      stepItems.forEach(function (li, i) {
        li.classList.toggle('is-done', i < n);
        li.classList.toggle('is-current', i === Math.max(n - 1, 0));
      });
    }

    function rowHTML(r, i) {
      var sum = r.n * r.price;
      return '<span class="c-n"><i>' + (i + 1) + '</i></span>' +
        '<span class="c-item"><b data-row-name>' + r.name[currentLang] + '</b><code>' + r.code + '</code></span>' +
        '<span class="c-qty" data-row-qty>' + r.qty[currentLang] + '</span>' +
        '<span class="c-price" data-row-price>' + fmtMoney(r.price) + '</span>' +
        '<span class="c-sum" data-row-sum>' + fmtMoney(sum) + '</span>';
    }

    function buildBody(sc) {
      bodyEl.textContent = '';
      return sc.body.map(function (seg) {
        var isTok = Array.isArray(seg);
        var span = document.createElement('span');
        var text = document.createTextNode('');
        span.appendChild(text);
        if (isTok) {
          span.className = 'tok';
          span.setAttribute('data-row', seg[1]);
          if (seg[2]) {
            var n = document.createElement('span');
            n.className = 'tok__n';
            n.textContent = seg[1];
            span.appendChild(n);
            span.setAttribute('data-n', '1');
          }
        }
        bodyEl.appendChild(span);
        return { el: span, text: text, full: isTok ? seg[0] : seg };
      });
    }

    function setMeta(sc) {
      fromEl.textContent = sc.from;
      orgEl.textContent = sc.org;
      avatarEl.textContent = sc.avatar;
      clockEl.textContent = sc.clock;
      clientNameEl.textContent = sc.org;
    }

    function reset() {
      demo.classList.remove('is-ready');
      clientEl.classList.remove('is-in');
      rowsEl.textContent = '';
      bodyEl.textContent = '';
      currentTotal = 0;
      totalEl.textContent = fmtMoney(0);
      setSteps(0);
    }

    function countTo(el, to, ms) {
      return new Promise(function (resolve) {
        var start = null;
        function tick(now) {
          if (start === null) start = now;
          var p = Math.min((now - start) / ms, 1);
          var e = 1 - Math.pow(1 - p, 3);
          el.textContent = fmtMoney(to * e);
          if (p < 1) requestAnimationFrame(tick); else { el.textContent = fmtMoney(to); resolve(); }
        }
        requestAnimationFrame(tick);
      });
    }

    function renderFinal(sc) {
      reset();
      current = sc;
      setMeta(sc);
      var segs = buildBody(sc);
      segs.forEach(function (s) { s.text.nodeValue = s.full; });
      bodyEl.querySelectorAll('.tok').forEach(function (t) { t.classList.add('is-found', 'is-linked'); });
      clientEl.classList.add('is-in');
      sc.rows.forEach(function (r, i) {
        var row = document.createElement('div');
        row.className = 'demo__row is-in';
        row.innerHTML = rowHTML(r, i);
        rowsEl.appendChild(row);
        currentTotal += r.n * r.price;
      });
      totalEl.textContent = fmtMoney(currentTotal);
      setSteps(4);
      demo.classList.add('is-ready');
    }

    async function play(sc) {
      reset();
      current = sc;
      setMeta(sc);
      await wait(350);

      var segs = buildBody(sc);
      var caret = document.createElement('span');
      caret.className = 'caret';
      for (var s = 0; s < segs.length; s++) {
        var seg = segs[s];
        seg.el.insertBefore(caret, seg.el.firstChild.nextSibling);
        for (var c = 0; c < seg.full.length; c++) {
          seg.text.nodeValue += seg.full[c];
          var ch = seg.full[c];
          var d = 24 + Math.random() * 22;
          if (ch === ',' || ch === '.' || ch === '!') d += 170;
          await wait(d);
        }
      }
      await wait(250);
      caret.remove();
      setSteps(1);
      await wait(450);

      var toks = Array.prototype.slice.call(bodyEl.querySelectorAll('.tok'));
      for (var t = 0; t < toks.length; t++) {
        toks[t].classList.add('is-found');
        await wait(190);
      }
      setSteps(2);
      await wait(500);
      clientEl.classList.add('is-in');
      await wait(600);
      setSteps(3);
      await wait(250);

      for (var r = 0; r < sc.rows.length; r++) {
        var row = document.createElement('div');
        row.className = 'demo__row';
        row.innerHTML = rowHTML(sc.rows[r], r);
        rowsEl.appendChild(row);
        void row.offsetWidth;
        row.classList.add('is-in');
        bodyEl.querySelectorAll('.tok[data-row="' + (r + 1) + '"]').forEach(function (el) { el.classList.add('is-linked'); });
        currentTotal += sc.rows[r].n * sc.rows[r].price;
        await wait(800);
      }
      await countTo(totalEl, currentTotal, 650);
      setSteps(4);
      demo.classList.add('is-ready');
      await wait(4600);
      demo.classList.add('is-fading');
      await wait(480);
      demo.classList.remove('is-fading');
    }

    var started = false;
    async function loop() {
      var i = 0;
      while (true) {
        await play(SCENARIOS[i % SCENARIOS.length]);
        i++;
      }
    }

    document.addEventListener('procesa:lang', function () {
      if (!current) return;
      var rows = rowsEl.querySelectorAll('.demo__row');
      rows.forEach(function (row, i) {
        var r = current.rows[i];
        if (!r) return;
        row.querySelector('[data-row-name]').textContent = r.name[currentLang];
        row.querySelector('[data-row-qty]').textContent = r.qty[currentLang];
        row.querySelector('[data-row-price]').textContent = fmtMoney(r.price);
        row.querySelector('[data-row-sum]').textContent = fmtMoney(r.n * r.price);
      });
      totalEl.textContent = fmtMoney(currentTotal);
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      inView = true;
      renderFinal(SCENARIOS[0]);
      return;
    }

    reset();
    setMeta(SCENARIOS[0]);
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && !started) {
        started = true;
        setTimeout(loop, 900);
      }
    }, { threshold: 0.25 }).observe(demo);
  })();

  /* =========================================================
     Segmented control thumb (quick estimate rail)
     ========================================================= */
  var seg = document.getElementById('teaser-seg');
  if (seg) (function () {
    var thumb = seg.querySelector('.seg__thumb');
    function place(animate) {
      var btn = seg.querySelector('[aria-pressed="true"]');
      if (!btn || !thumb) return;
      if (!animate) thumb.style.transition = 'none';
      thumb.style.width = btn.offsetWidth + 'px';
      thumb.style.height = btn.offsetHeight + 'px';
      thumb.style.transform = 'translate(' + btn.offsetLeft + 'px,' + btn.offsetTop + 'px)';
      if (!animate) { void thumb.offsetWidth; thumb.style.transition = ''; }
    }
    seg.addEventListener('click', function (e) {
      if (e.target.closest('.seg__opt')) requestAnimationFrame(function () { place(true); });
    });
    window.addEventListener('resize', function () { place(false); });
    document.addEventListener('procesa:lang', function () { place(false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); });
    place(false);
  })();



  /* =========================================================
     Motion layer — GSAP is loaded after the page has rendered,
     in idle time, so it never competes with the first paint.
     ========================================================= */
  function initMotion() {
    /* =========================================================
       Story — pinned, scrubbed scene on desktop; simple reveals
       on smaller screens and for reduced motion.
       ========================================================= */
    var story = document.getElementById('kaip');
    if (story) (function () {
      var clock = document.getElementById('story-clock');
      var manualRows = story.querySelectorAll('.ledger--manual .ledger__row');
      var autoRows = story.querySelectorAll('.ledger--auto .ledger__row');
      var ledgerManual = story.querySelector('.ledger--manual');
      var ledgerAuto = story.querySelector('.ledger--auto');
      var fillManual = story.querySelector('.sbar--manual .sbar__track i');
      var fillAuto = story.querySelector('.sbar--auto .sbar__track i');
      var bars = story.querySelector('.story__bars');
      var week = story.querySelector('.story__week');
      var sums = story.querySelectorAll('.ledger__sum');
      var steps = [2, 3, 2, 2, 1];

      function fmtClock(min) {
        var total = Math.round(min * 60);
        var m = Math.floor(total / 60), s = total % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      }

      function simpleReveal() {
        if (!('IntersectionObserver' in window) || prefersReducedMotion) {
          story.querySelectorAll('.ledger, .story__bars').forEach(function (el) { el.classList.add('is-in'); });
          return;
        }
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
          });
        }, { threshold: 0.3 });
        story.querySelectorAll('.ledger, .story__bars').forEach(function (el) { io.observe(el); });
      }

      if (!(window.gsap && window.ScrollTrigger) || prefersReducedMotion) { simpleReveal(); return; }

      var mm = gsap.matchMedia();
      mm.add('(min-width: 981px) and (min-height: 640px)', function () {
        story.classList.add('story--pinned');
        var t = { v: 0 };
        var render = function () { clock.textContent = fmtClock(t.v); };

        gsap.set(manualRows, { opacity: 0, y: 14 });
        gsap.set(autoRows, { opacity: 0, y: 14 });
        gsap.set(ledgerAuto, { opacity: 0, y: 40 });
        gsap.set(sums, { opacity: 0 });
        gsap.set(week, { opacity: 0, y: 10 });
        gsap.set(fillManual, { '--f': 0 });
        gsap.set(fillAuto, { '--f': 0 });
        gsap.set(manualRows, { '--s': 0 });
        render();

        var tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: story,
            start: 'top top',
            end: '+=230%',
            pin: story.querySelector('.story__pin'),
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        var acc = 0;
        manualRows.forEach(function (row, i) {
          acc += steps[i];
          var at = i * 0.9;
          tl.to(row, { opacity: 1, y: 0, duration: 0.6 }, at)
            .to(t, { v: acc, duration: 0.9, ease: 'none', onUpdate: render }, at)
            .to(fillManual, { '--f': acc / 10, duration: 0.9, ease: 'none' }, at);
        });
        tl.to(sums[0], { opacity: 1, duration: 0.5 }, 4.6)
          .to({}, { duration: 0.8 })
          .to(manualRows, { '--s': 1, opacity: 0.45, duration: 0.5, stagger: 0.12, ease: 'power1.inOut' }, 6)
          .to(ledgerManual, { opacity: 0, y: -36, duration: 0.8, ease: 'power2.in' }, 7)
          .to(ledgerAuto, { opacity: 1, y: 0, duration: 0.8 }, 7.4)
          .to(autoRows, { opacity: 1, y: 0, duration: 0.5, stagger: 0.18 }, 7.6)
          .to(t, { v: 2, duration: 1.2, ease: 'power1.inOut', onUpdate: render }, 7.6)
          .fromTo(fillAuto, { '--f': 0 }, { '--f': 0.2, duration: 1.2 }, 7.6)
          .to(sums[1], { opacity: 1, duration: 0.5 }, 8.6)
          .to(week, { opacity: 1, y: 0, duration: 0.6 }, 9)
          .to({}, { duration: 1 });

        return function () {
          story.classList.remove('story--pinned');
          gsap.set([manualRows, autoRows, ledgerAuto, ledgerManual, sums, week, fillManual, fillAuto], { clearProps: 'all' });
        };
      });
      mm.add('(max-width: 980px), (max-height: 639px)', function () {
        simpleReveal();
      });
    })();

    if (window.ScrollTrigger) {
      ScrollTrigger.addEventListener('refresh', function () { document.dispatchEvent(new CustomEvent('procesa:remeasure')); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
      ScrollTrigger.refresh();
    }
  }


  /* =========================================================
     Parallax + drawn lines — one passive scroll listener with
     eased catch-up (the "slow float"), no library needed.
     ========================================================= */
  function initDrift() {
    if (prefersReducedMotion) return;
    var items = [];
    document.querySelectorAll('[data-parallax]').forEach(function (el) {
      items.push({ el: el, sec: el.closest('section') || el.closest('footer') || document.body, k: parseFloat(el.getAttribute('data-parallax')) * 0.55, cur: 0, mode: 'y' });
    });
    document.querySelectorAll('[data-parallax-self]').forEach(function (el) {
      items.push({ el: el.querySelector('.demo__chrome') || el, sec: el.closest('section'), k: parseFloat(el.getAttribute('data-parallax-self')), cur: 0, mode: 'y' });
    });
    var processLine = document.querySelector('.process__line i');
    if (processLine) items.push({ el: processLine, sec: document.querySelector('.process'), cur: 0, mode: 'draw', a: 0.8, b: 0.6, useBottom: true });
    var tline = document.querySelector('.timeline');
    if (tline) items.push({ el: tline, sec: tline, cur: 0, mode: 'draw', a: 0.75, b: 0.55, useBottom: true });
    if (!items.length) return;

    var vh = window.innerHeight, geo = new Map(), raf = null;
    function measure() {
      vh = window.innerHeight;
      geo.clear();
      items.forEach(function (it) {
        if (geo.has(it.sec)) return;
        var r = it.sec.getBoundingClientRect();
        geo.set(it.sec, { top: r.top + window.scrollY, h: r.height });
      });
    }
    function target(it) {
      var g = geo.get(it.sec), y = window.scrollY;
      if (it.mode === 'draw') {
        var start = g.top - vh * it.a, end = g.top + g.h - vh * it.b;
        return Math.min(Math.max((y - start) / (end - start), 0), 1);
      }
      var first = it.sec.classList && it.sec.classList.contains('hero');
      var s0 = first ? g.top : g.top - vh, s1 = g.top + g.h;
      var p = Math.min(Math.max((y - s0) / (s1 - s0), 0), 1);
      return p * it.k * vh;
    }
    function frame() {
      var moving = false;
      items.forEach(function (it) {
        var t = target(it);
        var d = t - it.cur;
        if (Math.abs(d) > (it.mode === 'draw' ? 0.001 : 0.15)) { it.cur += d * 0.09; moving = true; } else it.cur = t;
        if (it.mode === 'draw') it.el.style.setProperty('--draw', it.cur.toFixed(4));
        else it.el.style.transform = 'translate3d(0,' + it.cur.toFixed(2) + 'px,0)';
      });
      raf = moving ? requestAnimationFrame(frame) : null;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    measure();
    items.forEach(function (it) { it.cur = target(it); });
    frame();
    window.addEventListener('scroll', kick, { passive: true });
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { measure(); kick(); }, 150); });
    window.addEventListener('load', function () { measure(); kick(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); kick(); });
    /* Layout below can shift when the desktop story pins; re-measure then. */
    document.addEventListener('procesa:remeasure', function () { measure(); kick(); });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement('script');
      el.src = src; el.async = false;
      el.onload = resolve; el.onerror = reject;
      document.head.appendChild(el);
    });
  }
  function bootMotion() {
    initDrift();
    var wantsPin = window.matchMedia('(min-width: 981px) and (min-height: 640px)').matches;
    if (prefersReducedMotion || !wantsPin) { initMotion(); return; }
    loadScript('vendor/gsap.min.js')
      .then(function () { return loadScript('vendor/ScrollTrigger.min.js'); })
      .then(initMotion, initMotion);
  }
  var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 200); };
  if (document.readyState === 'complete') idle(bootMotion, { timeout: 1500 });
  else window.addEventListener('load', function () { idle(bootMotion, { timeout: 1500 }); });
})();
