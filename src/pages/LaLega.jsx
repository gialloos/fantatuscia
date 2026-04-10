import React from 'react';
import './LaLega.css';

const LaLega = () => {
  return (
    <div className="la-lega">
      {/* Hero Section */}
      <section className="lega-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">La Lega</h1>
            <p className="hero-subtitle">
              La comunità del fantacalcio più grande e appassionata della Tuscia
            </p>
          </div>
        </div>
      </section>

      {/* Descrizione Lega */}
      <section className="lega-description">
        <div className="container">
          <div className="section-content">
            <h2 className="section-title">Chi Siamo</h2>
            <div className="description-grid">
              <div className="description-text">
                <p>
                  La Lega Fantatuscia è nata dalla passione per il calcio e dal desiderio di creare 
                  una comunità unita di appassionati del fantacalcio nella regione della Tuscia. 
                  Siamo una lega amatoriale che promuove lo sport, l'amicizia e la sana competizione.
                </p>
                <p>
                  Con oltre 500 iscritti attivi, organizziamo tornei, eventi e competizioni che 
                  coinvolgono giocatori di tutte le età, dai più giovani ai veterani del fantacalcio.
                </p>
              </div>
              <div className="description-stats">
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Giocatori Attivi</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">15</div>
                  <div className="stat-label">Anni di Storia</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Tornei Organizzati</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Storia della Lega */}
      <section className="lega-storia">
        <div className="container">
          <div className="section-content">
            <h2 className="section-title">La Nostra Storia</h2>
            <div className="storia-timeline">
              <div className="timeline-item">
                <div className="timeline-year">2009</div>
                <div className="timeline-content">
                  <h3>Nascita della Lega</h3>
                  <p>
                    Un gruppo di amici appassionati di calcio decide di creare la prima lega 
                    di fantacalcio della Tuscia, con solo 20 partecipanti.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2015</div>
                <div className="timeline-content">
                  <h3>Espansione</h3>
                  <p>
                    La lega cresce fino a 150 iscritti e organizza il primo torneo estivo 
                    con premi in denaro.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2020</div>
                <div className="timeline-content">
                  <h3>Digitalizzazione</h3>
                  <p>
                    Durante la pandemia, la lega si adatta al digitale, creando la prima 
                    piattaforma online per il fantacalcio.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h3>Oggi</h3>
                  <p>
                    Con oltre 500 iscritti, siamo la lega di fantacalcio più grande della 
                    Tuscia, con eventi mensili e una community attiva.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regolamento */}
      <section className="lega-regolamento">
        <div className="container">
          <div className="section-content">
            <h2 className="section-title">Regolamento</h2>
            <div className="regolamento-content">
              <div className="regolamento-text">
                <p>
                  Il nostro regolamento è stato sviluppato nel corso degli anni per garantire 
                  equità, trasparenza e divertimento per tutti i partecipanti.
                </p>
                <div className="regolamento-highlights">
                  <div className="highlight-item">
                    <div className="highlight-icon">⚽</div>
                    <div className="highlight-text">
                      <h4>Formazione Squadra</h4>
                      <p>Massimo 25 giocatori, budget limitato, formazione 4-3-3</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <div className="highlight-icon">🏆</div>
                    <div className="highlight-text">
                      <h4>Sistema Punti</h4>
                      <p>Punti per gol, assist, clean sheet e valutazioni</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <div className="highlight-icon">📅</div>
                    <div className="highlight-text">
                      <h4>Scadenze</h4>
                      <p>Formazioni da consegnare entro le 19:00 del sabato</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="regolamento-download">
                <div className="download-card">
                  <div className="download-icon">📄</div>
                  <h3>Regolamento Completo</h3>
                  <p>Scarica il regolamento completo in formato PDF</p>
                  <a href="/assets/regolamento.pdf" className="btn btn-primary" download>
                    Scarica il Regolamento
                    <img 
                      src="/assets/common/arrow.svg" 
                      alt="Arrow" 
                      className="btn-arrow"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premi */}
      <section className="lega-premi">
        <div className="container">
          <div className="section-content">
            <h2 className="section-title">I Nostri Premi</h2>
            <p className="section-description">
              Partecipa alle nostre competizioni e vinci fantastici premi
            </p>
            <div className="premi-grid">
              <div className="premio-card">
                <div className="premio-icon">🥇</div>
                <h3 className="premio-title">Primo Classificato</h3>
                <div className="premio-value">€ 500</div>
                <p className="premio-description">
                  Il campione della stagione riceve un premio in denaro
                </p>
              </div>
              <div className="premio-card">
                <div className="premio-icon">🥈</div>
                <h3 className="premio-title">Secondo Classificato</h3>
                <div className="premio-value">€ 300</div>
                <p className="premio-description">
                  Il secondo posto viene premiato con un riconoscimento economico
                </p>
              </div>
              <div className="premio-card">
                <div className="premio-icon">🥉</div>
                <h3 className="premio-title">Terzo Classificato</h3>
                <div className="premio-value">€ 200</div>
                <p className="premio-description">
                  Anche il terzo posto riceve un premio per il merito
                </p>
              </div>
              <div className="premio-card">
                <div className="premio-icon">🎯</div>
                <h3 className="premio-title">Miglior Attacco</h3>
                <div className="premio-value">€ 100</div>
                <p className="premio-description">
                  Premio per la squadra con più gol segnati
                </p>
              </div>
              <div className="premio-card">
                <div className="premio-icon">🛡️</div>
                <h3 className="premio-title">Miglior Difesa</h3>
                <div className="premio-value">€ 100</div>
                <p className="premio-description">
                  Premio per la squadra con meno gol subiti
                </p>
              </div>
              <div className="premio-card">
                <div className="premio-icon">⭐</div>
                <h3 className="premio-title">Miglior Giocatore</h3>
                <div className="premio-value">€ 50</div>
                <p className="premio-description">
                  Premio per il giocatore con più punti totali
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LaLega;
