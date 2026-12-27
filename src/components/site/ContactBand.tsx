import { useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS } from '../../config/business';
import { whatsappHref } from '../../lib/whatsapp';
import Words from './Words';

/** Contact section shown at the end of every public page (id="contact"). */
export default function ContactBand() {
  const { pathname } = useLocation();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // Spam guard: a hidden field bots fill in, and a minimum time on the page before sending.
  const [website, setWebsite] = useState('');
  const mountedAt = useRef(Date.now());

  const wa = whatsappHref('uk', pathname, message);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    if (website || Date.now() - mountedAt.current < 3000) {
      setStatus('sent'); // quietly drop bot submissions
      return;
    }
    setStatus('sending');
    try {
      const { sendContactMessage, trackActivity } = await import('../../services/dataService');
      await sendContactMessage(email, message);
      trackActivity('CONTACT_FORM_SUBMIT', { email });
      setStatus('sent');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="hp">
      <section className="cta band" id="contact" aria-labelledby="contact-h">
        <div className="in g">
          <div>
            <h2 id="contact-h"><Words>Tell us what slows you down</Words></h2>
            <p>We reply within 24 hours with the demo that fits, or a plan and a fixed price.</p>
            <ul>
              <li>Email: <a className="lnk" href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a></li>
              <li>WhatsApp: <a className="lnk" href={whatsappHref('uk', pathname)} target="_blank" rel="noopener noreferrer">{BUSINESS.whatsapp.uk.display}</a></li>
              <li>WhatsApp: <a className="lnk" href={whatsappHref('pk', pathname)} target="_blank" rel="noopener noreferrer">{BUSINESS.whatsapp.pk.display}</a></li>
            </ul>
          </div>
          {status === 'sent' ? (
            <div className="box" role="status">
              <h3>Message received</h3>
              <p>We will reply to your email within 24 hours.</p>
            </div>
          ) : (
            <form className="box" onSubmit={submit}>
              <label htmlFor="contact-email">Your email</label>
              <input id="contact-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@business.com" />
              <label htmlFor="contact-message">Your business and the problem</label>
              <textarea id="contact-message" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="I run an HVAC company and we lose jobs when nobody picks up the phone." />
              <div className="trap" aria-hidden="true">
                <label>Website<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              </div>
              <div className="row">
                <button type="submit" className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
                <a className="btn alt" href={wa} target="_blank" rel="noopener noreferrer">Use WhatsApp</a>
              </div>
              {status === 'error' && <p role="alert">Could not send. Please press Use WhatsApp: your message is already filled in.</p>}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
