import React from 'react';
import './CookiePolicy.css';

const CookiePolicy = () => {
  return (
    <div className="cookie-policy">
      {/* Hero Section */}
      <section className="cookie-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Cookie Policy</h1>
            <p className="hero-subtitle">
              Informativa sull'utilizzo dei cookie
            </p>
            <p className="hero-date">Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}</p>
          </div>
        </div>
      </section>

      {/* Cookie Content */}
      <section className="cookie-content">
        <div className="container">
          <div className="cookie-text">
            
            <div className="cookie-section">
              <h2>1. Cosa sono i Cookie</h2>
              <p>
                I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente 
                quando visita un sito web. Vengono utilizzati per migliorare l'esperienza di navigazione 
                e fornire funzionalità personalizzate.
              </p>
            </div>

            <div className="cookie-section">
              <h2>2. Tipologie di Cookie Utilizzati</h2>
              
              <div className="cookie-types">
                <div className="cookie-type">
                  <h3>Cookie Tecnici (Necessari)</h3>
                  <p>
                    Questi cookie sono essenziali per il funzionamento del sito e non possono essere disabilitati. 
                    Includono cookie di sessione e di sicurezza.
                  </p>
                  <ul>
                    <li>Cookie di autenticazione utente</li>
                    <li>Cookie di sicurezza</li>
                    <li>Cookie di preferenze lingua</li>
                    <li>Cookie di carrello (se applicabile)</li>
                  </ul>
                </div>

                <div className="cookie-type">
                  <h3>Cookie di Prestazioni</h3>
                  <p>
                    Questi cookie raccolgono informazioni su come gli utenti utilizzano il sito web, 
                    aiutandoci a migliorare le prestazioni e l'esperienza utente.
                  </p>
                  <ul>
                    <li>Cookie di analisi (Google Analytics)</li>
                    <li>Cookie di monitoraggio errori</li>
                    <li>Cookie di test A/B</li>
                  </ul>
                </div>

                <div className="cookie-type">
                  <h3>Cookie di Funzionalità</h3>
                  <p>
                    Questi cookie permettono al sito di ricordare le scelte dell'utente e fornire 
                    funzionalità migliorate e personalizzate.
                  </p>
                  <ul>
                    <li>Cookie di preferenze utente</li>
                    <li>Cookie di tema (chiaro/scuro)</li>
                    <li>Cookie di localizzazione</li>
                  </ul>
                </div>

                <div className="cookie-type">
                  <h3>Cookie di Marketing</h3>
                  <p>
                    Questi cookie vengono utilizzati per mostrare annunci pubblicitari pertinenti 
                    e misurare l'efficacia delle campagne pubblicitarie.
                  </p>
                  <ul>
                    <li>Cookie di targeting pubblicitario</li>
                    <li>Cookie di remarketing</li>
                    <li>Cookie di social media</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="cookie-section">
              <h2>3. Cookie di Terze Parti</h2>
              <p>
                Il nostro sito può utilizzare cookie di terze parti per fornire servizi aggiuntivi:
              </p>
              <ul>
                <li><strong>Google Analytics:</strong> per l'analisi del traffico web</li>
                <li><strong>Google Maps:</strong> per la visualizzazione di mappe</li>
                <li><strong>Social Media:</strong> per la condivisione sui social network</li>
                <li><strong>YouTube:</strong> per la visualizzazione di video</li>
              </ul>
            </div>

            <div className="cookie-section">
              <h2>4. Durata dei Cookie</h2>
              <div className="cookie-duration">
                <div className="duration-item">
                  <h3>Cookie di Sessione</h3>
                  <p>Vengono eliminati quando chiudi il browser</p>
                </div>
                <div className="duration-item">
                  <h3>Cookie Persistenti</h3>
                  <p>Rimangono sul dispositivo per un periodo determinato (da 1 giorno a 2 anni)</p>
                </div>
              </div>
            </div>

            <div className="cookie-section">
              <h2>5. Gestione dei Cookie</h2>
              <p>
                Puoi gestire le preferenze sui cookie in diversi modi:
              </p>
              
              <div className="cookie-management">
                <div className="management-method">
                  <h3>Impostazioni del Browser</h3>
                  <p>
                    La maggior parte dei browser permette di bloccare o eliminare i cookie. 
                    Consulta la guida del tuo browser per le istruzioni specifiche.
                  </p>
                </div>

                <div className="management-method">
                  <h3>Banner di Consenso</h3>
                  <p>
                    Al primo accesso al sito, apparirà un banner che ti permetterà di 
                    accettare o rifiutare i cookie non necessari.
                  </p>
                </div>

                <div className="management-method">
                  <h3>Link di Opt-out</h3>
                  <p>
                    Per i cookie di terze parti, puoi utilizzare i link di opt-out forniti 
                    dai rispettivi servizi.
                  </p>
                </div>
              </div>
            </div>

            <div className="cookie-section">
              <h2>6. Conseguenze della Disabilitazione</h2>
              <p>
                Disabilitare i cookie può influire sul funzionamento del sito:
              </p>
              <ul>
                <li>Alcune funzionalità potrebbero non essere disponibili</li>
                <li>L'esperienza di navigazione potrebbe essere compromessa</li>
                <li>Potrebbe essere necessario reinserire le preferenze ad ogni visita</li>
                <li>Alcuni servizi di terze parti potrebbero non funzionare</li>
              </ul>
            </div>

            <div className="cookie-section">
              <h2>7. Aggiornamenti della Cookie Policy</h2>
              <p>
                Questa cookie policy può essere aggiornata periodicamente per riflettere 
                cambiamenti nelle nostre pratiche o per altri motivi operativi, legali o normativi.
              </p>
            </div>

            <div className="cookie-section">
              <h2>8. Contatti</h2>
              <p>
                Per domande relative all'utilizzo dei cookie, contattare:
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

export default CookiePolicy;
