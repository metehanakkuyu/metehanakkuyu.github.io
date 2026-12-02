export type Locale = "nl" | "en";

export const contact = {
  email: "metehan.akkuyu@gmail.com",
  phone: "+32 456 71 54 35",
  phoneHref: "tel:+32456715435",
  linkedin: "https://www.linkedin.com/in/metehan-akkuyu",
  github: "https://github.com/metehanakkuyu",
  caw: "https://www.cawconsulting.be",
};

type Case = {
  id: string;
  org: string;
  title: string;
  period: string;
  intro: string;
  points: string[];
  stack: string[];
  link?: { href: string; label: string };
  note?: string;
};

type Dict = {
  meta: { title: string; description: string };
  nav: { work: string; experience: string; stack: string; contact: string; switchLabel: string; switchHref: string };
  hero: {
    role: string;
    lead: string;
    mail: string;
    cv: string;
    cvHref: string;
    quote: {
      title: string;
      number: string;
      to: string;
      toValue: string;
      from: string;
      fromValue: string;
      colItem: string;
      colProof: string;
      lines: { item: string; proof: string }[];
      availability: string;
      availabilityValue: string;
      start: string;
      startValue: string;
      stamp: string;
    };
  };
  work: { title: string; lead: string; cases: Case[]; diagram: DiagramLabels; regression: RegressionLabels; facadsoAlt: string[]; fellysAlt: string };
  experience: { title: string; items: { period: string; role: string; org: string; text: string }[] };
  stack: { title: string; groups: { name: string; items: string }[] };
  contactSection: {
    title: string;
    text: string;
    availability: string;
    mail: string;
    cvNl: string;
    cvEn: string;
  };
  footer: string;
};

export type DiagramLabels = {
  caption: string;
  clients: string;
  web: string;
  apps: string;
  dashboard: string;
  portal: string;
  api: string;
  auth: string;
  db: string;
  callcenter: string;
};

export type RegressionLabels = {
  caption: string;
  before: string;
  after: string;
  beforeValue: string;
  afterValue: string;
};

