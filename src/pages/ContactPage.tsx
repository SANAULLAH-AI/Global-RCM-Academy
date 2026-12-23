import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { ErrorNotice } from '../components/ui/States';
import { ROUTES } from '../routes/routes';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Curriculum Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="narrow">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'Contact' }]} />

        <p className="text-xs font-semibold text-[#0F766E]">Get in Touch</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
          Contact Global RCM Academy
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
          Reach out with curriculum suggestions, citation corrections, or partnership inquiries. Do
          not send real patient records or Protected Health Information through this form.
        </p>

        <Card padding="lg" className="mt-8">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#0F766E]" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-semibold text-[#0B1F3A]">
                Inquiry recorded (UI prototype)
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#475569] leading-relaxed">
                Thank you, {name}. Form submission is simulated locally in this foundation milestone;
                email delivery will be connected once the backend API is added.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && <ErrorNotice title="Please review your entry" message={error} />}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-10 w-full rounded-md border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                >
                  <option>Curriculum Feedback</option>
                  <option>Citation / Source Update</option>
                  <option>International Partnership</option>
                  <option>Technical Issue</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-[#64748B]">
                  No PHI or confidential billing records should be submitted here.
                </p>
                <Button type="submit" variant="primary" size="md">
                  Submit Inquiry
                </Button>
              </div>
            </form>
          )}
        </Card>
      </PageContainer>
    </div>
  );
}
