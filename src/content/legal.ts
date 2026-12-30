import type { LegalText } from "./types";
import { site } from "./site";

const { legal, contactEmail, contactFormUrl, contactPhone } = site;
const reach = [contactEmail, contactPhone, `PEC ${legal.pec}`].filter(Boolean).join(", ");
const controller = `${legal.fullName}, ${legal.registeredOffice}. ${reach}.`;

/** Company details (what the law wants on the site), then the site's terms. */
export const legalRows: { en: string; it: string; value: string }[] = [
  { en: "Company name", it: "Denominazione", value: legal.fullName },
  { en: "Registered office", it: "Sede legale", value: legal.registeredOffice },
  { en: "VAT number and tax code", it: "Partita IVA e codice fiscale", value: `IT ${legal.vatNumber}` },
  {
    en: "Companies register",
    it: "Registro delle imprese",
    value: `${legal.companiesRegister}, no. ${legal.vatNumber}`,
  },
  ...(legal.reaNumber ? [{ en: "REA number", it: "Numero REA", value: legal.reaNumber }] : []),
  { en: "Share capital, fully paid up", it: "Capitale sociale, interamente versato", value: legal.paidUpCapital },
  ...(contactEmail ? [{ en: "E-mail", it: "E-mail", value: contactEmail }] : []),
  ...(contactPhone ? [{ en: "Phone", it: "Telefono", value: contactPhone }] : []),
  { en: "Certified e-mail (PEC)", it: "PEC", value: legal.pec },
];

export const legalNotice: LegalText[] = [
  {
    lang: "en",
    heading: "Terms of use",
    sections: [
      {
        title: "Information only",
        body: "This site describes our services. It is not an offer to the public, no contract can be concluded through it, and its content is not medical, statistical or legal advice on a specific case. The terms of each engagement are set in a written proposal.",
      },
      {
        title: "Intellectual property",
        body: `Texts, logo and graphics belong to ${site.name} or are used with permission. Open-source projects linked from this site are governed by the licences in their repositories.`,
      },
      {
        title: "External links",
        body: "We link to sites run by others, such as GitHub. We do not control their content or how they process data.",
      },
    ],
  },
  {
    lang: "it",
    heading: "Condizioni d'uso",
    sections: [
      {
        title: "Finalità informativa",
        body: "Il sito descrive i nostri servizi. Non è un'offerta al pubblico, non consente di concludere contratti e i suoi contenuti non sono una consulenza medica, statistica o legale su un caso specifico. Le condizioni di ogni incarico sono definite in una proposta scritta.",
      },
      {
        title: "Proprietà intellettuale",
        body: `Testi, logo ed elementi grafici appartengono a ${site.name} o sono usati con autorizzazione. I progetti open source collegati al sito sono regolati dalle licenze dei rispettivi repository.`,
      },
      {
        title: "Link esterni",
        body: "Il sito rimanda a siti gestiti da altri, ad esempio GitHub. Non ne controlliamo i contenuti né il modo in cui trattano i dati.",
      },
    ],
  },
];

/**
 * Privacy notice (art. 13 GDPR). It describes a static site with no cookies,
 * analytics or third-party content; the contact form is mentioned only when it
 * is active. Update it before adding anything else.
 */
export const privacyUpdated = { en: "30 December 2026", it: "30 dicembre 2026" };

