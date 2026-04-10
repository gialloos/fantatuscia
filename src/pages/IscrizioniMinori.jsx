import React from 'react';
import { Link } from 'react-router-dom';
import './IscrizioniMinori.css';

const IscrizioniMinori = () => {
  return (
    <div className="iscrizioni-minori">
      {/* Hero Section */}
      <section className="minori-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Iscrizioni Minori</h1>
            <p className="hero-subtitle">
              Istruzioni per l'iscrizione di giocatori sotto i 18 anni
            </p>
          </div>
        </div>
      </section>

      {/* Istruzioni Content */}
      <section className="istruzioni-content">
        <div className="container">
          <div className="istruzioni-grid">
            {/* Requisiti */}
            <div className="requisiti-section">
              <h2 className="section-title">Requisiti per Minori</h2>
              
              <div className="requisiti-cards">
                <div className="requisito-card">
                  <div className="requisito-icon">👨‍👩‍👧‍👦</div>
                  <h3>Autorizzazione Genitoriale</h3>
                  <p>
                    È necessaria l'autorizzazione scritta di entrambi i genitori o del tutore legale. 
                    Il modulo deve essere compilato e firmato.
                  </p>
                </div>

                <div className="requisito-card">
                  <div className="requisito-icon">📧</div>
                  <h3>Email Genitore</h3>
                  <p>
                    L'email di contatto deve essere quella di un genitore o tutore. 
                    Tutte le comunicazioni verranno inviate a questo indirizzo.
                  </p>
                </div>

                <div className="requisito-card">
                  <div className="requisito-icon">📄</div>
                  <h3>Documenti Richiesti</h3>
                  <p>
                    Carta d'identità del minore e documento d'identità del genitore/tutore 
                    che firma l'autorizzazione.
                  </p>
                </div>
              </div>
            </div>

            {/* Processo Iscrizione */}
            <div className="processo-section">
              <h2 className="section-title">Processo di Iscrizione</h2>
              
              <div className="processo-steps">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Scarica il Modulo</h3>
                    <p>
                      Scarica il modulo di autorizzazione per minori dal link qui sotto. 
                      Stampa il documento e compilalo con tutti i dati richiesti.
                    </p>
                    <a href="/assets/modulo-minori.pdf" className="btn btn-outline" download>
                      📄 Scarica Modulo Autorizzazione
                    </a>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Compila e Firma</h3>
                    <p>
                      Compila tutti i campi del modulo con i dati del minore e del genitore/tutore. 
                      Assicurati che la firma sia leggibile e completa.
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Invia i Documenti</h3>
                    <p>
                      Scansiona o fotografa il modulo compilato e firmato insieme ai documenti 
                      d'identità e invia tutto via email a minori@fantatuscia.it
                    </p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Completa l'Iscrizione</h3>
                    <p>
                      Una volta verificati i documenti, riceverai le istruzioni per completare 
                      l'iscrizione online e versare la quota.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Informazioni Importanti */}
      <section className="info-importanti">
        <div className="container">
          <h2 className="info-title">Informazioni Importanti</h2>
          
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">⚠️</div>
              <h3>Età Minima</h3>
              <p>
                L'età minima per partecipare è di 14 anni. I minori di 14 anni non possono 
                iscriversi alla lega.
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">💰</div>
              <h3>Quota Ridotta</h3>
              <p>
                I minori pagano una quota ridotta di € 15 all'anno invece di € 25. 
                Il pagamento deve essere effettuato dal genitore/tutore.
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">👨‍💼</div>
              <h3>Supervisione</h3>
              <p>
                Tutte le attività dei minori sono supervisionate. I genitori ricevono 
                report periodici sull'attività del figlio.
              </p>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Contatto Genitori</h3>
              <p>
                In caso di problemi o questioni, contatteremo sempre il genitore/tutore 
                prima di prendere qualsiasi decisione.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contatti Minori */}
      <section className="contatti-minori">
        <div className="container">
          <div className="contatti-content">
            <h2 className="contatti-title">Contatti per Iscrizioni Minori</h2>
            <p className="contatti-description">
              Per qualsiasi domanda relativa alle iscrizioni dei minori, contattaci:
            </p>
            
            <div className="contatti-info">
              <div className="contatto-item">
                <div className="contatto-icon">📧</div>
                <div className="contatto-details">
                  <h3>Email Dedicata</h3>
                  <p>minori@fantatuscia.it</p>
                  <a href="mailto:minori@fantatuscia.it" className="contatto-link">
                    Invia una email
                  </a>
                </div>
              </div>

              <div className="contatto-item">
                <div className="contatto-icon">📱</div>
                <div className="contatto-details">
                  <h3>Telefono</h3>
                  <p>+39 123 456 7890</p>
                  <a href="tel:+391234567890" className="contatto-link">
                    Chiamaci
                  </a>
                </div>
              </div>

              <div className="contatto-item">
                <div className="contatto-icon">⏰</div>
                <div className="contatto-details">
                  <h3>Orari</h3>
                  <p>Lun - Ven: 9:00 - 17:00</p>
                  <p className="contatto-note">Risposta garantita entro 24h</p>
                </div>
              </div>
            </div>

            <div className="torna-iscrizioni">
              <Link to="/iscrizioni" className="btn btn-primary">
                ← Torna alle Iscrizioni
                <img 
                  src="/assets/common/arrow.svg" 
                  alt="Arrow" 
                  className="btn-arrow"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IscrizioniMinori;
