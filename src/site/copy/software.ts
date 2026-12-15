import type { Locale } from "@/i18n/config";

export type SoftwareId = "portal" | "vms" | "esp32" | "anketa" | "poroka" | "securitydesk" | "servis" | "frizer" | "smarthome" | "blagajna";

export type SoftwareItem = {
  id: SoftwareId;
  name: string;
  /** kratka oznaka: kdo ga uporablja / odprta koda */
  tag: string;
  body: string;
  points: string[];
  imageAlt?: string;
};

export type SoftwareCopy = {
  nav: string;
  title: string;
  lead: string;
  open: string;
  source: string;
  more: string;
  openSource: string;
  items: SoftwareItem[];
  customTitle: string;
  customBody: string;
  customCta: string;
  homeKicker: string;
  homeTitle: string;
  homeBody: string;
  homeCta: string;
  homeAlt: string;
};

const sl: SoftwareCopy = {
  nav: "Programske rešitve",
  title: "Programske rešitve",
  lead:
    "Poleg montaže razvijamo programsko opremo: orodja, s katerimi sami delamo, rešitve za stranke in projekte z odprto kodo. Če potrebujete spletno aplikacijo ali orodje po meri, nam pišite.",
  open: "Odprite",
  source: "Izvorna koda",
  more: "Več",
  openSource: "Odprta koda",
  items: [
    {
      id: "portal",
      name: "VisionOne portal",
      tag: "Za monterje varnostnih sistemov",
      body:
        "Stranke, objekti, kamere, snemalniki in diski z IP naslovi, šifriranimi gesli in garancijami. Iz istih podatkov nastanejo ponudba, delovni nalog in račun z UPN QR kodo.",
      points: ["Koledar terminov in servisni opomniki", "Katalog z uvozom ponudbe dobavitelja", "Povpraševanja s spletne strani"],
      imageAlt: "VisionOne portal: današnji termini, povpraševanja in poslovanje",
    },
    {
      id: "vms",
      name: "VisionOne VMS",
      tag: "Videonadzor v brskalniku",
      body:
        "Sistem za videonadzor, ki teče na strežniku pri stranki in je dosegljiv tudi od zunaj. Snemalnike Hikvision, Dahua in Uniview ali kamere ONVIF uvozi skupaj z imeni kamer in stanjem diskov.",
      points: [
        "Živa slika v mreži do 36 kamer, PTZ in dvosmerni zvok",
        "Predvajanje s časovnico in dogodki, pametno iskanje",
        "Po želji zaznavanje oseb in vozil z umetno inteligenco",
      ],
      imageAlt: "VisionOne View: živa slika štirih kamer",
    },
    {
      id: "esp32",
      name: "ESP32 programator",
      tag: "Del VisionOne VMS",
      body:
        "Firmware na ESP32 naložite kar iz brskalnika prek USB kabla, brez nameščanja orodij. Ob tem je na voljo serijski monitor za pregled delovanja.",
      points: ["Ena ali več datotek z naslovi", "Brisanje celotnega flasha pred nalaganjem", "Serijski monitor z izbiro hitrosti"],
      imageAlt: "ESP32 programator v VisionOne VMS",
    },
    {
      id: "anketa",
      name: "Anonimna anketa o izgorelosti",
      tag: "Odprta koda",
      body:
        "Kratka anketa za zaposlene brez prijave. Vsako podjetje dobi svojo povezavo, vodstvo pa vidi le povprečja, trende in neobvezne opombe, nikoli imen.",
      points: ["Osem privzetih vprašanj, ki jih lahko prilagodite", "Brez imen, e-pošte in IP naslovov", "Ločeni podatki za vsako podjetje"],
      imageAlt: "Anonimna anketa na telefonu in računalniku",
    },
    {
      id: "poroka",
      name: "Poročni organizator",
      tag: "Odprta koda",
      body:
        "Spletna stran za poroko, pripravljena v petnajstih minutah. Gostje na njej potrdijo udeležbo, izberejo meni in po poroki naložijo fotografije.",
      points: ["Potrditev udeležbe, izbira menija in alergije", "QR koda za natis na vabila", "Galerija fotografij gostov in pregled odzivov za par"],
      imageAlt: "Poročni organizator: stran para in potrditev udeležbe na telefonu",
    },
    {
      id: "securitydesk",
      name: "SecurityDesk",
      tag: "Za podjetja v varnostni tehniki",
      body:
        "Platforma za podjetja, ki načrtujejo, nameščajo in servisirajo videonadzorne, alarmne, požarne in dostopne sisteme. Stranke, objekti in naprave na enem mestu, tudi v namizni aplikaciji.",
      points: [
        "Projektiranje videonadzora, tlorisi in seznam naprav",
        "Servisni zahtevki, predaja sistema in skladišče",
        "ConfigVault za konfiguracije in FirmwareGuard za posodobitve",
      ],
      imageAlt: "SecurityDesk: nadzorna plošča in seznam naprav v namizni aplikaciji",
    },
    {
      id: "servis",
      name: "Servisni sledilnik",
      tag: "Za servisne delavnice",
      body:
        "Stranka ob oddaji predmeta dobi povezavo in sama spremlja, kje je popravilo. Delavnica v nadzorni plošči premika status in vpiše ceno, stranka pa dobi SMS, ko je predmet pripravljen.",
      points: [
        "Pet korakov od sprejema do prevzema",
        "Javna stran za sledenje brez prijave",
        "SMS obvestilo stranki prek Twilio",
      ],
      imageAlt: "Servisni sledilnik: nadzorna plošča delavnice in sledenje popravila na telefonu",
    },
    {
      id: "frizer",
      name: "Naročanje v frizerskem salonu",
      tag: "Za frizerske salone",
      body:
        "Spletna stran salona z naročanjem brez prijave. Stranka izbere frizerja, storitev in prost termin, osebje pa termine pregleduje in ureja v administraciji.",
      points: [
        "Več frizerjev z lastnimi storitvami in delovnim časom",
        "Koledar s prostimi termini v realnem času",
        "SMS opomnik dan pred terminom",
      ],
      imageAlt: "Naročanje v salonu: izbira datuma in prostih ur",
    },
    {
      id: "smarthome",
      name: "Pametni dom",
      tag: "Odprta koda",
      body:
        "Lastna nadzorna plošča za pametno hišo na telefonu in računalniku. Shelly, Tasmota, Tuya in Home Assistant naprave krmilite z enega mesta, tudi od zunaj prek lokalnega mostu.",
      points: [
        "Prostori, prizori in pripete naprave",
        "Uvoz iz Tuya oblaka in Home Assistanta",
        "Zaklep s PIN kodo in sinhronizacija med napravami",
      ],
      imageAlt: "Pametni dom: plošča z lučmi, vtičnicami, ograjo in temperaturo",
    },
    {
      id: "blagajna",
      name: "Blagajna",
      tag: "Odprta koda",
      body:
        "Domače finance za dve osebi: prihodki, odhodki, prenosi med računi in varčevalni cilji. Mesečni pregled pokaže, koliko je ostalo, kam je šel denar in kdo je porabil.",
      points: [
        "Grafi zadnjih šestih mesecev in po kategorijah",
        "Ponavljajoče postavke, kot so plača in položnice",
        "Uvoz izpiska iz banke v obliki CSV",
      ],
      imageAlt: "Blagajna: mesečni pregled stanja, prihodkov in odhodkov",
    },
  ],
  customTitle: "Potrebujete rešitev po meri?",
  customBody:
    "Spletne aplikacije, portale za stranke, povezave med sistemi in orodja za vaše delo razvijemo od ideje do zagona. Opišite, kaj bi radi poenostavili.",
  customCta: "Opišite svoj projekt",
  homeKicker: "Programske rešitve",
  homeTitle: "Razvijamo tudi programsko opremo",
  homeBody:
    "Za videonadzor smo naredili svoj VMS, za vodenje sistemov portal, nekaj projektov pa je odprte kode. Enako lahko razvijemo rešitev za vas.",
  homeCta: "Vse programske rešitve",
  homeAlt: "VisionOne VMS: živa slika štirih kamer v brskalniku",
};