const nl: Dict = {
  meta: {
    title: "Metehan Akkuyu · Full-stack developer",
    description:
      "Full-stack developer uit Zele. Webapplicaties, native apps en koppelingen met React, Next.js, Node.js, C#/.NET en Azure. Beschikbaar voor freelance opdrachten.",
  },
  nav: { work: "Werk", experience: "Ervaring", stack: "Stack", contact: "Contact", switchLabel: "English", switchHref: "/en/" },
  hero: {
    role: "Full-stack developer in Zele, freelance via CAW Consulting",
    lead: "Ik bouw webapplicaties, native apps en koppelingen, van eerste schets tot productie. Meestal alleen, soms met een team dat ik leid.",
    mail: "Mail mij",
    cv: "Download cv",
    cvHref: "/cv/CV-Metehan-Akkuyu-NL.pdf",
    quote: {
      title: "Offerte",
      number: "Nr. 2026-12",
      to: "Aan",
      toValue: "Jouw team of project",
      from: "Van",
      fromValue: "Metehan Akkuyu",
      colItem: "Omschrijving",
      colProof: "Gebouwd bij",
      lines: [
        { item: "Webapplicaties in React en Next.js", proof: "Facadso, Memo, MeetMatch" },
        { item: "Backend en API's in Node.js, C#/.NET en Azure", proof: "Memo, Facadso" },
        { item: "Native iOS- en Android-apps", proof: "Memo, CAW Consulting" },
        { item: "Online betalen en Peppol e-facturatie", proof: "Facadso" },
        { item: "Leiding over een team van 3 developers", proof: "MeetMatch" },
      ],
      availability: "Beschikbaarheid",
      availabilityValue: "± 50 u per week, remote",
      start: "Start",
      startValue: "In onderling overleg",
      stamp: "Beschikbaar voor freelance",
    },
  },
  work: {
    title: "Werk",
    lead: "Vier projecten die tonen hoe ik werk: van productidee tot betaalde facturen, van testautomatisatie tot de website van een lokale zaak.",
    facadsoAlt: [
      "Dashboard van Facadso met omzet, openstaande facturen en recente activiteit",
      "Facadso op een smartphone",
    ],
    fellysAlt: "Homepage van Felly's Beauty Clinic",
    diagram: {
      caption: "Hoe de onderdelen samenhangen. Screenshots van dit project zijn vertrouwelijk.",
      clients: "Klanten",
      web: "Web",
      apps: "iOS en Android",
      dashboard: "Klantendashboard",
      portal: "Intern portaal",
      api: "API op Azure",
      auth: "Entra ID",
      db: "PostgreSQL",
      callcenter: "Callcenterplatform",
    },
    regression: {
      caption: "Tijd voor één volledige visuele testronde, per release.",
      before: "Manueel",
      after: "Geautomatiseerd",
      beforeValue: "± 60 min",
      afterValue: "< 3 min",
    },
    cases: [
      {
        id: "facadso",
        org: "Facadso",
        title: "Facturatie voor Belgische vakmensen, van idee tot live platform",
        period: "Eigen product, 2026",
        intro:
          "Facadso helpt loodgieters, elektriciens en aannemers met offertes, facturen en betalingen, zonder dat het avondwerk wordt. Ik ontwierp, bouwde en lanceerde het alleen.",
        points: [
          "Offertes, facturen, creditnota's en terugkerende facturen met automatische btw en pdf's in de taal van de klant (NL, EN, FR).",
          "Klanten betalen online via Mollie of met een betaal-QR-code op de factuur; de betaling wordt automatisch bevestigd.",
          "Peppol e-facturatie (UBL) voor het verzenden en ontvangen van e-facturen.",
          "AI-documentverwerking: pdf's en foto's van facturen en kassabonnen worden automatisch uitgelezen, verwerkt en centraal bewaard, met CSV-export voor de boekhouder.",
          "Automatische tests, CI/CD met een staging- en productieomgeving, monitoring met Sentry.",
        ],
        stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "Mollie", "Peppol", "Claude API", "Vercel"],
        link: { href: "https://facadso.be", label: "Bekijk facadso.be" },
        note: "De code is privé. Ik loop er graag samen door in een gesprek of via scherm delen.",
      },
      {
        id: "memo",
        org: "Memo Contactcenter",
        title: "Klantendashboard, intern portaal en native apps",
        period: "Software developer, sinds juli 2026",
        intro:
          "Voor een contactcenter bouwde ik van nul een dashboard waarin klanten hun gegevens terugvinden, en een portaal voor de interne medewerkers. Frontend en backend.",
        points: [
          "Backend en authenticatie op Microsoft Azure met Entra ID.",
          "Native iOS- en Android-app van het dashboard met React Native.",
          "Meegewerkt aan de callcentersoftware tijdens een platformmigratie.",
        ],
        stack: ["Next.js", "React", "React Native", "PostgreSQL", "Azure", "Entra ID", "Twilio", "ElevenLabs"],
      },
      {
        id: "meetmatch",
        org: "MeetMatch",
        title: "Visuele regressietests die een uur werk tot drie minuten herleiden",
        period: "Team lead front-end, 2020 – 2025",
        intro:
          "MeetMatch (nu Apella) koppelt professionals op beurzen en congressen met AI-matchmaking. Na elke codewijziging moest elke pagina op elk toestel manueel nagekeken worden.",
        points: [
          "Testsysteem gebouwd met Puppeteer en beeldvergelijking dat na elke wijziging alle pagina's en toestellen controleert.",
          "Eigenaar van de front-end architectuur, daarnaast backendwerk in Node.js (Express) en MySQL.",
          "Team van 3 developers geleid: aanwerving, begeleiding en taakverdeling.",
        ],
        stack: ["JavaScript", "AngularJS", "Node.js", "Express", "MySQL", "Puppeteer"],
      },
      {
        id: "caw",
        org: "CAW Consulting",
        title: "Websites, apps en automatisering voor kmo's",
        period: "Eigen zaak, sinds 2018",
        intro:
          "Onder CAW Consulting bouw ik voor Belgische kmo's en zelfstandigen: vaste prijs, korte doorlooptijd en ik blijf het aanspreekpunt na de lancering.",
        points: [
          "Websites en webshops in Next.js, WordPress en WooCommerce.",
          "Native apps en Windows-applicaties in C#/.NET.",
          "Automatisering: automatische offertes, documentextractie en AI-assistenten.",
          "Recente klant: Felly's Beauty Clinic, een beautysalon in Zele.",
        ],
        stack: ["Next.js", "WordPress", "WooCommerce", "C#/.NET", "iOS", "Android", "Python"],
        link: { href: "https://www.cawconsulting.be", label: "Bekijk cawconsulting.be" },
      },
    ],
  },
  experience: {
    title: "Ervaring",
    items: [
      { period: "08/2026 – nu", role: "Oprichter en developer", org: "Facadso", text: "Facturatieplatform met Mollie en Peppol." },
      { period: "07/2026 – nu", role: "Software developer", org: "Memo Contactcenter", text: "Klantendashboard, intern portaal en native apps." },
      { period: "03/2025 – 06/2026", role: "Eigen projecten en bijscholing AI", org: "Zelfstandig", text: "Tradingdashboard met Telegram-meldingen, AI-agents, mini-ERP in .NET 8." },
      { period: "10/2020 – 03/2025", role: "Team lead front-end developer", org: "MeetMatch", text: "Front-end architectuur, testautomatisatie, team van 3." },
      { period: "12/2018 – nu", role: "Oprichter en freelance developer", org: "CAW Consulting", text: "Websites, apps en automatisering voor kmo's, in bijberoep sinds 2026." },
    ],
  },
  stack: {
    title: "Stack",
    groups: [
      { name: "Frontend", items: "React, Next.js, TypeScript, Angular, Vue.js, Tailwind CSS" },
      { name: "Backend", items: "Node.js, C#/.NET, Python, PHP, REST API's" },
      { name: "Mobiel en desktop", items: "React Native, native iOS en Android, Windows-apps in .NET" },
      { name: "Data", items: "PostgreSQL, SQL Server, MySQL, Supabase, Prisma, SQLite" },
      { name: "Cloud", items: "Azure, Entra ID, Vercel, Docker, GitHub Actions" },
      { name: "Koppelingen en AI", items: "Mollie, Peppol, Twilio, ElevenLabs, LLM-API's, documentextractie" },
    ],
  },
  contactSection: {
    title: "Samenwerken",
    text: "Ik neem freelance opdrachten aan naast mijn vaste job. Remote werkt het best: op weekdagen vanaf 16 uur en het volledige weekend, samen ongeveer 50 uur per week.",
    availability: "Gevestigd in Zele, Oost-Vlaanderen.",
    mail: "Mail mij",
    cvNl: "Cv (Nederlands)",
    cvEn: "Cv (English)",
  },
  footer: "Zelf ontworpen en gebouwd met Next.js. De code staat op GitHub.",
};

