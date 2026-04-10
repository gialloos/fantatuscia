import React from 'react';
import { Link } from 'react-router-dom';
import './Iscrizioni.css';

const Iscrizioni = () => {
  return (
    <div className="iscrizioni">
      {/* Hero Section */}
      <section className="iscrizioni-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Iscrizioni</h1>
            <p className="hero-subtitle">
              Unisciti alla comunità più grande del fantacalcio della Tuscia
            </p>
          </div>
        </div>
      </section>

      {/* Iscrizioni Content */}
      <section className="iscrizioni-content">
        <div className="container">
          <div className="iscrizioni-grid">
            {/* Informazioni Iscrizione */}
            <div className="iscrizioni-info">
              <h2 className="section-title">Come Iscriversi</h2>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">📝</div>
                  <h3>Compila il Form</h3>
                  <p>
                    Clicca sul pulsante qui sotto per accedere al modulo di iscrizione online. 
                    Il processo è semplice e veloce.
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-icon">✅</div>
                  <h3>Verifica Dati</h3>
                  <p>
                    Controlla attentamente tutti i dati inseriti. Riceverai una email di 
                    conferma con i dettagli della tua iscrizione.
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-icon">🎯</div>
                  <h3>Inizia a Giocare</h3>
                  <p>
                    Una volta completata l'iscrizione, potrai accedere alla piattaforma 
                    e iniziare a gestire la tua squadra.
                  </p>
                </div>
              </div>

              {/* Requisiti */}
              <div className="requisiti-section">
                <h3 className="requisiti-title">Requisiti per l'Iscrizione</h3>
                <ul className="requisiti-list">
                  <li>Essere maggiorenne (18+ anni)</li>
                  <li>Avere un indirizzo email valido</li>
                  <li>Essere residente in Italia</li>
                  <li>Accettare il regolamento della lega</li>
                  <li>Versare la quota di iscrizione annuale</li>
                </ul>
              </div>

              {/* Quote */}
              <div className="quote-section">
                <h3 className="quote-title">Quote di Iscrizione</h3>
                <div className="quote-card">
                  <div className="quote-amount">€ 25</div>
                  <div className="quote-period">all'anno</div>
                  <div className="quote-description">
                    Include accesso completo alla piattaforma, partecipazione a tutti i tornei 
                    e possibilità di vincere i premi in palio.
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="form-section">
              <div className="form-container">
                <h2 className="form-title">Iscriviti Ora</h2>
                <p className="form-description">
                  Clicca sul pulsante qui sotto per accedere al modulo di iscrizione. 
                  Ti porterà su Google Forms dove potrai completare la registrazione.
                </p>

                <div className="form-cta">
                  <a 
                    href="https://forms.google.com/your-form-link" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-large btn-google-form"
                  >
                    <div className="btn-icon">📋</div>
                    Compila il Modulo di Iscrizione
                    <img 
                      src="/assets/common/arrow.svg" 
                      alt="Arrow" 
                      className="btn-arrow"
                    />
                  </a>
                </div>

                <div className="form-note">
                  <p>
                    <strong>Nota:</strong> Il modulo si aprirà in una nuova finestra. 
                    Assicurati di completare tutti i campi richiesti.
                  </p>
                </div>

                {/* Iscrizioni Minori */}
                <div className="minori-section">
                  <h3 className="minori-title">Iscrizioni per Minori</h3>
                  <p className="minori-description">
                    Se hai meno di 18 anni, è necessaria l'autorizzazione di un genitore o tutore. 
                    Clicca qui per le istruzioni specifiche.
                  </p>
                  <Link to="/iscrizioni-minori" className="btn btn-outline">
                    Iscrizioni Minori
                    <img 
                      src="/assets/common/arrow.svg" 
                      alt="Arrow" 
                      className="btn-arrow"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2 className="faq-title">Domande Frequenti</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3 className="faq-question">Quando posso iscrivermi?</h3>
              <p className="faq-answer">
                Le iscrizioni sono aperte tutto l'anno. Puoi iscriverti in qualsiasi momento 
                e iniziare a giocare immediatamente.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">Come funziona il pagamento?</h3>
              <p className="faq-answer">
                Il pagamento della quota annuale può essere effettuato tramite bonifico bancario 
                o PayPal. Riceverai le istruzioni via email dopo l'iscrizione.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">Posso cambiare squadra durante l'anno?</h3>
              <p className="faq-answer">
                Sì, puoi effettuare modifiche alla tua squadra durante i periodi di mercato 
                stabiliti dal regolamento.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">Cosa succede se non gioco per un periodo?</h3>
              <p className="faq-answer">
                La tua squadra continuerà a partecipare automaticamente alle competizioni. 
                Puoi riprendere a giocare quando vuoi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Iscrizioni;