const en: SoftwareCopy = {
  nav: "Software",
  title: "Software",
  lead:
    "Besides installation we build software: tools we use ourselves, solutions for customers and open-source projects. If you need a web application or a custom tool, get in touch.",
  open: "Open",
  source: "Source code",
  more: "More",
  openSource: "Open source",
  items: [
    {
      id: "portal",
      name: "VisionOne portal",
      tag: "For security installers",
      body:
        "Customers, sites, cameras, recorders and disks with IP addresses, encrypted passwords and warranties. Quotes, work orders and invoices with a UPN QR code come from the same data.",
      points: ["Appointment calendar and service reminders", "Catalogue with supplier range import", "Enquiries from the website"],
      imageAlt: "VisionOne portal: today's appointments, enquiries and business overview",
    },
    {
      id: "vms",
      name: "VisionOne VMS",
      tag: "CCTV in the browser",
      body:
        "A video management system that runs on a server at the customer's site and is reachable from outside. It imports Hikvision, Dahua and Uniview recorders or ONVIF cameras with camera names and disk status.",
      points: ["Live view in grids of up to 36 cameras, PTZ and two-way audio", "Playback with timeline and events, smart search", "Optional person and vehicle detection with AI"],
      imageAlt: "VisionOne View: live view of four cameras",
    },
    {
      id: "esp32",
      name: "ESP32 programmer",
      tag: "Part of VisionOne VMS",
      body: "Flash firmware to an ESP32 straight from the browser over USB, with nothing to install. A serial monitor shows what the device is doing.",
      points: ["One or several files with addresses", "Optional full flash erase before writing", "Serial monitor with selectable baud rate"],
      imageAlt: "ESP32 programmer in VisionOne VMS",
    },
    {
      id: "anketa",
      name: "Anonymous burnout survey",
      tag: "Open source",
      body:
        "A short survey for employees with no login. Every company gets its own link; management only sees averages, trends and optional notes, never names.",
      points: ["Eight default questions you can adapt", "No names, emails or IP addresses", "Separate data for every company"],
      imageAlt: "The survey on a phone and a computer",
    },
    {
      id: "poroka",
      name: "Wedding organiser",
      tag: "Open source",
      body: "A wedding website ready in fifteen minutes. Guests confirm attendance, choose their menu and upload photos after the wedding.",
      points: ["RSVP, menu choice and allergies", "QR code to print on invitations", "Guest photo gallery and a response overview for the couple"],
      imageAlt: "Wedding organiser: the couple's page and RSVP on a phone",
    },
    {
      id: "securitydesk",
      name: "SecurityDesk",
      tag: "For security installers",
      body:
        "A platform for companies that design, install and service CCTV, alarm, fire and access control systems. Customers, sites and devices in one place, also in a desktop app.",
      points: [
        "CCTV design, floor plans and device lists",
        "Service tickets, system handover and inventory",
        "ConfigVault for configurations and FirmwareGuard for updates",
      ],
      imageAlt: "SecurityDesk: dashboard and device list in the desktop app",
    },
    {
      id: "servis",
      name: "Repair tracker",
      tag: "For repair shops",
      body:
        "When customers drop off an item they get a link and follow the repair themselves. The shop moves the status and enters the price on a dashboard, and the customer gets a text when it is ready.",
      points: [
        "Five steps from drop-off to pickup",
        "Public tracking page without login",
        "Text message to the customer via Twilio",
      ],
      imageAlt: "Repair tracker: shop dashboard and repair status on a phone",
    },
    {
      id: "frizer",
      name: "Hair salon booking",
      tag: "For hair salons",
      body:
        "A salon website with booking that needs no account. Customers pick a stylist, a service and a free slot, and staff manage appointments in the admin area.",
      points: [
        "Several stylists with their own services and hours",
        "Calendar with live availability",
        "Text reminder the day before",
      ],
      imageAlt: "Salon booking: picking a date and free time slots",
    },
    {
      id: "smarthome",
      name: "Smart home",
      tag: "Open source",
      body:
        "A custom smart home dashboard for phone and computer. Control Shelly, Tasmota, Tuya and Home Assistant devices from one place, also remotely through a local bridge.",
      points: [
        "Rooms, scenes and pinned devices",
        "Import from Tuya Cloud and Home Assistant",
        "PIN lock and sync between devices",
      ],
      imageAlt: "Smart home: dashboard with lights, sockets, gate and temperature",
    },
    {
      id: "blagajna",
      name: "Household budget",
      tag: "Open source",
      body:
        "Household finances for two: income, expenses, transfers between accounts and savings goals. The monthly overview shows what is left, where the money went and who spent it.",
      points: [
        "Charts for the last six months and by category",
        "Recurring items such as salary and bills",
        "Bank statement import from CSV",
      ],
      imageAlt: "Household budget: monthly balance, income and expenses",
    },
  ],
  customTitle: "Need a custom solution?",
  customBody:
    "We build web applications, customer portals, integrations between systems and tools for your work, from idea to launch. Tell us what you would like to simplify.",
  customCta: "Describe your project",
  homeKicker: "Software",
  homeTitle: "We build software too",
  homeBody:
    "We built our own VMS for CCTV and a portal for managing systems, and some projects are open source. We can build a solution for you in the same way.",
  homeCta: "All software",
  homeAlt: "VisionOne VMS: live view of four cameras in the browser",
};