const en: Dict = {
  meta: {
    title: "Metehan Akkuyu · Full-stack developer",
    description:
      "Full-stack developer based in Belgium. Web applications, native apps and integrations with React, Next.js, Node.js, C#/.NET and Azure. Available for freelance work.",
  },
  nav: { work: "Work", experience: "Experience", stack: "Stack", contact: "Contact", switchLabel: "Nederlands", switchHref: "/" },
  hero: {
    role: "Full-stack developer in Zele, Belgium, freelancing as CAW Consulting",
    lead: "I build web applications, native apps and integrations, from first sketch to production. Mostly on my own, sometimes with a team I lead.",
    mail: "Email me",
    cv: "Download CV",
    cvHref: "/cv/CV-Metehan-Akkuyu-EN.pdf",
    quote: {
      title: "Quote",
      number: "No. 2026-12",
      to: "To",
      toValue: "Your team or project",
      from: "From",
      fromValue: "Metehan Akkuyu",
      colItem: "Description",
      colProof: "Built at",
      lines: [
        { item: "Web applications in React and Next.js", proof: "Facadso, Memo, MeetMatch" },
        { item: "Backend and APIs in Node.js, C#/.NET and Azure", proof: "Memo, Facadso" },
        { item: "Native iOS and Android apps", proof: "Memo, CAW Consulting" },
        { item: "Online payments and Peppol e-invoicing", proof: "Facadso" },
        { item: "Leading a team of 3 developers", proof: "MeetMatch" },
      ],
      availability: "Availability",
      availabilityValue: "± 50 h per week, remote",
      start: "Start",
      startValue: "By agreement",
      stamp: "Available for freelance",
    },
  },
  work: {
    title: "Work",
    lead: "Four projects that show how I work: from product idea to paid invoices, from test automation to the website of a local business.",
    facadsoAlt: [
      "Facadso dashboard with revenue, open invoices and recent activity",
      "Facadso on a smartphone",
    ],
    fellysAlt: "Felly's Beauty Clinic homepage",
    diagram: {
      caption: "How the parts fit together. Screenshots of this project are confidential.",
      clients: "Clients",
      web: "Web",
      apps: "iOS and Android",
      dashboard: "Client dashboard",
      portal: "Internal portal",
      api: "API on Azure",
      auth: "Entra ID",
      db: "PostgreSQL",
      callcenter: "Contact-center platform",
    },
    regression: {
      caption: "Time for one full visual test pass, per release.",
      before: "Manual",
      after: "Automated",
      beforeValue: "± 60 min",
      afterValue: "< 3 min",
    },
    cases: [
      {
        id: "facadso",
        org: "Facadso",
        title: "Invoicing for Belgian tradespeople, from idea to live platform",
        period: "Own product, 2026",
        intro:
          "Facadso helps plumbers, electricians and contractors with quotes, invoices and payments, without spending their evenings on admin. I designed, built and launched it on my own.",
        points: [
          "Quotes, invoices, credit notes and recurring invoices with automatic VAT and PDFs in the client's language (NL, EN, FR).",
          "Clients pay online through Mollie or with a payment QR code on the invoice; payments are confirmed automatically.",
          "Peppol e-invoicing (UBL) for sending and receiving e-invoices.",
          "AI document processing: PDFs and photos of invoices and receipts are read, processed and stored in one place automatically, with CSV export for the accountant.",
          "Automated tests, CI/CD with staging and production environments, monitoring with Sentry.",
        ],
        stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "Mollie", "Peppol", "Claude API", "Vercel"],
        link: { href: "https://facadso.be", label: "Visit facadso.be" },
        note: "The code is private. I'm happy to walk you through it in an interview or over screen sharing.",
      },
      {
        id: "memo",
        org: "Memo Contactcenter",
        title: "Client dashboard, internal portal and native apps",
        period: "Software developer, since July 2026",
        intro:
          "For a contact center I built, from scratch, a dashboard where clients find their data and a portal for internal staff. Frontend and backend.",
        points: [
          "Backend and authentication on Microsoft Azure with Entra ID.",
          "Native iOS and Android app of the dashboard with React Native.",
          "Contributed to the contact-center software during a platform migration.",
        ],
        stack: ["Next.js", "React", "React Native", "PostgreSQL", "Azure", "Entra ID", "Twilio", "ElevenLabs"],
      },
      {
        id: "meetmatch",
        org: "MeetMatch",
        title: "Visual regression tests that turn an hour of work into three minutes",
        period: "Front-end team lead, 2020 – 2025",
        intro:
          "MeetMatch (now Apella) connects professionals at trade fairs and conferences with AI matchmaking. After every code change, each page had to be checked by hand on every device.",
        points: [
          "Built a test system with Puppeteer and image comparison that checks every page and device after each change.",
          "Owned the front-end architecture, plus backend work in Node.js (Express) and MySQL.",
          "Led a team of 3 developers: hiring, mentoring and task delegation.",
        ],
        stack: ["JavaScript", "AngularJS", "Node.js", "Express", "MySQL", "Puppeteer"],
      },
      {
        id: "caw",
        org: "CAW Consulting",
        title: "Websites, apps and automation for small businesses",
        period: "Own company, since 2018",
        intro:
          "As CAW Consulting I build for Belgian SMEs and self-employed clients: fixed price, short lead times, and I stay their point of contact after launch.",
        points: [
          "Websites and webshops in Next.js, WordPress and WooCommerce.",
          "Native apps and Windows applications in C#/.NET.",
          "Automation: automated quotes, document extraction and AI assistants.",
          "Recent client: Felly's Beauty Clinic, a beauty salon in Zele.",
        ],
        stack: ["Next.js", "WordPress", "WooCommerce", "C#/.NET", "iOS", "Android", "Python"],
        link: { href: "https://www.cawconsulting.be/en/", label: "Visit cawconsulting.be" },
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      { period: "08/2026 – now", role: "Founder and developer", org: "Facadso", text: "Invoicing platform with Mollie and Peppol." },
      { period: "07/2026 – now", role: "Software developer", org: "Memo Contactcenter", text: "Client dashboard, internal portal and native apps." },
      { period: "03/2025 – 06/2026", role: "Personal projects and AI upskilling", org: "Independent", text: "Trading dashboard with Telegram alerts, AI agents, mini-ERP in .NET 8." },
      { period: "10/2020 – 03/2025", role: "Front-end team lead", org: "MeetMatch", text: "Front-end architecture, test automation, team of 3." },
      { period: "12/2018 – now", role: "Founder and freelance developer", org: "CAW Consulting", text: "Websites, apps and automation for SMEs, part-time since 2026." },
    ],
  },
  stack: {
    title: "Stack",
    groups: [
      { name: "Frontend", items: "React, Next.js, TypeScript, Angular, Vue.js, Tailwind CSS" },
      { name: "Backend", items: "Node.js, C#/.NET, Python, PHP, REST APIs" },
      { name: "Mobile and desktop", items: "React Native, native iOS and Android, Windows apps in .NET" },
      { name: "Data", items: "PostgreSQL, SQL Server, MySQL, Supabase, Prisma, SQLite" },
      { name: "Cloud", items: "Azure, Entra ID, Vercel, Docker, GitHub Actions" },
      { name: "Integrations and AI", items: "Mollie, Peppol, Twilio, ElevenLabs, LLM APIs, document extraction" },
    ],
  },
  contactSection: {
    title: "Work together",
    text: "I take on freelance assignments alongside my full-time job. Remote works best: weekdays from 4 pm and full weekends, around 50 hours a week in total.",
    availability: "Based in Zele, East Flanders, Belgium.",
    mail: "Email me",
    cvNl: "CV (Dutch)",
    cvEn: "CV (English)",
  },
  footer: "Designed and built by me with Next.js. The code is on GitHub.",
};

export const dict: Record<Locale, Dict> = { nl, en };
