# Attivare il modulo di contatto

Il sito è statico e non può spedire e-mail. Lo fa uno script nel Google
Workspace dell'azienda, che è già il fornitore della posta: nessun altro
servizio riceve i dati e nel repository non c'è nessuna password.

1. Apri <https://script.google.com> con l'account **@quantumcare.science**, non
   con un Gmail personale, e crea un **Nuovo progetto**.
2. Cancella il codice presente, incolla tutto [`contact-form.gs`](contact-form.gs)
   e salva.
3. **Esegui il deployment → Nuovo deployment**, tipo **App web**:
   - *Esegui come*: **Me**
   - *Chi ha accesso*: **Chiunque** (non "Chiunque abbia un account Google")
4. Autorizza lo script: chiede solo di inviare e-mail a tuo nome.
5. Copia l'**URL dell'app web** (finisce con `/exec`) in `contactFormUrl`, in
   `src/content/site.ts`. Finché il valore è `null` il modulo non compare.
6. Prova il modulo dal sito e controlla che il messaggio arrivi a
   `info@quantumcare.science` (guarda anche nello spam).

Se modifichi lo script: **Gestisci deployment → Modifica → Nuova versione**.
Con un nuovo deployment cambierebbe l'URL.