const de: SoftwareCopy = {
  nav: "Software",
  title: "Software",
  lead:
    "Neben der Montage entwickeln wir Software: Werkzeuge für unsere eigene Arbeit, Lösungen für Kunden und Open-Source-Projekte. Brauchen Sie eine Webanwendung oder ein Werkzeug nach Maß, schreiben Sie uns.",
  open: "Öffnen",
  source: "Quellcode",
  more: "Mehr",
  openSource: "Open Source",
  items: [
    {
      id: "portal",
      name: "VisionOne-Portal",
      tag: "Für Errichter von Sicherheitsanlagen",
      body: "Kunden, Objekte, Kameras, Rekorder und Festplatten mit IP-Adressen, verschlüsselten Passwörtern und Garantien. Angebote, Aufträge und Rechnungen aus denselben Daten.",
      points: ["Terminkalender und Wartungserinnerungen", "Katalog mit Import des Lieferantensortiments", "Anfragen von der Website"],
      imageAlt: "VisionOne-Portal: Termine, Anfragen und Übersicht",
    },
    {
      id: "vms",
      name: "VisionOne VMS",
      tag: "Videoüberwachung im Browser",
      body: "Ein Videomanagementsystem, das beim Kunden läuft und auch von außen erreichbar ist. Es importiert Rekorder von Hikvision, Dahua und Uniview oder ONVIF-Kameras samt Namen und Festplattenstatus.",
      points: ["Live-Bild mit bis zu 36 Kameras, PTZ und Gegensprechen", "Wiedergabe mit Zeitleiste und Ereignissen, intelligente Suche", "Optional Personen- und Fahrzeugerkennung mit KI"],
      imageAlt: "VisionOne View: Live-Bild von vier Kameras",
    },
    {
      id: "esp32",
      name: "ESP32-Programmierer",
      tag: "Teil von VisionOne VMS",
      body: "Firmware direkt aus dem Browser per USB auf einen ESP32 laden, ohne Installation. Ein serieller Monitor zeigt, was das Gerät tut.",
      points: ["Eine oder mehrere Dateien mit Adressen", "Optional vollständiges Löschen vor dem Schreiben", "Serieller Monitor mit wählbarer Baudrate"],
      imageAlt: "ESP32-Programmierer in VisionOne VMS",
    },
    {
      id: "anketa",
      name: "Anonyme Burnout-Umfrage",
      tag: "Open Source",
      body: "Eine kurze Umfrage ohne Anmeldung. Jedes Unternehmen hat seinen eigenen Link; die Leitung sieht nur Durchschnittswerte, Trends und optionale Notizen.",
      points: ["Acht anpassbare Standardfragen", "Keine Namen, E-Mails oder IP-Adressen", "Getrennte Daten für jedes Unternehmen"],
      imageAlt: "Die Umfrage auf Handy und Computer",
    },
    {
      id: "poroka",
      name: "Hochzeitsplaner",
      tag: "Open Source",
      body: "Eine Hochzeitswebsite in fünfzehn Minuten. Gäste bestätigen die Teilnahme, wählen das Menü und laden nach der Feier Fotos hoch.",
      points: ["Zusage, Menüwahl und Allergien", "QR-Code für die Einladungen", "Fotogalerie der Gäste und Übersicht für das Paar"],
      imageAlt: "Hochzeitsplaner: Seite des Paares und Zusage auf dem Handy",
    },
    {
      id: "securitydesk",
      name: "SecurityDesk",
      tag: "Für Sicherheitstechnik-Firmen",
      body:
        "Eine Plattform für Firmen, die Video-, Alarm-, Brandmelde- und Zutrittssysteme planen, installieren und warten. Kunden, Objekte und Geräte an einem Ort, auch als Desktop-App.",
      points: [
        "Videoplanung, Grundrisse und Gerätelisten",
        "Servicetickets, Übergabe und Lager",
        "ConfigVault für Konfigurationen und FirmwareGuard für Updates",
      ],
      imageAlt: "SecurityDesk: Übersicht und Geräteliste in der Desktop-App",
    },
    {
      id: "servis",
      name: "Reparatur-Tracker",
      tag: "Für Werkstätten",
      body:
        "Bei der Abgabe erhält der Kunde einen Link und verfolgt die Reparatur selbst. Die Werkstatt ändert den Status und den Preis im Dashboard, der Kunde bekommt eine SMS, wenn alles fertig ist.",
      points: [
        "Fünf Schritte von der Annahme bis zur Abholung",
        "Öffentliche Statusseite ohne Anmeldung",
        "SMS an den Kunden über Twilio",
      ],
      imageAlt: "Reparatur-Tracker: Werkstatt-Dashboard und Status auf dem Handy",
    },
    {
      id: "frizer",
      name: "Terminbuchung für Friseure",
      tag: "Für Friseursalons",
      body:
        "Eine Salon-Website mit Terminbuchung ohne Konto. Kunden wählen Friseur, Leistung und freien Termin, das Team verwaltet die Termine im Adminbereich.",
      points: [
        "Mehrere Friseure mit eigenen Leistungen und Zeiten",
        "Kalender mit freien Terminen in Echtzeit",
        "SMS-Erinnerung am Vortag",
      ],
      imageAlt: "Terminbuchung: Datum und freie Uhrzeiten wählen",
    },
    {
      id: "smarthome",
      name: "Smart Home",
      tag: "Open Source",
      body:
        "Ein eigenes Smart-Home-Dashboard für Handy und Computer. Shelly-, Tasmota-, Tuya- und Home-Assistant-Geräte an einem Ort steuern, auch von unterwegs über eine lokale Bridge.",
      points: [
        "Räume, Szenen und angeheftete Geräte",
        "Import aus Tuya Cloud und Home Assistant",
        "PIN-Sperre und Synchronisierung zwischen Geräten",
      ],
      imageAlt: "Smart Home: Dashboard mit Lampen, Steckdosen, Tor und Temperatur",
    },
    {
      id: "blagajna",
      name: "Haushaltsbuch",
      tag: "Open Source",
      body:
        "Haushaltsfinanzen für zwei: Einnahmen, Ausgaben, Umbuchungen und Sparziele. Die Monatsübersicht zeigt, was übrig ist, wohin das Geld ging und wer es ausgegeben hat.",
      points: [
        "Diagramme der letzten sechs Monate und nach Kategorie",
        "Wiederkehrende Posten wie Gehalt und Rechnungen",
        "Import von Kontoauszügen als CSV",
      ],
      imageAlt: "Haushaltsbuch: Monatsübersicht mit Stand, Einnahmen und Ausgaben",
    },
  ],
  customTitle: "Brauchen Sie eine Lösung nach Maß?",
  customBody: "Wir entwickeln Webanwendungen, Kundenportale, Schnittstellen zwischen Systemen und Werkzeuge für Ihre Arbeit, von der Idee bis zum Start.",
  customCta: "Projekt beschreiben",
  homeKicker: "Software",
  homeTitle: "Wir entwickeln auch Software",
  homeBody: "Für die Videoüberwachung haben wir ein eigenes VMS gebaut, für die Verwaltung ein Portal, und einige Projekte sind Open Source. Genauso entwickeln wir eine Lösung für Sie.",
  homeCta: "Alle Softwarelösungen",
  homeAlt: "VisionOne VMS: Live-Bild von vier Kameras im Browser",
};

