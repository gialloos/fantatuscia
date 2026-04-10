import React from 'react';
import { Link } from 'react-router-dom';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy">
      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Privacy Policy</h1>
            <p className="hero-subtitle">
              Informativa sulla privacy e trattamento dei dati personali
            </p>
            <p className="hero-date">Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}</p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="privacy-content">
        <div className="container">
          <div className="privacy-text">
            
            <div className="privacy-section">
              <h2>1. Titolare del Trattamento</h2>
              <p>
                Il titolare del trattamento dei dati personali è Fantatuscia, con sede in Via della Tuscia, 123 - 01100 Viterbo (VT), 
                Partita IVA: 12345678901, email: privacy@fantatuscia.it.
              </p>
            </div>

            <div className="privacy-section">
              <h2>2. Tipologie di Dati Raccolti</h2>
              <p>Raccogliamo i seguenti tipi di dati personali:</p>
              <ul>
                <li><strong>Dati di identificazione:</strong> nome, cognome, data di nascita, codice fiscale</li>
                <li><strong>Dati di contatto:</strong> indirizzo email, numero di telefono, indirizzo di residenza</li>
                <li><strong>Dati di navigazione:</strong> indirizzo IP, tipo di browser, pagine visitate</li>
                <li><strong>Dati di gioco:</strong> statistiche, classifiche, risultati delle partite</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>3. Finalità del Trattamento</h2>
              <p>I dati personali vengono trattati per le seguenti finalità:</p>
              <ul>
                <li>Gestione dell'iscrizione alla lega di fantacalcio</li>
                <li>Organizzazione di tornei e competizioni</li>
                <li>Comunicazioni relative al servizio</li>
                <li>Invio di newsletter e aggiornamenti</li>
                <li>Adempimenti fiscali e contabili</li>
                <li>Miglioramento del servizio offerto</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>4. Base Giuridica del Trattamento</h2>
              <p>
                Il trattamento dei dati personali si basa su:
              </p>
              <ul>
                <li><strong>Consenso:</strong> per l'invio di comunicazioni promozionali</li>
                <li><strong>Contratto:</strong> per l'esecuzione del servizio di fantacalcio</li>
                <li><strong>Legittimo interesse:</strong> per il miglioramento del servizio</li>
                <li><strong>Obbligo di legge:</strong> per adempimenti fiscali</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>5. Conservazione dei Dati</h2>
              <p>
                I dati personali vengono conservati per il tempo necessario alle finalità per cui sono stati raccolti:
              </p>
              <ul>
                <li>Dati di iscrizione: per tutta la durata del rapporto contrattuale</li>
                <li>Dati fiscali: 10 anni dalla fine del rapporto</li>
                <li>Dati di navigazione: 12 mesi</li>
                <li>Dati per comunicazioni: fino alla revoca del consenso</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>6. Diritti dell'Interessato</h2>
              <p>L'utente ha il diritto di:</p>
              <ul>
                <li><strong>Accesso:</strong> ottenere informazioni sui dati trattati</li>
                <li><strong>Rettifica:</strong> correggere dati inesatti o incompleti</li>
                <li><strong>Cancellazione:</strong> richiedere la cancellazione dei dati</li>
                <li><strong>Limitazione:</strong> limitare il trattamento in determinate circostanze</li>
                <li><strong>Portabilità:</strong> ricevere i dati in formato strutturato</li>
                <li><strong>Opposizione:</strong> opporsi al trattamento per motivi legittimi</li>
              </ul>
              <p>
                Per esercitare questi diritti, contattare privacy@fantatuscia.it
              </p>
            </div>

            <div className="privacy-section">
              <h2>7. Comunicazione dei Dati</h2>
              <p>
                I dati personali non vengono comunicati a terzi, salvo nei seguenti casi:
              </p>
              <ul>
                <li>Partner tecnici per la gestione del servizio</li>
                <li>Autorità competenti su richiesta</li>
                <li>Altri utenti della lega (solo dati di gioco pubblici)</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>8. Sicurezza dei Dati</h2>
              <p>
                Adottiamo misure tecniche e organizzative appropriate per proteggere i dati personali 
                contro accessi non autorizzati, alterazioni, divulgazioni o distruzioni.
              </p>
            </div>

            <div className="privacy-section">
              <h2>9. Cookie</h2>
              <p>
                Il nostro sito utilizza cookie per migliorare l'esperienza utente. 
                Per maggiori informazioni, consulta la nostra <Link to="/cookie-policy">Cookie Policy</Link>.
              </p>
            </div>

            <div className="privacy-section">
              <h2>10. Modifiche alla Privacy Policy</h2>
              <p>
                Questa privacy policy può essere modificata nel tempo. Le modifiche sostanziali 
                verranno comunicate agli utenti via email o tramite avviso sul sito.
              </p>
            </div>

            <div className="privacy-section">
              <h2>11. Contatti</h2>
              <p>
                Per qualsiasi domanda relativa alla privacy policy, contattare:
              </p>
              <ul>
                <li>Email: privacy@fantatuscia.it</li>
                <li>Telefono: +39 123 456 7890</li>
                <li>Indirizzo: Via della Tuscia, 123 - 01100 Viterbo (VT)</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
