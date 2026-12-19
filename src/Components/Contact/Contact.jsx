import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Contact.css';

const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'a0c74195-e35c-43c1-8015-46e2cc15ad36';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  });
  const [invalidFields, setInvalidFields] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  const [sectionRef, isVisible] = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (invalidFields[name]) {
      setInvalidFields((prev) => ({ ...prev, [name]: false }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formState.botcheck) {
      return;
    }

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    const errors = {};
    if (!trimmedName) errors.name = true;
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) errors.email = true;
    if (!trimmedMessage) errors.message = true;

    if (Object.keys(errors).length > 0) {
      setInvalidFields(errors);
      setStatus({
        type: 'error',
        message: errors.email && trimmedEmail
          ? 'Please enter a valid email address.'
          : 'Please fill in your name, email, and message.',
      });
      return;
    }

    setInvalidFields({});
    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck: '',
          subject: `Portfolio Inquiry from ${trimmedName}`,
          from_name: 'Pradeep Portfolio Website',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: 'success',
          message: 'Thank you for reaching out. Your message has been sent successfully.',
        });
        setFormState({ name: '', email: '', message: '', botcheck: '' });
      } else {
        setStatus({
          type: 'error',
          message:
            data.message || 'Could not send your message right now. Please email me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please email me directly.',
      });
    }
  };

  const isSubmitting = status.type === 'submitting';

  return (
    <section id="contact" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-desc">
            Open to backend engineering discussions, collaboration, and technical opportunities.
            Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-detail-card is-email-card">
              <a href={`mailto:${PROFILE.email}`} className="contact-detail-main">
                <div className="contact-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{PROFILE.email}</span>
                </div>
              </a>
              <button
                type="button"
                className={`copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a href={PROFILE.phoneHref} className="contact-detail-card">
              <div className="contact-icon" aria-hidden="true">
                <Phone size={18} />
              </div>
              <div>
                <span className="contact-label">Phone</span>
                <span className="contact-value">{PROFILE.phone}</span>
              </div>
            </a>

            <div className="contact-detail-card">
              <div className="contact-icon" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div>
                <span className="contact-label">Location</span>
                <span className="contact-value">{PROFILE.location}</span>
              </div>
            </div>

            <div className="contact-profiles">
              <span className="contact-profiles-label">Profiles</span>
              <div className="contact-profiles-row">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <Code2 size={16} aria-hidden="true" />
                  LeetCode
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            <input
              type="text"
              name="botcheck"
              value={formState.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="honeypot-field"
              aria-hidden="true"
            />

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                className={`form-input ${invalidFields.name ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(invalidFields.name)}
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@company.com"
                className={`form-input ${invalidFields.email ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(invalidFields.email)}
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Share details about your role, project, or question..."
                className={`form-textarea ${invalidFields.message ? 'is-invalid' : ''}`}
                aria-invalid={Boolean(invalidFields.message)}
                value={formState.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.type === 'success' && (
              <div className="form-alert is-success" role="status" aria-live="polite">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === 'error' && (
              <div className="form-alert is-error" role="alert" aria-live="assertive">
                <AlertCircle size={18} aria-hidden="true" />
                <span>{status.message}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary contact-submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 size={16} className="spin-icon" aria-hidden="true" />
              ) : (
                <Send size={16} aria-hidden="true" />
              )}
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
