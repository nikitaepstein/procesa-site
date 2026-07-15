(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     i18n
     ========================================================= */
  var translations = {
    lt: {
      'meta.title': 'Procesa — DI sprendimai gamybos įmonėms | ES parama iki 70 000 €',
      'meta.description': 'Diegiame dirbtinio intelekto sprendimus gamybos įmonėms — užklausų apdorojimas, sąmatos, dokumentai. Padedame pasiruošti ES paramai iki 70 000 € nuo 2027 m.',
      'a11y.skip': 'Praleisti į turinį',
      'nav.paslaugos': 'Paslaugos',
      'nav.skaiciuokle': 'Skaičiuoklė',
      'nav.parama': 'ES parama',
      'nav.kainos': 'Kainos',
      'nav.kontaktai': 'Kontaktai',
      'nav.cta': 'Nemokamas įvertinimas',
      'hero.eyebrow': 'DI SPRENDIMAI GAMYBOS IR PREKYBOS ĮMONĖMS',
      'hero.h1_1': 'Automatizuojame procesus,',
      'hero.h1_2': 'kurie kasdien valgo Jūsų',
      'hero.h1_3': 'komandos laiką',
      'hero.lead': 'Užklausų apdorojimas, pasiūlymų ruošimas, dokumentų paketai — diegiame dirbtinio intelekto sprendimus, kurie atsiperka per kelis mėnesius. Ir padedame pasiruošti ES paramai iki 70 000 €.',
      'hero.cta1': 'Susitarti dėl pokalbio',
      'hero.cta2': 'Apie ES paramą',
      'hero.calc.kicker': 'SKAIČIUOKLĖ',
      'hero.calc.question': 'Kiek kainuotų automatizavimas jūsų įmonei?',
      'hero.calc.pricelabel': 'Orientacinė kaina',
      'hero.calc.cta': 'Tikslus paskaičiavimas',
      'facts.unit1': 'sav.',
      'facts.label1': 'nuo pokalbio iki veikiančio sprendimo',
      'facts.unit2': 'mėn.',
      'facts.label2': 'tipinis sprendimo atsipirkimas',
      'facts.upto': 'iki',
      'facts.label3': 'ES parama gamybos MVĮ nuo 2027 m. sausio',
      'honesty.title': 'Ar jums tikrai reikia DI?',
      'honesty.body': 'Ne kiekvienam verslui automatizavimas apsimoka — ir mes tai pasakome atvirai. Jei gaunate mažiau nei 30–50 užklausų per mėnesį, o rutininiai darbai atima mažiau nei valandą per dieną — DI sprendimas jums greičiausiai bus brangi dekoracija, ir mes taip ir pasakysime per pirmą pokalbį. Bet jei jūsų žmonės kasdien perrašinėja duomenis iš laiškų, ruošia pasiūlymus ranka ar atsakinėja į tuos pačius klausimus — skaičiuokite toliau.',
      'services.tag': 'PASLAUGOS',
      'services.title': 'Ką automatizuojame.',
      'services.lead': 'Ne abstraktus „dirbtinis intelektas“, o konkretūs procesai, kuriuos Jūsų žmonės šiandien daro rankomis.',
      'services.s1.cat': 'PARDAVIMAI',
      'services.s1.title': 'Užklausų apdorojimas',
      'services.s1.body': 'DI asistentas perskaito gaunamas užklausas — el. paštu ar iš svetainės, bet kokia kalba — atpažįsta pozicijas, kiekius ir specifikacijas, ir perduoda struktūruotus duomenis Jūsų komandai.',
      'services.s1.metriclabel': 'Atsakymo laikas:',
      'services.s1.metric': 'nuo dienų iki minučių',
      'services.s2.cat': 'SĄMATOS',
      'services.s2.title': 'Pasiūlymų ir sąmatų ruošimas',
      'services.s2.body': 'Individualūs užsakymai reikalauja individualių skaičiavimų. DI įrankis pagal užklausą parengia pasiūlymo juodraštį pagal Jūsų kainodarą — vadybininkas ar inžinierius tik peržiūri ir išsiunčia.',
      'services.s3.cat': 'DOKUMENTAI',
      'services.s3.title': 'Dokumentų paketai užsakymams',
      'services.s3.body': 'Sąskaitos, važtaraščiai, kokybės deklaracijos, eksporto dokumentai — generuojami automatiškai iš užsakymo duomenų, be perrašinėjimo ranka.',
      'services.s4.cat': 'APTARNAVIMAS',
      'services.s4.title': 'Klientų klausimai 24/7',
      'services.s4.body': 'Pasikartojantys klausimai — likučiai, terminai, priežiūra, garantija — atsakomi automatiškai lietuvių ir anglų kalbomis. Sudėtingesni perduodami žmogui su visu kontekstu.',
      'calc.tag': 'SKAIČIUOKLĖ',
      'calc.title': 'Kiek kainuotų jūsų sprendimas?',
      'calc.lead': 'Pasirinkite, kas aktualu — kaina ir terminas persiskaičiuoja gyvai. Tai orientacinis įvertinimas, tikslų gausite po nemokamo pokalbio.',
      'calc.step1.title': 'Ką norite automatizuoti?',
      'calc.step1.hint': '(galima kelis)',
      'calc.opt.uzklausos.title': 'Užklausų apdorojimas',
      'calc.opt.pasiulymai.title': 'Pasiūlymų ir sąmatų ruošimas',
      'calc.opt.dokumentai.title': 'Dokumentų generavimas',
      'calc.opt.asistentas.title': 'Klientų aptarnavimo asistentas 24/7',
      'calc.step2.title': 'Priedai',
      'calc.addon.kalbos.title': 'Kelios kalbos',
      'calc.addon.integracija.title': 'Integracija su ERP / esama sistema',
      'calc.addon.mokymai.title': 'Komandos mokymai',
      'calc.step3.title': 'Mėnesinė priežiūra',
      'calc.step3.hint': 'Įeina: sprendimo stebėjimas, atnaujinimai ir mėnesio ataskaita, kiek valandų sutaupyta.',
      'calc.result.total': 'Viso (vienkartinis diegimas)',
      'calc.result.from': 'nuo',
      'calc.result.weeks': 'Terminas',
      'calc.result.maintenance': 'Mėnesinė priežiūra',
      'calc.result.empty': 'Pasirinkite bent vieną procesą',
      'calc.parama.question': 'Ar jūsų įmonė gamybinė (EVRK C), veikia 2+ metus, o pajamos viršija 145 000 €?',
      'calc.parama.eligible': 'Jūsų projektas gali atitikti ES paramą (kvietimas 02-132-K, 2027 m. sausis). Kompleksiniams projektams nuo ~21 000 € parama gali dengti dalį investicijos. Galutinis finansavimo intensyvumas bus paskelbtas 2026 m. rudenį — nemokamai patikriname jūsų atitikimą.',
      'calc.parama.smaller': 'Mažesni sprendimai diegiami be paramos — jie atsiperka patys per 3–5 mėn.',
      'calc.cta': 'Gauti tikslų pasiūlymą',
      'calc.disclaimer': 'Kainos orientacinės. Tiksli — po nemokamo pokalbio, atsakome per 24 val.',
      'calc.mail.subject': 'Pasiūlymo užklausa iš skaičiuoklės',
      'calc.mail.processes': 'Pasirinkti procesai',
      'calc.mail.addons': 'Priedai',
      'calc.mail.none': 'nepasirinkta',
      'calc.mail.maintenance': 'Mėnesinė priežiūra',
      'calc.mail.price': 'Orientacinė kaina',
      'calc.mail.weeks': 'Terminas',
      'calc.mail.parama': 'Domina ES parama',
      'parama.tag': 'ES PARAMA',
      'parama.title': 'ES parama: valstybė dengia dalį diegimo',
      'parama.lead': '2027 m. sausį atsidaro kvietimas „Dirbtinio intelekto sprendimų diegimas“ gamybos įmonėms. Mes sekame sąlygas, ruošiame paraiškas ir diegiame pačius sprendimus — visas procesas vienose rankose.',
      'parama.t1.date': 'DABAR — 2026 RUDUO',
      'parama.t1.title': 'Procesų įvertinimas ir pasiruošimas',
      'parama.t1.body': 'Peržiūrime Jūsų procesus, įvertiname atitikimą kriterijams ir suplanuojame projektą. Mažesnius sprendimus, kurie atsiperka patys, galima diegti jau dabar.',
      'parama.t2.date': '2026 RUDUO',
      'parama.t2.title': 'Skelbiamos galutinės sąlygos',
      'parama.t2.body': 'Paskelbus kvietimo aprašą, patiksliname paraišką pagal galutinius kriterijus — kol kiti tik pradeda skaityti.',
      'parama.t3.date': '2027-01-29',
      'parama.t3.title': 'Paraiškų priėmimas',
      'parama.t3.body': 'Jūsų dokumentai pateikiami pirmosiomis kvietimo dienomis. Atranka konkursinė — pasiruošimas iš anksto yra realus pranašumas.',
      'parama.criteria.title': 'Pagrindiniai kriterijai gavėjams',
      'parama.criteria.c1': 'Gamybos įmonė (apdirbamoji gamyba — EVRK C sekcija)',
      'parama.criteria.c2': 'Veikia ne trumpiau kaip 2 metus',
      'parama.criteria.c3': 'Metinės pajamos ne mažesnės kaip 145 000 €',
      'parama.criteria.c4': 'MVĮ statusas (iki 250 darbuotojų)',
      'parama.criteria.c5': 'Be skolų VMI ir Sodrai',
      'parama.criteria.footnote': 'Pagal ankstesnio analogiško kvietimo (Nr. 02-126-K) sąlygas. Galutiniai 2027 m. kvietimo kriterijai bus paskelbti 2026 m. rudenį. Nemokamai patikriname, ar Jūsų įmonė atitinka.',
      'pricing.tag': 'KAINOS',
      'pricing.title': 'Aiškios kainos, be paslėptų mokesčių.',
      'pricing.p1.name': 'Vienas procesas',
      'pricing.p1.f1': '1 konkretus procesas',
      'pricing.p1.f2': 'Lietuvių k. optimizacija',
      'pricing.p1.f3': '2–3 sav. diegimas',
      'pricing.p1.f4': 'Mokymai komandai',
      'pricing.p2.name': 'DI asistentas',
      'pricing.p2.f1': 'Apmokytas ant jūsų duomenų',
      'pricing.p2.f2': 'Lietuvių ir anglų kalbomis',
      'pricing.p2.f3': 'Integracija į svetainę ar el. paštą',
      'pricing.p2.f4': '3–5 sav. diegimas',
      'pricing.badge': 'ES parama',
      'pricing.p3.name': 'Kompleksinė skaitmenizacija',
      'pricing.p3.f1': 'Keli procesai ir integracijos',
      'pricing.p3.f2': 'Tinka ES paramai — Jūsų dalis gali būti nuo ~50 %',
      'pricing.p3.f3': '8–12 sav. diegimas',
      'pricing.footnote': '+ mėnesinė priežiūra 200–400 €/mėn. Jokių paslėptų mokesčių.',
      'process.tag': 'PROCESAS',
      'process.title': 'Kaip dirbame.',
      'process.lead': 'Trys žingsniai nuo pirmo pokalbio iki veikiančio sprendimo. Pradžia Jums nekainuoja nieko.',
      'process.p1.title': 'Pokalbis',
      'process.p1.body': 'Atvažiuojame pas Jus arba susiskambiname. Išsiaiškiname, kaip šiandien vyksta procesai ir kur dingsta daugiausiai laiko.',
      'process.p1.meta': '30 min · nemokamai',
      'process.p2.title': 'Įvertinimas su skaičiais',
      'process.p2.body': 'Parengiame konkretų įvertinimą: kiek valandų ir eurų per mėnesį galima susigrąžinti, ką siūlome automatizuoti pirmiausia ir ar tinkate ES paramai.',
      'process.p2.meta': '3–5 d. · nemokamai',
      'process.p3.title': 'Diegimas ir priežiūra',
      'process.p3.body': 'Sprendimą diegiame neliečiant Jūsų esamų sistemų, apmokome komandą ir toliau prižiūrime. Galutinį žodį visada turi Jūsų žmogus.',
      'process.p3.meta': '2–4 sav.',
      'why.tag': 'KODĖL MES',
      'why.title': 'Kodėl mes.',
      'why.c1.title': 'Gamyba — mūsų fokusas',
      'why.c1.body': 'Dirbame ne „su visais“, o su gamybos ir didmenos įmonėmis: sąmatos, užsakymai, eksporto dokumentai — suprantame šiuos procesus iš vidaus.',
      'why.c2.title': 'Parama ir diegimas vienose rankose',
      'why.c2.body': 'Nesame nei „tik konsultantai“, nei „tik programuotojai“. Įvertiname, parengiame paraišką ir įdiegiame sprendimą — be tarpininkų grandinės.',
      'why.c3.title': 'Fiksuotos kainos, aiškus atsipirkimas',
      'why.c3.body': 'Prieš pradedant darbus žinote tikslią kainą ir numatomą sutaupymą. Sprendimai nuo 1 500 €. Prieš pradedant — aiški investicijos grąža skaičiais.',
      'why.c4.title': 'Dirbame lietuviškai, atvažiuojame patys',
      'why.c4.body': 'Susitinkame Jūsų gamykloje — Jonavoje, Marijampolėje ar Varėnoje. Kalbame lietuvių, anglų ir rusų kalbomis.',
      'team.tag': 'KAS MES',
      'team.title': 'Kas mes.',
      'team.intro': 'Esame dviejų žmonių komanda — procesai ir technologijos vienose rankose. Dirbame be tarpininkų: tie patys žmonės, kurie įvertina Jūsų procesus, paruošia paraišką ir įdiegia sprendimą.',
      'team.a.title': 'Procesai ir ES parama',
      'team.a.body': 'Finansų ir verslo procesų specialistas. Analizuoja įmonių procesus, rengia paraiškas ES paramai, veda projektus nuo pirmo pokalbio iki rezultato. Kalba lietuvių, anglų ir rusų kalbomis.',
      'team.b.title': 'Technologijos ir diegimas',
      'team.b.body': 'DI sprendimų inžinierius. Kuria ir diegia automatizavimo sprendimus, integruoja juos į įmonės darbo eigą ir prižiūri po paleidimo.',
      'faq.tag': 'D.U.K.',
      'faq.title': 'Dažniausiai užduodami klausimai.',
      'faq.q1.q': 'Kiek kainuoja DI sprendimas?',
      'faq.q1.a': 'Vieno proceso automatizavimas — nuo 1 500 €. DI asistentas — nuo 2 500 €. Kompleksinė skaitmenizacija — nuo 15 000 €, jai gali būti taikoma ES parama. Prie projekto prisideda mėnesinė priežiūra 200–400 €. Tiksli kaina — po nemokamo pokalbio.',
      'faq.q2.q': 'Ar DI supranta lietuviškai?',
      'faq.q2.a': 'Taip. Šiuolaikiniai modeliai puikiai supranta ir rašo lietuviškai. Visus sprendimus papildomai optimizuojame lietuvių kalbai ir jūsų srities terminologijai.',
      'faq.q3.q': 'Kas yra ES parama ir ar mano įmonė tinka?',
      'faq.q3.a': '2027 m. sausį planuojamas kvietimas „DI sprendimų diegimas“ (Nr. 02-132-K): iki 70 000 € gamybos MVĮ. Pagrindiniai kriterijai pagal ankstesnį kvietimą: gamybos veikla, 2+ metai, pajamos nuo 145 000 €. Nemokamai patikriname jūsų atitikimą — galutinės sąlygos bus paskelbtos rudenį.',
      'faq.q4.q': 'Ar reikės keisti mūsų esamas sistemas?',
      'faq.q4.a': 'Ne. Sprendimai diegiami šalia esamų sistemų ir jungiasi prie jų — nieko perrašinėti nereikia.',
      'faq.q5.q': 'Kiek trunka diegimas?',
      'faq.q5.a': 'Vienas procesas — 2–3 savaitės. Asistentas — 3–5 savaitės. Kompleksiniai projektai — 8–12 savaičių.',
      'faq.q6.q': 'Ar DI pakeis mūsų darbuotojus?',
      'faq.q6.a': 'Ne — jis perima rutiną: duomenų suvedimą, juodraščius, tipinius atsakymus. Galutinį žodį visada turi jūsų žmogus. Darbuotojai gauna laiko darbams, kurie kuria vertę.',
      'faq.q7.q': 'Kas prižiūri sprendimą po paleidimo?',
      'faq.q7.a': 'Mes. Mėnesinė priežiūra apima stebėjimą, atnaujinimus ir patobulinimus pagal realų naudojimą + mėnesio ataskaitą, kiek valandų sutaupyta.',
      'contact.title': 'Pradėkime nuo pusvalandžio pokalbio',
      'contact.body': 'Papasakosite, kaip vyksta Jūsų procesai — mes parodysime, ką galima automatizuoti ir kiek tai sutaupytų. Jokių įsipareigojimų. Jei matysime prasmę — iki sausio paruošime ir paraišką ES paramai.',
      'contact.phone_label': 'Telefonas',
      'contact.email_label': 'El. paštas',
      'contact.hours_label': 'Darbo laikas',
      'contact.hours_value': 'I–V 8:00–18:00',
      'contact.region_label': 'Regionas',
      'contact.region_value': 'Visa Lietuva — atvažiuojame patys',
      'footer.tagline': 'DI sprendimai ir ES paramos konsultacijos'
    },
    en: {
      'meta.title': 'Procesa — AI solutions for manufacturers | EU grant up to €70,000',
      'meta.description': 'We deploy AI solutions for manufacturing companies — inquiry handling, quotes, documents. We help you prepare for EU grant funding up to €70,000 from 2027.',
      'a11y.skip': 'Skip to content',
      'nav.paslaugos': 'Services',
      'nav.skaiciuokle': 'Calculator',
      'nav.parama': 'EU grant',
      'nav.kainos': 'Pricing',
      'nav.kontaktai': 'Contact',
      'nav.cta': 'Free assessment',
      'hero.eyebrow': 'AI SOLUTIONS FOR MANUFACTURERS AND TRADERS',
      'hero.h1_1': 'We automate the processes',
      'hero.h1_2': 'that quietly eat your team’s',
      'hero.h1_3': 'time, every single day',
      'hero.lead': 'Inquiry handling, quote preparation, document packs — we build AI solutions that pay for themselves within months. And we help you prepare for EU grant funding up to €70,000.',
      'hero.cta1': 'Book a call',
      'hero.cta2': 'About the EU grant',
      'hero.calc.kicker': 'CALCULATOR',
      'hero.calc.question': 'What would automation cost your company?',
      'hero.calc.pricelabel': 'Estimated price',
      'hero.calc.cta': 'Get a precise estimate',
      'facts.unit1': 'wks',
      'facts.label1': 'from first call to a working solution',
      'facts.unit2': 'mo.',
      'facts.label2': 'typical payback period',
      'facts.upto': 'up to',
      'facts.label3': 'EU grant for manufacturing SMEs from Jan 2027',
      'honesty.title': 'Do you actually need AI?',
      'honesty.body': 'Automation doesn’t pay off for every business — and we’ll say so plainly. If you get fewer than 30–50 inquiries a month, and routine work takes less than an hour a day, an AI solution will likely be an expensive decoration for you — and that’s exactly what we’ll tell you on the first call. But if your people spend their days retyping data from emails, drafting quotes by hand, or answering the same questions over and over — keep scrolling and start calculating.',
      'services.tag': 'SERVICES',
      'services.title': 'What we automate.',
      'services.lead': 'Not abstract "AI" — concrete processes your people are doing by hand today.',
      'services.s1.cat': 'SALES',
      'services.s1.title': 'Inquiry handling',
      'services.s1.body': 'An AI assistant reads incoming inquiries — by email or from your website, in any language — recognises line items, quantities and specifications, and passes structured data to your team.',
      'services.s1.metriclabel': 'Response time:',
      'services.s1.metric': 'from days to minutes',
      'services.s2.cat': 'QUOTES',
      'services.s2.title': 'Quote and estimate preparation',
      'services.s2.body': 'Custom orders need custom calculations. An AI tool drafts a quote from the inquiry using your own pricing — your manager or engineer just reviews and sends it.',
      'services.s3.cat': 'DOCUMENTS',
      'services.s3.title': 'Order document packs',
      'services.s3.body': 'Invoices, waybills, quality declarations, export documents — generated automatically from order data, with no manual re-typing.',
      'services.s4.cat': 'SUPPORT',
      'services.s4.title': 'Customer questions, 24/7',
      'services.s4.body': 'Recurring questions — stock, lead times, maintenance, warranty — answered automatically in Lithuanian and English. Anything more complex is handed to a person with full context.',
      'calc.tag': 'CALCULATOR',
      'calc.title': 'What would your solution cost?',
      'calc.lead': 'Pick what’s relevant — price and timeline recalculate live. This is an estimate; you’ll get an exact figure after a free call.',
      'calc.step1.title': 'What do you want to automate?',
      'calc.step1.hint': '(pick one or more)',
      'calc.opt.uzklausos.title': 'Inquiry handling',
      'calc.opt.pasiulymai.title': 'Quote and estimate preparation',
      'calc.opt.dokumentai.title': 'Document generation',
      'calc.opt.asistentas.title': 'Customer support assistant 24/7',
      'calc.step2.title': 'Add-ons',
      'calc.addon.kalbos.title': 'Multiple languages',
      'calc.addon.integracija.title': 'ERP / existing system integration',
      'calc.addon.mokymai.title': 'Team training',
      'calc.step3.title': 'Monthly maintenance',
      'calc.step3.hint': 'Includes: monitoring the solution, updates, and a monthly report on hours saved.',
      'calc.result.total': 'Total (one-off setup)',
      'calc.result.from': 'from',
      'calc.result.weeks': 'Timeline',
      'calc.result.maintenance': 'Monthly maintenance',
      'calc.result.empty': 'Pick at least one process',
      'calc.parama.question': 'Is your company a manufacturer (NACE C), trading for 2+ years, with revenue above €145,000?',
      'calc.parama.eligible': 'Your project may qualify for the EU grant (call 02-132-K, January 2027). For complex projects from ~€21,000, the grant can cover part of the investment. The final funding rate will be published in autumn 2026 — we check your eligibility for free.',
      'calc.parama.smaller': 'Smaller solutions are deployed without a grant — they pay for themselves within 3–5 months.',
      'calc.cta': 'Get a precise quote',
      'calc.disclaimer': 'Prices are indicative. An exact figure follows a free call — we reply within 24 hours.',
      'calc.mail.subject': 'Quote request from the calculator',
      'calc.mail.processes': 'Selected processes',
      'calc.mail.addons': 'Add-ons',
      'calc.mail.none': 'none selected',
      'calc.mail.maintenance': 'Monthly maintenance',
      'calc.mail.price': 'Estimated price',
      'calc.mail.weeks': 'Timeline',
      'calc.mail.parama': 'Interested in the EU grant',
      'parama.tag': 'EU GRANT',
      'parama.title': 'EU grant: the state covers part of the rollout',
      'parama.lead': 'In January 2027, the "AI solution deployment" call opens for manufacturing companies. We track the conditions, prepare the application, and deploy the solution itself — the whole process in one pair of hands.',
      'parama.t1.date': 'NOW — AUTUMN 2026',
      'parama.t1.title': 'Process assessment and preparation',
      'parama.t1.body': 'We review your processes, assess eligibility against the criteria, and plan the project. Smaller solutions that pay for themselves can already be deployed now.',
      'parama.t2.date': 'AUTUMN 2026',
      'parama.t2.title': 'Final conditions are published',
      'parama.t2.body': 'Once the call description is published, we fine-tune the application to the final criteria — while others are just starting to read it.',
      'parama.t3.date': '29 JAN 2027',
      'parama.t3.title': 'Applications open',
      'parama.t3.body': 'Your documents are submitted in the first days of the call. Selection is competitive — preparing in advance is a real advantage.',
      'parama.criteria.title': 'Key eligibility criteria',
      'parama.criteria.c1': 'Manufacturing company (processing industry — NACE section C)',
      'parama.criteria.c2': 'Operating for at least 2 years',
      'parama.criteria.c3': 'Annual revenue of at least €145,000',
      'parama.criteria.c4': 'SME status (up to 250 employees)',
      'parama.criteria.c5': 'No debts to the tax or social security authorities',
      'parama.criteria.footnote': 'Based on the conditions of the previous, comparable call (No. 02-126-K). The final 2027 call criteria will be published in autumn 2026. We check your eligibility for free.',
      'pricing.tag': 'PRICING',
      'pricing.title': 'Clear prices, no hidden fees.',
      'pricing.p1.name': 'A single process',
      'pricing.p1.f1': '1 specific process',
      'pricing.p1.f2': 'Lithuanian-language optimisation',
      'pricing.p1.f3': '2–3 wk rollout',
      'pricing.p1.f4': 'Team training',
      'pricing.p2.name': 'AI assistant',
      'pricing.p2.f1': 'Trained on your own data',
      'pricing.p2.f2': 'Lithuanian and English',
      'pricing.p2.f3': 'Integrated into your site or inbox',
      'pricing.p2.f4': '3–5 wk rollout',
      'pricing.badge': 'EU grant',
      'pricing.p3.name': 'Complex digitalisation',
      'pricing.p3.f1': 'Multiple processes and integrations',
      'pricing.p3.f2': 'Eligible for the EU grant — your share can be from ~50%',
      'pricing.p3.f3': '8–12 wk rollout',
      'pricing.footnote': '+ monthly maintenance €200–400/mo. No hidden fees.',
      'process.tag': 'PROCESS',
      'process.title': 'How we work.',
      'process.lead': 'Three steps from the first call to a working solution. The start costs you nothing.',
      'process.p1.title': 'Call',
      'process.p1.body': 'We come to you or call. We find out how your processes run today and where most of the time disappears.',
      'process.p1.meta': '30 min · free',
      'process.p2.title': 'Assessment with numbers',
      'process.p2.body': 'We prepare a concrete assessment: how many hours and euros a month you could recover, what to automate first, and whether you qualify for the EU grant.',
      'process.p2.meta': '3–5 days · free',
      'process.p3.title': 'Rollout and support',
      'process.p3.body': 'We deploy the solution without touching your existing systems, train your team, and keep supporting it. Your people always have the final word.',
      'process.p3.meta': '2–4 wks',
      'why.tag': 'WHY US',
      'why.title': 'Why us.',
      'why.c1.title': 'Manufacturing is our focus',
      'why.c1.body': 'We don’t work with "everyone" — we work with manufacturing and wholesale companies: quotes, orders, export documents. We understand these processes from the inside.',
      'why.c2.title': 'Grant and rollout, in one pair of hands',
      'why.c2.body': 'We’re neither "just consultants" nor "just developers." We assess, prepare the application, and deploy the solution — no chain of intermediaries.',
      'why.c3.title': 'Fixed prices, clear payback',
      'why.c3.body': 'Before work starts, you know the exact price and expected savings. Solutions from €1,500. A clear return on investment, in numbers, before you commit.',
      'why.c4.title': 'We work in Lithuanian, and come to you',
      'why.c4.body': 'We meet at your plant — in Jonava, Marijampolė or Varėna. We speak Lithuanian, English and Russian.',
      'team.tag': 'ABOUT US',
      'team.title': 'Who we are.',
      'team.intro': 'We’re a two-person team — process expertise and technology in one pair of hands. We work with no middlemen: the same people who assess your processes prepare the application and deploy the solution.',
      'team.a.title': 'Process and EU grants',
      'team.a.body': 'A business and finance process specialist. Analyses company processes, prepares EU grant applications, and runs projects from the first call to the result. Speaks Lithuanian, English and Russian.',
      'team.b.title': 'Technology and rollout',
      'team.b.body': 'An AI solutions engineer. Builds and deploys automation solutions, integrates them into your workflow, and maintains them after launch.',
      'faq.tag': 'FAQ',
      'faq.title': 'Frequently asked questions.',
      'faq.q1.q': 'How much does an AI solution cost?',
      'faq.q1.a': 'Automating a single process — from €1,500. An AI assistant — from €2,500. Complex digitalisation — from €15,000, and may qualify for the EU grant. Every project also carries monthly maintenance of €200–400. The exact price follows a free call.',
      'faq.q2.q': 'Does the AI understand Lithuanian?',
      'faq.q2.a': 'Yes. Modern models read and write Lithuanian very well. We additionally tune every solution for Lithuanian and your industry’s own terminology.',
      'faq.q3.q': 'What is the EU grant, and does my company qualify?',
      'faq.q3.a': 'In January 2027, the "AI solution deployment" call (No. 02-132-K) is expected to open: up to €70,000 for manufacturing SMEs. Key criteria under the previous call: manufacturing activity, 2+ years in business, revenue from €145,000. We check your eligibility for free — final conditions will be published in autumn.',
      'faq.q4.q': 'Will we need to change our existing systems?',
      'faq.q4.a': 'No. Solutions are deployed alongside your existing systems and connect to them — nothing needs to be rebuilt.',
      'faq.q5.q': 'How long does deployment take?',
      'faq.q5.a': 'A single process — 2–3 weeks. An assistant — 3–5 weeks. Complex projects — 8–12 weeks.',
      'faq.q6.q': 'Will AI replace our employees?',
      'faq.q6.a': 'No — it takes over the routine: data entry, drafts, standard replies. Your people always have the final word. Employees get time back for work that actually creates value.',
      'faq.q7.q': 'Who maintains the solution after launch?',
      'faq.q7.a': 'We do. Monthly maintenance includes monitoring, updates and improvements based on real usage, plus a monthly report on hours saved.',
      'contact.title': 'Let’s start with a 30-minute call',
      'contact.body': 'Tell us how your processes work today — we’ll show you what can be automated and how much it would save. No commitment. If it makes sense, we’ll have the EU grant application ready by January too.',
      'contact.phone_label': 'Phone',
      'contact.email_label': 'Email',
      'contact.hours_label': 'Hours',
      'contact.hours_value': 'Mon–Fri 8:00–18:00',
      'contact.region_label': 'Region',
      'contact.region_value': 'All of Lithuania — we come to you',
      'footer.tagline': 'AI solutions and EU grant consulting'
    }
  };

  function applyTranslations(lang) {
    var dict = translations[lang] || translations.lt;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    if (dict['meta.title']) document.title = dict['meta.title'];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) metaDesc.setAttribute('content', dict['meta.description']);
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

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
  }
  function openMenu() {
    burger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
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
  function formatNumber(n) {
    return n.toLocaleString('lt-LT').replace(/\xa0/g, ' ');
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
     Calculator
     ========================================================= */
  var calcSection = document.getElementById('skaiciuokle');
  if (calcSection) {
    var processButtons = Array.prototype.slice.call(calcSection.querySelectorAll('.calc-option[data-id]:not(.calc-option--addon)'));
    var addonButtons = Array.prototype.slice.call(calcSection.querySelectorAll('.calc-option--addon'));
    var maintenanceInput = document.getElementById('calc-maintenance');
    var maintenanceValueEl = document.getElementById('calc-maintenance-value');
    var maintenanceEchoEl = document.getElementById('calc-maintenance-echo');
    var minEl = document.getElementById('calc-min');
    var maxEl = document.getElementById('calc-max');
    var weeksEl = document.getElementById('calc-weeks');
    var paramaToggle = document.getElementById('parama-toggle');
    var paramaResult = document.getElementById('calc-parama-result');
    var paramaEligibleEl = document.getElementById('calc-parama-eligible');
    var paramaSmallerEl = document.getElementById('calc-parama-smaller');
    var ctaEl = document.getElementById('calc-cta');
    var totalValueEl = ctaEl ? ctaEl.closest('.calc-result').querySelector('.calc-result__value') : null;

    var PARAMA_THRESHOLD = 21000;

    function toggleOption(btn) {
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      recalc();
    }
    processButtons.concat(addonButtons).forEach(function (btn) {
      btn.addEventListener('click', function () { toggleOption(btn); });
    });

    if (maintenanceInput) {
      maintenanceInput.addEventListener('input', function () {
        var val = maintenanceInput.value + ' €/mėn.';
        if (maintenanceValueEl) maintenanceValueEl.textContent = val;
        if (maintenanceEchoEl) maintenanceEchoEl.textContent = val;
        updateMailto();
      });
    }

    if (paramaToggle) {
      paramaToggle.addEventListener('change', function () {
        recalc();
      });
    }

    function buildMailBody(selectedProcessTitles, selectedAddonTitles, min, max, weeksMin, weeksMax, maintenance, paramaInterested) {
      var dict = translations[currentLang] || translations.lt;
      var lines = [];
      lines.push(dict['calc.mail.processes'] + ': ' + (selectedProcessTitles.length ? selectedProcessTitles.join(', ') : dict['calc.mail.none']));
      lines.push(dict['calc.mail.addons'] + ': ' + (selectedAddonTitles.length ? selectedAddonTitles.join(', ') : dict['calc.mail.none']));
      lines.push(dict['calc.mail.maintenance'] + ': ' + maintenance + ' €/mėn.');
      lines.push('');
      lines.push(dict['calc.mail.price'] + ': ' + formatNumber(min) + '–' + formatNumber(max) + ' €');
      lines.push(dict['calc.mail.weeks'] + ': ~' + weeksMin + '–' + weeksMax + (currentLang === 'en' ? ' wks' : ' sav.'));
      if (paramaInterested) {
        lines.push('');
        lines.push(dict['calc.mail.parama']);
      }
      return lines.join('\n');
    }

    function updateMailto() {
      if (!ctaEl) return;
      var selectedProcesses = processButtons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
      var selectedAddons = addonButtons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
      var titles = function (list) { return list.map(function (b) { return b.querySelector('.calc-option__title').textContent.trim(); }); };
      var dict = translations[currentLang] || translations.lt;

      if (selectedProcesses.length === 0) {
        ctaEl.setAttribute('aria-disabled', 'true');
        ctaEl.setAttribute('href', '#skaiciuokle');
        return;
      }
      ctaEl.removeAttribute('aria-disabled');

      var totals = computeTotals(selectedProcesses, selectedAddons);
      var maintenance = maintenanceInput ? maintenanceInput.value : 300;
      var body = buildMailBody(
        titles(selectedProcesses), titles(selectedAddons),
        totals.min, totals.max, totals.weeksMin, totals.weeksMax,
        maintenance, paramaToggle && paramaToggle.checked
      );
      var subject = dict['calc.mail.subject'];
      ctaEl.setAttribute('href', 'mailto:nikita@procesaa.lt?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
    }

    function computeTotals(selectedProcesses, selectedAddons) {
      var min = 0, max = 0, weeksMin = 0, weeksMax = 0;
      selectedProcesses.forEach(function (b) {
        min += parseInt(b.getAttribute('data-price-min'), 10);
        max += parseInt(b.getAttribute('data-price-max'), 10);
        weeksMin = Math.max(weeksMin, parseInt(b.getAttribute('data-weeks-min'), 10));
        weeksMax = Math.max(weeksMax, parseInt(b.getAttribute('data-weeks-max'), 10));
      });
      selectedAddons.forEach(function (b) {
        min += parseInt(b.getAttribute('data-price-min'), 10);
        max += parseInt(b.getAttribute('data-price-max'), 10);
        var wMin = b.getAttribute('data-weeks-min');
        var wMax = b.getAttribute('data-weeks-max');
        if (wMin && wMax) { weeksMin += parseInt(wMin, 10); weeksMax += parseInt(wMax, 10); }
      });
      if (selectedProcesses.length >= 2) { weeksMin += 1; weeksMax += 2; }
      return { min: min, max: max, weeksMin: weeksMin, weeksMax: weeksMax };
    }

    function recalc() {
      var selectedProcesses = processButtons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
      var selectedAddons = addonButtons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
      var dict = translations[currentLang] || translations.lt;

      if (selectedProcesses.length === 0) {
        if (totalValueEl) totalValueEl.textContent = dict['calc.result.empty'];
        if (weeksEl) weeksEl.textContent = '—';
      } else {
        var totals = computeTotals(selectedProcesses, selectedAddons);
        if (minEl && maxEl) {
          if (totalValueEl && !totalValueEl.querySelector('#calc-min')) {
            totalValueEl.innerHTML = '<span data-i18n="calc.result.from">' + dict['calc.result.from'] + '</span> <span id="calc-min" class="calc-result__num">0</span> – <span id="calc-max" class="calc-result__num">0</span> €';
            minEl = document.getElementById('calc-min');
            maxEl = document.getElementById('calc-max');
          }
          animateValueTo(minEl, totals.min, 500);
          animateValueTo(maxEl, totals.max, 500);
        }
        if (weeksEl) weeksEl.textContent = '~' + totals.weeksMin + '–' + totals.weeksMax + (currentLang === 'en' ? ' wks' : ' sav.');
      }

      if (paramaToggle && paramaToggle.checked) {
        paramaResult.hidden = false;
        var totals2 = computeTotals(selectedProcesses, selectedAddons);
        if (totals2.max >= PARAMA_THRESHOLD) {
          paramaEligibleEl.hidden = false;
          paramaSmallerEl.hidden = true;
        } else {
          paramaEligibleEl.hidden = true;
          paramaSmallerEl.hidden = false;
        }
      } else if (paramaResult) {
        paramaResult.hidden = true;
      }

      updateMailto();
    }

    window.__procesaRecalcCalculator = recalc;
    recalc();

    /* Hero teaser */
    var teaserButtons = Array.prototype.slice.call(document.querySelectorAll('.calc-teaser__opt'));
    var teaserMinEl = document.getElementById('teaser-min');
    var teaserMaxEl = document.getElementById('teaser-max');
    var teaserRanges = {
      uzklausos: [1500, 2500],
      pasiulymai: [2000, 3500],
      dokumentai: [1500, 2500],
      asistentas: [2500, 4000]
    };
    teaserButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        teaserButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var id = btn.getAttribute('data-teaser-id');
        var range = teaserRanges[id];
        if (range && teaserMinEl && teaserMaxEl) {
          animateValueTo(teaserMinEl, range[0], 350);
          animateValueTo(teaserMaxEl, range[1], 350);
        }
        var target = processButtons.filter(function (b) { return b.getAttribute('data-id') === id; })[0];
        if (target && target.getAttribute('aria-pressed') !== 'true') {
          target.setAttribute('aria-pressed', 'true');
          recalc();
        }
      });
    });
  }

  /* =========================================================
     FAQ accordion
     ========================================================= */
  document.querySelectorAll('.accordion__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
  });
})();
