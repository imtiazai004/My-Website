import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { submitTestimonial } from '../services/dataService';
import { usePageSeo } from '../lib/seo';
import PageHero from './site/PageHero';

export default function SubmitTestimonial() {
  usePageSeo({ title: 'Leave a review | AI Soft Tech Solution', noindex: true });
  const [form, setForm] = useState({ name: '', role: '', company: '', content: '' });
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Bots fill hidden fields; silently pretend success
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!form.name.trim() || !form.role.trim() || !form.content.trim()) {
      setError('Name, role and feedback are required.');
      return;
    }
    if (form.name.trim().length < 2 || form.role.trim().length < 2) {
      setError('Please enter your full name and role.');
      return;
    }
    if (form.content.trim().length < 10) {
      setError('Feedback must be at least 10 characters.');
      return;
    }

    setLoading(true);
    try {
      await submitTestimonial({
        name: form.name.trim(),
        role: form.role.trim(),
        company: form.company.trim(),
        content: form.content.trim(),
      });
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main id="main" className="hp">
        <PageHero title="Thank you" lead="Your review will be on the website within a few minutes.">
          <div className="row"><Link className="btn" to="/#testimonials">See it on the website</Link></div>
        </PageHero>
      </main>
    );
  }

  const field = (name: keyof typeof form) => ({
    id: `review-${name}`,
    value: form[name],
    onChange: (e: { target: { value: string } }) => setForm((p) => ({ ...p, [name]: e.target.value })),
  });

  return (
    <main id="main" className="hp">
      <PageHero title="Tell others how it went" lead="A few honest lines about the project help the next person decide." />
      <div className="band lite">
        <form className="box in" style={{ maxWidth: 640 }} onSubmit={handleSubmit}>
          <div className="trap" aria-hidden="true">
            <label>Website<input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
          </div>
          <label htmlFor="review-name">Your name</label>
          <input {...field('name')} type="text" autoComplete="name" maxLength={100} required />
          <label htmlFor="review-role">Your role</label>
          <input {...field('role')} type="text" autoComplete="organization-title" maxLength={100} required placeholder="Owner, manager" />
          <label htmlFor="review-company">Company (optional)</label>
          <input {...field('company')} type="text" autoComplete="organization" maxLength={100} />
          <label htmlFor="review-content">Your review</label>
          <textarea {...field('content')} rows={5} maxLength={1000} required placeholder="What we built, and what changed for you." />
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="btn" disabled={loading}>{loading ? 'Sending' : 'Send review'}</button>
        </form>
      </div>
    </main>
  );
}
