import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Code2, Mail, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Field, inputClass, textareaClass } from '../components/FormFields';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  topic: 'Tool Suggestion',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmittedData({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="Contact Us – RajHRBox Support & Tool Requests"
        description="Get in touch with RajHRBox and Founder Raj Singh Sengar for HR tool suggestions, bug reports, or partnership inquiries."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-medium text-[#172033] dark:text-slate-100" aria-current="page">
            Contact Us
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101B3D] dark:text-white tracking-tight">
          Contact RajHRBox
        </h1>
        <p className="mt-2.5 text-base text-[#68738A] dark:text-slate-300 max-w-2xl leading-relaxed">
          Have a suggestion for a new HR tool, spotted a calculation edge case, or want to connect
          with the RajToolBox Network? Send a message below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Frontend Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
          {submittedData ? (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 text-[#0E9F8E] dark:text-[#2DD4BF]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
                  Message Validated &amp; Ready
                </h2>
              </div>
              <p className="text-sm text-[#68738A] dark:text-slate-300 leading-relaxed">
                Thank you, <strong className="text-[#101B3D] dark:text-white">{submittedData.name}</strong>.
                Because RajHRBox currently runs as a pure static frontend on Vercel with no external
                backend server attached, this form demonstrates client-side validation without
                transmitting data externally. See the email integration guide on the right to connect
                Formspree, Web3Forms, or Resend in under 2 minutes.
              </p>
              <div className="p-4 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800 text-xs space-y-1.5 text-[#68738A] dark:text-slate-300">
                <p>
                  <strong className="text-[#172033] dark:text-white">Topic:</strong> {submittedData.topic}
                </p>
                <p>
                  <strong className="text-[#172033] dark:text-white">From:</strong> {submittedData.email}
                </p>
                <p>
                  <strong className="text-[#172033] dark:text-white">Message:</strong> {submittedData.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="h-10 px-5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="text-lg font-bold text-[#101B3D] dark:text-white pb-2 border-b border-slate-200/80 dark:border-slate-800">
                Send a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Your Name" htmlFor="ct-name" required>
                  <input
                    id="ct-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className={inputClass}
                    required
                  />
                </Field>
                <Field label="Email Address" htmlFor="ct-email" required>
                  <input
                    id="ct-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className={inputClass}
                    required
                  />
                </Field>
              </div>

              <Field label="Topic" htmlFor="ct-topic">
                <select
                  id="ct-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className={inputClass}
                >
                  <option value="Tool Suggestion">Suggest a New HR Tool</option>
                  <option value="Bug Report">Report an Issue / Bug</option>
                  <option value="Feedback">General Feedback</option>
                  <option value="Partnership">Partnership / Network Inquiry</option>
                </select>
              </Field>

              <Field label="Message" htmlFor="ct-msg" required>
                <textarea
                  id="ct-msg"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help or what HR workflow you would like to see added..."
                  className={textareaClass}
                  required
                />
              </Field>

              {error && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors"
              >
                <Send className="w-4 h-4" />
                Submit Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Details & Email Service Setup Instructions */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#3157D5] dark:text-[#7C9BFF]">
              <Mail className="w-5 h-5" />
              <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Direct Information</h2>
            </div>
            <div className="space-y-2 text-sm text-[#68738A] dark:text-slate-300">
              <p>
                <strong className="text-[#172033] dark:text-white">Website:</strong> rajhrbox.online
              </p>
              <p>
                <strong className="text-[#172033] dark:text-white">Founder:</strong> Raj Singh Sengar
              </p>
              <p>
                <strong className="text-[#172033] dark:text-white">Parent Network:</strong> RajToolBox Network
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#7655D9] dark:text-[#A892F8]">
              <Code2 className="w-5 h-5" />
              <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
                Connecting a Real Email Service
              </h2>
            </div>
            <p className="text-xs text-[#68738A] dark:text-slate-300 leading-relaxed">
              When deploying on Vercel, you can connect this contact form to deliver real emails
              using any of these zero-server or serverless options:
            </p>
            <ol className="space-y-2 text-xs text-[#68738A] dark:text-slate-300 list-decimal pl-4 leading-relaxed">
              <li>
                <strong className="text-[#172033] dark:text-white">Formspree or Web3Forms:</strong>{' '}
                Create a free form endpoint and POST the form JSON from{' '}
                <code className="font-mono text-[#3157D5] dark:text-[#7C9BFF]">handleSubmit</code>{' '}
                in <code className="font-mono">src/pages/ContactPage.tsx</code>.
              </li>
              <li>
                <strong className="text-[#172033] dark:text-white">EmailJS:</strong> Add your public
                service and template IDs as <code className="font-mono">VITE_EMAILJS_*</code>{' '}
                environment variables in Vercel Project Settings.
              </li>
              <li>
                <strong className="text-[#172033] dark:text-white">Vercel API + Resend:</strong> Add
                an <code className="font-mono">/api/contact.ts</code> serverless route using your
                server-side <code className="font-mono">RESEND_API_KEY</code> environment variable.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