const it: SoftwareCopy = {
  nav: "Software",
  title: "Software",
  lead:
    "Oltre alle installazioni sviluppiamo software: strumenti che usiamo noi stessi, soluzioni per i clienti e progetti open source. Se vi serve un'applicazione web o uno strumento su misura, scriveteci.",
  open: "Apri",
  source: "Codice sorgente",
  more: "Scopri",
  openSource: "Open source",
  items: [
    {
      id: "portal",
      name: "Portale VisionOne",
      tag: "Per installatori di sicurezza",
      body: "Clienti, sedi, telecamere, registratori e dischi con indirizzi IP, password cifrate e garanzie. Preventivi, ordini di lavoro e fatture dagli stessi dati.",
      points: ["Calendario appuntamenti e promemoria", "Catalogo con importazione dal fornitore", "Richieste dal sito web"],
      imageAlt: "Portale VisionOne: appuntamenti, richieste e andamento",
    },
    {
      id: "vms",
      name: "VisionOne VMS",
      tag: "Videosorveglianza nel browser",
      body: "Un sistema di gestione video che gira presso il cliente ed è raggiungibile anche dall'esterno. Importa registratori Hikvision, Dahua e Uniview o telecamere ONVIF con nomi e stato dei dischi.",
      points: ["Live fino a 36 telecamere, PTZ e audio bidirezionale", "Riproduzione con timeline ed eventi, ricerca intelligente", "Rilevamento opzionale di persone e veicoli con IA"],
      imageAlt: "VisionOne View: quattro telecamere dal vivo",
    },
    {
      id: "esp32",
      name: "Programmatore ESP32",
      tag: "Parte di VisionOne VMS",
      body: "Caricate il firmware su un ESP32 direttamente dal browser via USB, senza installare nulla. Un monitor seriale mostra cosa fa il dispositivo.",
      points: ["Uno o più file con indirizzi", "Cancellazione completa opzionale", "Monitor seriale con velocità selezionabile"],
      imageAlt: "Programmatore ESP32 in VisionOne VMS",
    },
    {
      id: "anketa",
      name: "Sondaggio anonimo sul burnout",
      tag: "Open source",
      body: "Un breve sondaggio senza accesso. Ogni azienda ha il proprio link; la direzione vede solo medie, tendenze e note facoltative.",
      points: ["Otto domande predefinite modificabili", "Nessun nome, email o indirizzo IP", "Dati separati per ogni azienda"],
      imageAlt: "Il sondaggio su telefono e computer",
    },
    {
      id: "poroka",
      name: "Organizzatore di matrimoni",
      tag: "Open source",
      body: "Un sito per il matrimonio pronto in quindici minuti. Gli ospiti confermano la presenza, scelgono il menu e caricano le foto dopo la festa.",
      points: ["Conferma, scelta del menu e allergie", "Codice QR da stampare sugli inviti", "Galleria foto degli ospiti e riepilogo per gli sposi"],
      imageAlt: "Organizzatore di matrimoni: pagina della coppia e conferma di partecipazione sul telefono",
    },
    {
      id: "securitydesk",
      name: "SecurityDesk",
      tag: "Per installatori di sicurezza",
      body:
        "Una piattaforma per le aziende che progettano, installano e assistono impianti di videosorveglianza, allarme, antincendio e controllo accessi. Clienti, siti e dispositivi in un unico posto, anche in un'app desktop.",
      points: [
        "Progettazione TVCC, planimetrie ed elenchi dispositivi",
        "Ticket di assistenza, consegna impianto e magazzino",
        "ConfigVault per le configurazioni e FirmwareGuard per gli aggiornamenti",
      ],
      imageAlt: "SecurityDesk: pannello e elenco dispositivi nell'app desktop",
    },
    {
      id: "servis",
      name: "Tracciamento riparazioni",
      tag: "Per officine e laboratori",
      body:
        "Alla consegna il cliente riceve un link e segue da solo la riparazione. L'officina aggiorna stato e prezzo dal pannello e il cliente riceve un SMS quando è tutto pronto.",
      points: [
        "Cinque passi dalla consegna al ritiro",
        "Pagina pubblica di tracciamento senza accesso",
        "SMS al cliente tramite Twilio",
      ],
      imageAlt: "Tracciamento riparazioni: pannello dell'officina e stato sul telefono",
    },
    {
      id: "frizer",
      name: "Prenotazioni per parrucchieri",
      tag: "Per saloni di parrucchiere",
      body:
        "Un sito per il salone con prenotazione senza registrazione. Il cliente sceglie parrucchiere, servizio e orario libero, il personale gestisce gli appuntamenti nell'area admin.",
      points: [
        "Più parrucchieri con servizi e orari propri",
        "Calendario con disponibilità in tempo reale",
        "Promemoria SMS il giorno prima",
      ],
      imageAlt: "Prenotazione salone: scelta della data e degli orari liberi",
    },
    {
      id: "smarthome",
      name: "Casa intelligente",
      tag: "Open source",
      body:
        "Un pannello per la casa intelligente su telefono e computer. Dispositivi Shelly, Tasmota, Tuya e Home Assistant controllati da un unico posto, anche da remoto tramite un bridge locale.",
      points: [
        "Stanze, scenari e dispositivi fissati",
        "Importazione da Tuya Cloud e Home Assistant",
        "Blocco con PIN e sincronizzazione tra dispositivi",
      ],
      imageAlt: "Casa intelligente: pannello con luci, prese, cancello e temperatura",
    },
    {
      id: "blagajna",
      name: "Bilancio familiare",
      tag: "Open source",
      body:
        "Finanze domestiche per due: entrate, uscite, trasferimenti tra conti e obiettivi di risparmio. Il riepilogo mensile mostra quanto resta, dove sono andati i soldi e chi li ha spesi.",
      points: [
        "Grafici degli ultimi sei mesi e per categoria",
        "Voci ricorrenti come stipendio e bollette",
        "Importazione dell'estratto conto in CSV",
      ],
      imageAlt: "Bilancio familiare: riepilogo mensile di saldo, entrate e uscite",
    },
  ],
  customTitle: "Vi serve una soluzione su misura?",
  customBody: "Sviluppiamo applicazioni web, portali per clienti, integrazioni tra sistemi e strumenti di lavoro, dall'idea al lancio.",
  customCta: "Descrivete il progetto",
  homeKicker: "Software",
  homeTitle: "Sviluppiamo anche software",
  homeBody: "Abbiamo creato un nostro VMS per la videosorveglianza e un portale per gestire gli impianti; alcuni progetti sono open source. Allo stesso modo possiamo sviluppare una soluzione per voi.",
  homeCta: "Tutto il software",
  homeAlt: "VisionOne VMS: quattro telecamere dal vivo nel browser",
};

