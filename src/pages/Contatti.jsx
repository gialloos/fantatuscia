import React, { useState } from 'react';
import './Contatti.css';

const Contatti = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefono: '',
    messaggio: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulazione invio form (qui potresti integrare un servizio come EmailJS o un backend)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ nome: '', email: '', telefono: '', messaggio: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contatti">
      {/* Hero Section */}
      <section className="contatti-hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Contattaci</h1>
            <p className="hero-subtitle">
              Hai domande? Vuoi saperne di più sulla nostra lega? 
              Siamo qui per aiutarti!
            </p>
          </div>
        </div>
      </section>

      {/* Contatti Content */}
      <section className="contatti-content">
        <div className="container">
          <div className="contatti-grid">
            {/* Modulo di Contatto */}
            <div className="contact-form-section">
              <h2 className="section-title">Invia un Messaggio</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nome" className="form-label">Nome e Cognome *</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    className="form-input"
                    required
                    placeholder="Il tuo nome completo"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                    placeholder="la.tua.email@esempio.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefono" className="form-label">Telefono</label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+39 123 456 7890"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="messaggio" className="form-label">Messaggio *</label>
                  <textarea
                    id="messaggio"
                    name="messaggio"
                    value={formData.messaggio}
                    onChange={handleChange}
                    className="form-textarea"
                    required
                    rows="6"
                    placeholder="Scrivi qui il tuo messaggio..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-large ${isSubmitting ? 'btn-loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Invio in corso...' : 'Invia Messaggio'}
                  {!isSubmitting && (
                    <img 
                      src="/assets/common/arrow.svg" 
                      alt="Arrow" 
                      className="btn-arrow"
                    />
                  )}
                </button>

                {submitStatus === 'success' && (
                  <div className="form-success">
                    ✅ Messaggio inviato con successo! Ti risponderemo presto.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="form-error">
                    ❌ Errore nell'invio del messaggio. Riprova più tardi.
                  </div>
                )}
              </form>
            </div>

            {/* Informazioni di Contatto */}
            <div className="contact-info-section">
              <h2 className="section-title">Informazioni di Contatto</h2>
              
              <div className="contact-info-grid">
                <div className="contact-info-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-details">
                    <h3>Email</h3>
                    <p>info@fantatuscia.it</p>
                    <a href="mailto:info@fantatuscia.it" className="contact-link">
                      Invia una email
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">📱</div>
                  <div className="contact-details">
                    <h3>Telefono</h3>
                    <p>+39 123 456 7890</p>
                    <a href="tel:+391234567890" className="contact-link">
                      Chiamaci ora
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h3>Indirizzo</h3>
                    <p>Via della Tuscia, 123<br />01100 Viterbo (VT)</p>
                    <a 
                      href="https://maps.google.com/?q=Via+della+Tuscia+123+Viterbo" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      Visualizza su Maps
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">⏰</div>
                  <div className="contact-details">
                    <h3>Orari</h3>
                    <p>Lun - Ven: 9:00 - 18:00<br />Sab: 9:00 - 13:00</p>
                    <p className="contact-note">Domenica chiuso</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-section">
                <h3 className="social-title">Seguici sui Social</h3>
                <div className="social-links">
                  <a 
                    href="https://www.tiktok.com/@fantatuscia" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <div className="social-icon">🎵</div>
                    <span>TikTok</span>
                  </a>
                  <a 
                    href="https://www.instagram.com/fantatuscia" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <div className="social-icon">📷</div>
                    <span>Instagram</span>
                  </a>
                  <a 
                    href="https://www.facebook.com/fantatuscia" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <div className="social-icon">👥</div>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contatti;
