
import { useState } from 'react';
import { site, socials } from '../../data/site';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import './Contact.css';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });

  // Handle input changes
  const update = (key) => (e) => {
    setForm((f) => ({
      ...f,
      [key]: e.target.value,
    }));
  };

  // Submit contact form directly to Web3Forms from the browser
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === 'sending') return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        throw new Error(
          'Web3Forms access key is missing. Add VITE_WEB3FORMS_ACCESS_KEY to .env.local and restart Vite.'
        );
      }

      const payload = new FormData();
      payload.append('access_key', accessKey);
      payload.append('name', form.name);
      payload.append('email', form.email);
      payload.append('subject', form.subject);
      payload.append('message', form.message);

      if (form.botcheck) {
        payload.append('botcheck', form.botcheck);
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        throw new Error('Web3Forms returned an invalid response. Please try again.');
      }

      if (!response.ok || !result?.success) {
        const detail = result?.message || 'Message could not be sent.';
        throw new Error(detail);
      }

      setSent(true);
      setStatus('success');
    } catch (error) {
      console.error('Contact form error:', error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
      setStatus('error');
    }
  };

  // Reset form for another message
  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      botcheck: '',
    });

    setSent(false);
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">

        <div className="contact__lead">
          <span className="eyebrow">{site.status}</span>

          <Reveal as="h2" className="contact__title display">
            Let&apos;s connect
            <span className="text-accent">.</span>
          </Reveal>

          <p className="contact__sub text-dim">
            Reach out for front-end roles, freelance website work, or collaboration.
          </p>

          <div className="contact__direct">
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="contact__phone mono"
            >
              {site.phone}
            </a>
          </div>

          <ul className="contact__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="mono">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="contact__form-wrap">

          {sent ? (
            <div className="contact__success">

              <span className="contact__success-mark" aria-hidden="true">
                ✓
              </span>

              <h3 className="display">
                Message received.
              </h3>

              <p className="text-dim">
                Thanks, {form.name || 'there'}. I&apos;ll be in touch at{' '}
                {form.email || 'your inbox'} shortly.
              </p>

              <Button variant="line" onClick={resetForm}>
                Send another
              </Button>

            </div>
          ) : (

            <form className="contact__form" onSubmit={handleSubmit}>

              <div className="field">
                <label htmlFor="name" className="mono">
                  01 / Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your name"
                />
              </div>

              <div className="field">
                <label htmlFor="email" className="mono">
                  02 / Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@company.com"
                />
              </div>

              <div className="field">
                <label htmlFor="subject" className="mono">
                  03 / Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="What is this about?"
                />
              </div>

              <div className="field">
                <label htmlFor="message" className="mono">
                  04 / Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  maxLength={5000}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="How can I help?"
                />
              </div>

              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="botcheck"
                value={form.botcheck}
                onChange={update('botcheck')}
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <Button
                type="submit"
                size="lg"
                arrow
                className="contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? 'Sending...'
                  : 'Send message'}
              </Button>

              {status === 'error' && (
                <p className="text-dim" role="alert">
                  {errorMessage || 'Something went wrong. Please try again.'}
                </p>
              )}

            </form>

          )}

        </Reveal>
      </div>
    </section>
  );
}