const hr: SoftwareCopy = {
  nav: "Softverska rješenja",
  title: "Softverska rješenja",
  lead:
    "Uz montažu razvijamo softver: alate kojima sami radimo, rješenja za klijente i projekte otvorenog koda. Ako trebate web aplikaciju ili alat po mjeri, javite nam se.",
  open: "Otvorite",
  source: "Izvorni kod",
  more: "Više",
  openSource: "Otvoreni kod",
  items: [
    {
      id: "portal",
      name: "VisionOne portal",
      tag: "Za instalatere sigurnosnih sustava",
      body: "Klijenti, objekti, kamere, snimači i diskovi s IP adresama, šifriranim lozinkama i jamstvima. Ponude, radni nalozi i računi iz istih podataka.",
      points: ["Kalendar termina i podsjetnici za servis", "Katalog s uvozom ponude dobavljača", "Upiti s web stranice"],
      imageAlt: "VisionOne portal: termini, upiti i poslovanje",
    },
    {
      id: "vms",
      name: "VisionOne VMS",
      tag: "Videonadzor u pregledniku",
      body: "Sustav za videonadzor koji radi na poslužitelju kod klijenta i dostupan je i izvana. Uvozi snimače Hikvision, Dahua i Uniview ili ONVIF kamere s imenima i stanjem diskova.",
      points: ["Slika uživo do 36 kamera, PTZ i dvosmjerni zvuk", "Reprodukcija s vremenskom crtom i događajima, pametno pretraživanje", "Po želji prepoznavanje osoba i vozila umjetnom inteligencijom"],
      imageAlt: "VisionOne View: slika uživo četiri kamere",
    },
    {
      id: "esp32",
      name: "ESP32 programator",
      tag: "Dio VisionOne VMS-a",
      body: "Firmware na ESP32 učitajte izravno iz preglednika preko USB-a, bez instalacije. Serijski monitor prikazuje rad uređaja.",
      points: ["Jedna ili više datoteka s adresama", "Po želji brisanje cijelog flasha", "Serijski monitor s odabirom brzine"],
      imageAlt: "ESP32 programator u VisionOne VMS-u",
    },
    {
      id: "anketa",
      name: "Anonimna anketa o izgaranju",
      tag: "Otvoreni kod",
      body: "Kratka anketa bez prijave. Svaka tvrtka dobiva svoju poveznicu, a uprava vidi samo prosjeke, trendove i neobavezne napomene.",
      points: ["Osam zadanih pitanja koja možete prilagoditi", "Bez imena, e-pošte i IP adresa", "Odvojeni podaci za svaku tvrtku"],
      imageAlt: "Anketa na mobitelu i računalu",
    },
    {
      id: "poroka",
      name: "Organizator vjenčanja",
      tag: "Otvoreni kod",
      body: "Web stranica za vjenčanje gotova za petnaest minuta. Gosti potvrđuju dolazak, biraju meni i nakon vjenčanja učitavaju fotografije.",
      points: ["Potvrda dolaska, odabir menija i alergije", "QR kod za ispis na pozivnice", "Galerija fotografija gostiju i pregled odgovora za par"],
      imageAlt: "Organizator vjenčanja: stranica para i potvrda dolaska na mobitelu",
    },
    {
      id: "securitydesk",
      name: "SecurityDesk",
      tag: "Za tvrtke u tehničkoj zaštiti",
      body:
        "Platforma za tvrtke koje projektiraju, ugrađuju i servisiraju videonadzor, protuprovalne, protupožarne i pristupne sustave. Kupci, objekti i uređaji na jednom mjestu, i u desktop aplikaciji.",
      points: [
        "Projektiranje videonadzora, tlocrti i popis uređaja",
        "Servisni zahtjevi, primopredaja sustava i skladište",
        "ConfigVault za konfiguracije i FirmwareGuard za ažuriranja",
      ],
      imageAlt: "SecurityDesk: nadzorna ploča i popis uređaja u desktop aplikaciji",
    },
    {
      id: "servis",
      name: "Praćenje servisa",
      tag: "Za servisne radionice",
      body:
        "Kupac pri predaji dobiva poveznicu i sam prati gdje je popravak. Radionica u nadzornoj ploči mijenja status i upisuje cijenu, a kupac dobiva SMS kad je predmet spreman.",
      points: [
        "Pet koraka od zaprimanja do preuzimanja",
        "Javna stranica za praćenje bez prijave",
        "SMS obavijest kupcu putem Twilija",
      ],
      imageAlt: "Praćenje servisa: ploča radionice i status popravka na mobitelu",
    },
    {
      id: "frizer",
      name: "Naručivanje u frizerskom salonu",
      tag: "Za frizerske salone",
      body:
        "Web stranica salona s naručivanjem bez registracije. Kupac bira frizera, uslugu i slobodan termin, a osoblje termine pregledava i uređuje u administraciji.",
      points: [
        "Više frizera s vlastitim uslugama i radnim vremenom",
        "Kalendar sa slobodnim terminima u stvarnom vremenu",
        "SMS podsjetnik dan prije termina",
      ],
      imageAlt: "Naručivanje u salonu: odabir datuma i slobodnih termina",
    },
    {
      id: "smarthome",
      name: "Pametna kuća",
      tag: "Otvoreni kod",
      body:
        "Vlastita nadzorna ploča za pametnu kuću na mobitelu i računalu. Shelly, Tasmota, Tuya i Home Assistant uređaji upravljaju se s jednog mjesta, i izvana preko lokalnog mosta.",
      points: [
        "Prostorije, scene i prikvačeni uređaji",
        "Uvoz iz Tuya oblaka i Home Assistanta",
        "Zaključavanje PIN-om i sinkronizacija među uređajima",
      ],
      imageAlt: "Pametna kuća: ploča sa svjetlima, utičnicama, ogradom i temperaturom",
    },
    {
      id: "blagajna",
      name: "Kućni budžet",
      tag: "Otvoreni kod",
      body:
        "Kućne financije za dvoje: prihodi, rashodi, prijenosi između računa i ciljevi štednje. Mjesečni pregled pokazuje što je ostalo, kamo je otišao novac i tko ga je potrošio.",
      points: [
        "Grafovi zadnjih šest mjeseci i po kategorijama",
        "Ponavljajuće stavke poput plaće i računa",
        "Uvoz bankovnog izvoda u CSV obliku",
      ],
      imageAlt: "Kućni budžet: mjesečni pregled stanja, prihoda i rashoda",
    },
  ],
  customTitle: "Trebate rješenje po mjeri?",
  customBody: "Razvijamo web aplikacije, portale za klijente, povezivanje sustava i alate za vaš posao, od ideje do pokretanja.",
  customCta: "Opišite svoj projekt",
  homeKicker: "Softverska rješenja",
  homeTitle: "Razvijamo i softver",
  homeBody: "Za videonadzor smo napravili vlastiti VMS, za vođenje sustava portal, a neki su projekti otvorenog koda. Isto tako možemo razviti rješenje za vas.",
  homeCta: "Sva softverska rješenja",
  homeAlt: "VisionOne VMS: slika uživo četiri kamere u pregledniku",
};