export const privacyNotice: LegalText[] = [
  {
    lang: "en",
    heading: "English",
    sections: [
      { title: "Who is responsible", body: `The data controller is ${controller}` },
      {
        title: "Visiting the site",
        body: "The site is hosted on GitHub Pages, a service of GitHub, Inc. (USA). When you open a page, GitHub records your IP address for security purposes. We do not receive or consult those records; GitHub sets how long they are kept, as explained in its privacy statement (docs.github.com/site-policy). The legal basis is our legitimate interest in keeping the site available and secure (art. 6(1)(f) GDPR).",
      },
      {
        title: "Cookies",
        body: "The site uses no cookies or other tracking tools, no analytics and no content loaded from third parties. That is why you see no cookie banner.",
      },
      {
        title: "When you contact us",
        body: "We use your contact details and what you write only to reply and, if you ask for it, to prepare a proposal. The legal basis is taking steps at your request before a contract (art. 6(1)(b) GDPR) or our legitimate interest in answering (art. 6(1)(f)). You are free not to provide data, but then we cannot reply. Please do not send patient data or other health data.",
      },
      ...(contactFormUrl
        ? [
            {
              title: "Contact form",
              body: "When you press Send message, your name, e-mail address, topic and message go to a script in our Google Workspace account, which turns them into an e-mail to us. Your browser connects to Google only at that moment, so Google also receives your IP address.",
            },
          ]
        : []),
      {
        title: "Applications and CVs",
        body: "We use CVs only to assess a possible collaboration (art. 6(1)(b) GDPR). Please leave out health data and other sensitive information that is not needed.",
      },
      {
        title: "How long we keep data",
        body: "Enquiries that lead to nothing: 12 months from the last message. CVs: 12 months from receipt. Correspondence and documents of an engagement: 10 years, as Italian law requires for accounting records (art. 2220 of the Civil Code).",
      },
      {
        title: "Who receives data",
        body: "Google, which provides our e-mail (Google Workspace), and our other IT providers, acting on our instructions, and our accountants and legal advisers when needed. We do not sell data, publish it or use it for marketing, profiling or automated decisions.",
      },
      {
        title: "Transfers outside the EU",
        body: "Our e-mail may also be processed outside the EU, including in the United States. GitHub, Inc. and Google LLC are in the United States and declare that they adhere to the EU–U.S. Data Privacy Framework, covered by the European Commission's adequacy decision (EU) 2023/1795.",
      },
      {
        title: "Your rights",
        body: `You can ask for access to your data, its correction, deletion, restriction or portability, and you can object to processing based on legitimate interest (arts. 15–22 GDPR). Write to ${reach}. You can also complain to the Italian data protection authority (www.garanteprivacy.it) or to the authority of the country where you live or work.`,
      },
      {
        title: "Client projects",
        body: "Data processed in consulting engagements is governed by the agreement signed with each client, not by this notice.",
      },
    ],
  },
  {
    lang: "it",
    heading: "Italiano",
    sections: [
      { title: "Titolare del trattamento", body: `Il titolare del trattamento è ${controller.replace("Italy", "Italia")}` },
      {
        title: "Visita al sito",
        body: "Il sito è ospitato su GitHub Pages, servizio di GitHub, Inc. (USA). Quando apri una pagina, GitHub registra il tuo indirizzo IP per ragioni di sicurezza. Noi non riceviamo né consultiamo queste registrazioni; i tempi di conservazione sono stabiliti da GitHub e indicati nella sua informativa (docs.github.com/site-policy). La base giuridica è il nostro legittimo interesse a mantenere il sito disponibile e sicuro (art. 6, par. 1, lett. f, GDPR).",
      },
      {
        title: "Cookie",
        body: "Il sito non usa cookie né altri strumenti di tracciamento, non fa statistiche e non carica contenuti da terzi. Per questo non vedi alcun banner.",
      },
      {
        title: "Quando ci contatti",
        body: "Usiamo i tuoi recapiti e ciò che ci scrivi solo per risponderti e, se lo chiedi, per preparare una proposta. La base giuridica è l'esecuzione di misure precontrattuali su tua richiesta (art. 6, par. 1, lett. b, GDPR) o il nostro legittimo interesse a rispondere (lett. f). Fornire i dati è facoltativo, ma senza non possiamo risponderti. Non inviarci dati di pazienti o altri dati sulla salute.",
      },
      ...(contactFormUrl
        ? [
            {
              title: "Modulo di contatto",
              body: "Quando premi Send message, nome, indirizzo e-mail, argomento e messaggio arrivano a uno script del nostro account Google Workspace, che li trasforma in un'e-mail per noi. Il browser si collega a Google solo in quel momento, quindi Google riceve anche il tuo indirizzo IP.",
            },
          ]
        : []),
      {
        title: "Candidature e curriculum",
        body: "Usiamo i curriculum solo per valutare una possibile collaborazione (art. 6, par. 1, lett. b, GDPR). Non inserire dati sulla salute o altre informazioni sensibili non necessarie.",
      },
      {
        title: "Per quanto tempo conserviamo i dati",
        body: "Richieste senza seguito: 12 mesi dall'ultimo messaggio. Curriculum: 12 mesi dalla ricezione. Corrispondenza e documenti di un incarico: 10 anni, come previsto per le scritture contabili (art. 2220 c.c.).",
      },
      {
        title: "Chi riceve i dati",
        body: "Google, che fornisce la nostra posta elettronica (Google Workspace), e gli altri nostri fornitori informatici, che agiscono su nostre istruzioni, e se necessario i nostri consulenti contabili e legali. Non vendiamo né diffondiamo i dati e non li usiamo per marketing, profilazione o decisioni automatizzate.",
      },
      {
        title: "Trasferimenti fuori dall'UE",
        body: "La nostra posta può essere trattata anche fuori dall'UE, compresi gli Stati Uniti. GitHub, Inc. e Google LLC hanno sede negli Stati Uniti e dichiarano di aderire al Data Privacy Framework UE-USA, oggetto della decisione di adeguatezza (UE) 2023/1795 della Commissione europea.",
      },
      {
        title: "I tuoi diritti",
        body: `Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione o la portabilità, e puoi opporti ai trattamenti basati sul legittimo interesse (artt. 15-22 GDPR). Scrivi a ${reach}. Puoi anche presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it) o all'autorità del Paese in cui vivi o lavori.`,
      },
      {
        title: "Progetti dei clienti",
        body: "I dati trattati negli incarichi di consulenza sono regolati dall'accordo firmato con ciascun cliente, non da questa informativa.",
      },
    ],
  },
];
