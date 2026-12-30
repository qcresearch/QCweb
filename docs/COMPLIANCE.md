# Obblighi di legge per il sito

Verifica del 29 dicembre 2026 per una S.r.l.s. italiana, microimpresa, con un
sito informativo: niente vendita online, cookie o statistiche; un modulo di
contatto (aggiunto il 30 dicembre 2026, vedi `CONTACT-FORM.md`). Non
sostituisce il parere di un legale o del commercialista.

## Cosa deve esserci, sempre e su ogni sito della società

"Sempre" è alla lettera: le informazioni generali devono essere "facilmente
accessibili, in modo diretto e permanente" e aggiornate (art. 7 D.Lgs. 70/2003).
Per questo stanno nel footer di ogni pagina e in `/legal/`.

| Informazione | Norma | Sanzione |
|---|---|---|
| Partita IVA **nella home page** | [Art. 35 DPR 633/1972][iva35]; dal 1° gennaio 2027 art. 68 [D.Lgs. 10/2026][tuiva] | 250–2.000 € ([art. 11 D.Lgs. 471/1997][s471]; dal 2027 art. 36 [D.Lgs. 173/2024][s173]) |
| Denominazione "di società a responsabilità limitata semplificata" | [Art. 2463-bis c.c.][cc2463] | — |
| Sede, ufficio del registro delle imprese, numero d'iscrizione | [Art. 2250 c.c.][cc2250] | 103–1.032 € ([art. 2630 c.c.][cc2630]) |
| Capitale versato, come risulta dall'ultimo bilancio | Artt. 2250 e 2463-bis c.c. | come sopra |
| Socio unico o stato di liquidazione, **solo se ricorrono** | Art. 2250 c.c. | come sopra |
| Numero REA o registro delle imprese, e-mail, contatti rapidi | [Art. 7 D.Lgs. 70/2003][ec7] | 103–10.000 €, raddoppiabili ([art. 21][ec21]) |
| Un secondo contatto rapido **oltre all'e-mail** (telefono o modulo) | [Corte di giustizia UE, C-298/07][cgue] | come sopra |
| Informativa privacy | Artt. 12–14 [GDPR][gdpr] | fino a 20 milioni € o 4% del fatturato (art. 83) |

Il modulo basta al posto del telefono solo se si risponde in fretta via e-mail
(nel caso deciso dalla Corte: 30–60 minuti). A chi, dopo aver scritto, chiede un
contatto non elettronico va dato un recapito, per esempio un telefono.

La PEC non è obbligatoria sul sito: la pubblichiamo perché è un recapito utile.
Le stesse indicazioni degli artt. 2250 e 2463-bis valgono anche per atti e
corrispondenza: fatture, carta intestata, firma delle e-mail.

## Cosa non serve, e quando servirebbe

| Tema | Perché oggi no | Quando sì |
|---|---|---|
| Banner cookie | Il sito non salva né legge nulla sul dispositivo ([art. 122 Codice privacy][priv122], [FAQ del Garante][garante]) | Prima di aggiungere statistiche di terzi, video o mappe incorporati, pixel |
| Accessibilità obbligatoria | Le microimprese che forniscono servizi sono esentate ([art. 3 c. 3 D.Lgs. 82/2022][acc]); la L. 4/2004 riguarda i privati sopra i 500 milioni € di fatturato | Da 10 addetti in su, o oltre 2 milioni € di fatturato e di bilancio, se si vende online a consumatori |
| Condizioni di vendita e recesso | Nessun contratto si conclude sul sito | Con vendita online |
| Contributi pubblici sul sito | Dovuto solo a chi ne riceve per almeno 10.000 € l'anno | Entro il 30 giugno dell'anno dopo ([L. 124/2017, c. 125-bis][l124]) |
| Avviso sull'IA | Nel sito non ci sono chatbot. Per gli incarichi intellettuali l'uso dell'IA va comunicato al cliente ([art. 13 L. 132/2025][ai]): il posto giusto è la lettera d'incarico | Se si aggiunge un assistente virtuale |

## Regole per chi modifica i testi

- Clienti, esperienze e risultati citati devono essere dimostrabili: l'Autorità
  può chiederne le prove e la pubblicità ingannevole tra imprese è punita con
  5.000–500.000 € ([art. 8 D.Lgs. 145/2007][dl145]).
- Per citare un cliente per nome o logo serve il suo consenso.
- I dati stanno in `src/content/site.ts`, i testi in `src/content/legal.ts`. Se
  cambiano sede, capitale, soci o recapiti, vanno aggiornati subito.
- Ogni nuovo servizio esterno (statistiche, moduli, video, hosting) richiede
  prima l'aggiornamento dell'informativa, in inglese e in italiano.

[iva35]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1972-10-26;633~art35!vig=2026-12-01
[tuiva]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-01-19;10
[s471]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1997-12-18;471~art11!vig=2026-12-01
[s173]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2024-11-05;173
[cc2463]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2463bis
[cc2250]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2250
[cc2630]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2630
[ec7]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2003-04-09;70~art7
[ec21]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2003-04-09;70~art21
[cgue]: https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:62007CJ0298
[gdpr]: https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R0679
[priv122]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2003-06-30;196~art122
[garante]: https://www.garanteprivacy.it/faq/cookie
[acc]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2022-05-27;82~art3
[l124]: https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/economia-imprese/industria/FOGLIA84/modulistica/L124_2017.pdf
[ai]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025-09-23;132~art13
[dl145]: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2007-08-02;145~art8