export const SOFTWARE: Record<Locale, SoftwareCopy> = { sl, en, de, it, hr };

/** Povezave do živih aplikacij in izvorne kode. */
export const SOFTWARE_LINKS: Record<SoftwareId, { open?: string; source?: string; page?: string; image?: string; wide?: boolean }> = {
  portal: { page: "/produkti/portal", open: "https://portal.visionone.si", image: "/img/portal/danes-light.webp" },
  vms: { open: "https://vms.visionone.si", image: "/img/sw/vms-view.webp" },
  esp32: { open: "https://vms.visionone.si/view/", image: "/img/sw/vms-esp32.webp" },
  anketa: {
    page: "/produkti/anketa",
    open: "https://anketa.visionone.si",
    source: "https://github.com/MaliHorvat/anonymous-burnout-tracker",
    image: "/img/sw/anketa.webp",
  },
  poroka: {
    open: "https://porocni-organizator.visionone.si",
    source: "https://github.com/MaliHorvat/porocni_organizator",
    image: "/img/sw/poroka.webp",
  },
  securitydesk: {
    open: "https://securitydesk.visionone.si",
    source: "https://github.com/MaliHorvat/SecurityDesk",
    image: "/img/sw/securitydesk.webp",
  },
  servis: {
    open: "https://status-servisov.visionone.si",
    source: "https://github.com/MaliHorvat/status_servisov",
    image: "/img/sw/servis.webp",
  },
  frizer: { source: "https://github.com/MaliHorvat/visionone_frizer", image: "/img/sw/frizer.webp" },
  smarthome: { source: "https://github.com/MaliHorvat/smart-home.visionone.si", image: "/img/sw/smart-home.webp" },
  blagajna: { source: "https://github.com/MaliHorvat/blagajna.visionone.si", image: "/img/sw/blagajna.webp" },
};
