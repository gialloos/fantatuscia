import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                <span className="title-highlight">Fanta Tuscia</span>
                <br />
                Il fantacalcio più grande della Tuscia
              </h1>
              <p className="hero-description">
                Unisciti alla comunità più appassionata del fantacalcio in Tuscia. 
                Gestisci la tua squadra, competi con altri giocatori e vivi l'emozione 
                del calcio come mai prima d'ora.
              </p>
              <div className="hero-buttons">
                <Link to="/iscrizioni" className="btn btn-primary btn-large">
                  Registrati Ora
                  <img 
                    src="/assets/common/arrow.svg" 
                    alt="Arrow" 
                    className="btn-arrow"
                  />
                </Link>
                <Link to="/la-lega" className="btn btn-outline btn-large">
                  Scopri di Più
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-placeholder">
                <div className="placeholder-content">
                  <div className="placeholder-icon">⚽</div>
                  <p>Immagine Hero</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Perché scegliere Fanta Tuscia?</h2>
            <p className="section-description">
              Scopri tutte le caratteristiche che rendono la nostra piattaforma unica
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Competizioni</h3>
              <p className="feature-description">
                Partecipa a tornei e competizioni con premi reali
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3 className="feature-title">Community</h3>
              <p className="feature-description">
                Unisciti a migliaia di appassionati della Tuscia
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Statistiche</h3>
              <p className="feature-description">
                Analisi dettagliate e statistiche in tempo reale
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Mobile First</h3>
              <p className="feature-description">
                Gioca ovunque tu sia con la nostra app mobile
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Pronto a iniziare?</h2>
            <p className="cta-description">
              Registrati gratuitamente e inizia subito a giocare
            </p>
            <Link to="/iscrizioni" className="btn btn-primary btn-large">
              Inizia Ora
              <img 
                src="/assets/common/arrow.svg" 
                alt="Arrow" 
                className="btn-arrow"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
