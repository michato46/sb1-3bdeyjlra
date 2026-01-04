import { Phone, Mail, Facebook, Instagram, MapPin } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message
          }
        ]);

      if (error) {
        throw error;
      }

      setSubmitMessage({ type: 'success', text: 'Zpráva byla úspěšně odeslána!' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage({ type: 'error', text: 'Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="kontakt" className="section section-light">
      <div className="container">
        <h2 className="section-title reveal-up">Neváhejte nás kontaktovat</h2>
        <div className="contact-wrapper">
          <div className="contact-info reveal-left">
            <div className="contact-item">
              <Phone className="contact-icon" />
              <div>
                <h3>Telefon</h3>
                <a href="tel:+420721610363">+420 721 610 363</a>
              </div>
            </div>
            <div className="contact-item">
              <Mail className="contact-icon" />
              <div>
                <h3>Email</h3>
                <a href="mailto:jatkatresov@seznam.cz">jatkatresov@seznam.cz</a>
              </div>
            </div>
            <div className="contact-item">
              <MapPin className="contact-icon" />
              <div>
                <h3>Adresa</h3>
                <p>Třesov, nad obcí na silnici z Náměště nad Oslavou</p>
              </div>
            </div>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Facebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Instagram />
              </a>
            </div>
          </div>

          <form className="contact-form reveal-right" onSubmit={handleSubmit}>
            {submitMessage && (
              <div className={`submit-message ${submitMessage.type}`}>
                {submitMessage.text}
              </div>
            )}
            <div className="form-group">
              <label htmlFor="name">Jméno</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Zpráva</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Odesílání...' : 'Odeslat zprávu'}
            </button>
          </form>
        </div>

        <div className="contact-map reveal-up">
          <h3>Jak nás najdete</h3>
          <div className="map-link-container">
            <p className="map-description">
              Naše prodejna se nachází v Třesově, nad obcí na silnici z Náměště nad Oslavou.
            </p>
            <a
              href="https://maps.app.goo.gl/sNEb8uks6JkCthiD8"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary map-link-button"
            >
              <MapPin style={{ width: '20px', height: '20px', marginRight: '8px' }} />
              Zobrazit na Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
