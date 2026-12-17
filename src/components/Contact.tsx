import React, { useState } from 'react';
import { MdEmail } from 'react-icons/md';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FaXTwitter, FaInstagram } from 'react-icons/fa6';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';

const Contact: React.FC = () => {
  const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { type: 'success' | 'error'; msg: string }>(null);
  const [copied, setCopied] = useState(false);

  // Toggle to enable/disable contact form submission
  const FORM_DISABLED = true;
  const CONTACT_EMAIL = 'adarshb1999.tech@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const validate = () => {
    if (!name.trim()) return 'Please enter your name.';
    if (!/.+@.+\..+/.test(email)) return 'Please enter a valid email address.';
    if (message.trim().length < 10) return 'Please enter a message (at least 10 characters).';
    return null;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (FORM_DISABLED) {
      setStatus({ type: 'error', msg: 'The contact form is currently disabled.' });
      return;
    }
    setStatus(null);
    const err = validate();
    if (err) {
      setStatus({ type: 'error', msg: err });
      return;
    }
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes('your_form_id')) {
      setStatus({ type: 'error', msg: 'Form is not configured yet. Please provide a valid Formspree endpoint.' });
      return;
    }
    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('message', message);
      formData.append('_subject', `Portfolio Contact from ${name}`);

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (res.ok) {
        setStatus({ type: 'success', msg: 'Thanks! Your message has been sent.' });
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const data = await res.json().catch(() => null);
        const apiMsg = data?.errors?.[0]?.message || data?.message;
        setStatus({ type: 'error', msg: apiMsg || 'Sending failed. Please try again later.' });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="bento-card contact-bento reveal">
          <div className="contact-copy">
            <span className="section-kicker">Get in Touch</span>
            <h2>Let&apos;s build something impactful together.</h2>
            <p>
              Whether you&apos;re hiring for a Full Stack Developer role, looking to collaborate on a web platform,
              or want to discuss Horizon Portal, feel free to reach out directly.
            </p>

            <div className="contact-quick-actions">
              <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>
                <MdEmail aria-hidden="true" />
                <span>Email Me</span>
              </a>
              <button type="button" className="btn contact-email-btn" onClick={copyEmail}>
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span className="contact-email-text">{copied ? 'Email Copied' : CONTACT_EMAIL}</span>
              </button>
              <a
                className="btn"
                href="/Adarsh_Resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                download
              >
                <FiDownload aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

            {!FORM_DISABLED && (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <fieldset disabled={submitting} style={{ border: 0, padding: 0, margin: 0 }}>
                  <div className="form-row">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>
                  {status && (
                    <div className={`pill ${status.type === 'success' ? 'pill--emerald' : 'pill--amber'}`}>
                      {status.msg}
                    </div>
                  )}
                  <div style={{ marginTop: 10 }}>
                    <button className="btn btn--primary" type="submit" disabled={submitting} aria-busy={submitting}>
                      {submitting ? 'Sending…' : 'Send Message'}
                    </button>
                  </div>
                </fieldset>
              </form>
            )}
          </div>

          <div className="social-bento-grid">
            <a
              className="social-tile"
              href="https://github.com/Adarshxox"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaGithub aria-hidden="true" />
              <div>
                <span className="social-tile-name">GitHub</span>
                <span className="social-tile-handle">@Adarshxox</span>
              </div>
            </a>

            <a
              className="social-tile"
              href="https://www.linkedin.com/in/adarshbalan/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaLinkedin aria-hidden="true" />
              <div>
                <span className="social-tile-name">LinkedIn</span>
                <span className="social-tile-handle">in/adarshbalan</span>
              </div>
            </a>

            <a className="social-tile" href={`mailto:${CONTACT_EMAIL}`}>
              <MdEmail aria-hidden="true" />
              <div>
                <span className="social-tile-name">Email</span>
                <span className="social-tile-handle">Direct Mail</span>
              </div>
            </a>

            <a
              className="social-tile"
              href="https://x.com/SpeedyRogue86"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaXTwitter aria-hidden="true" />
              <div>
                <span className="social-tile-name">X / Twitter</span>
                <span className="social-tile-handle">@SpeedyRogue86</span>
              </div>
            </a>

            <a
              className="social-tile"
              href="https://www.instagram.com/aadarshbalan/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaInstagram aria-hidden="true" />
              <div>
                <span className="social-tile-name">Instagram</span>
                <span className="social-tile-handle">@aadarshbalan</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
