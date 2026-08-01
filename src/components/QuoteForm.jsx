import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { company, services } from '../data/company';
import { fadeInUp, revealOnce, staggerContainer } from './motion';

// TODO(client): create a free key at https://web3forms.com and put it in .env as
// VITE_WEB3FORMS_KEY. Without it the form shows a clear error instead of failing silently.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const inputClass =
  'w-full rounded-xl border border-line bg-bg px-4 py-3.5 text-fg placeholder-fg3 outline-none transition-colors focus:border-accent-500';

export default function QuoteForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (!ACCESS_KEY) {
      setStatus('error');
      setError(
        `This form isn't connected yet. Please call or text ${company.phone} and we'll answer fast.`
      );
      return;
    }

    setStatus('sending');
    setError('');

    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New quote request: ${data.service || 'General'}`,
          from_name: 'Sky Property Solutions Website',
          ...data,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || 'Submission failed');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(
        `Something went wrong sending your request. Please call or text ${company.phone}.`
      );
      console.error('[QuoteForm]', err);
    }
  };

  return (
    <section id="quote" className="relative overflow-hidden bg-bg py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...revealOnce} variants={staggerContainer}>
            <motion.p variants={fadeInUp} className="eyebrow text-accent-500">
              Free Quote
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="display-2 mt-4 font-display text-fg"
            >
              Ready to improve <span className="text-gradient">your property?</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="mt-5 text-lg text-fg2">
              Tell us about the project and we'll get back to you with a straightforward
              estimate. No pressure and no runaround.
            </motion.p>

            <motion.div variants={staggerContainer} className="mt-10 space-y-3">
              <motion.a
                variants={fadeInUp}
                href={company.phoneHref}
                className="surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-fg/[0.06]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 transition-colors group-hover:bg-accent-500">
                  <Phone size={19} className="text-accent-500 group-hover:text-white" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-fg3">
                    Call or text
                  </span>
                  <span className="text-lg font-bold text-fg">{company.phone}</span>
                </span>
              </motion.a>
              <motion.a
                variants={fadeInUp}
                href={`mailto:${company.email}`}
                className="surface group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-fg/[0.06]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 transition-colors group-hover:bg-accent-500">
                  <Mail size={19} className="text-accent-500 group-hover:text-white" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-widest text-fg3">
                    Email
                  </span>
                  <span className="break-all font-semibold text-fg">{company.email}</span>
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            {...revealOnce}
            variants={fadeInUp}
            className="surface rounded-3xl p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 size={56} className="text-emerald-500" />
                  <h3 className="mt-6 text-2xl font-bold text-fg">Request sent.</h3>
                  <p className="mt-3 max-w-sm text-fg2">
                    Thanks. We'll be in touch shortly. Need it sooner? Call or text{' '}
                    <a href={company.phoneHref} className="font-semibold text-accent-500">
                      {company.phone}
                    </a>
                    .
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  {/* Honeypot. Bots fill this in, humans never see it. */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg2">
                      Name
                    </label>
                    <input id="name" name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-fg2">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} placeholder="313-555-0100" />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg2">
                        Email <span className="text-fg3">(optional)</span>
                      </label>
                      <input id="email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@email.com" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-fg2">
                      What do you need?
                    </label>
                    <select id="service" name="service" required defaultValue="" className={`${inputClass} appearance-none`}>
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                      <option value="Something else">Something else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg2">
                      Project details
                    </label>
                    <textarea id="message" name="message" rows={4} required className={`${inputClass} resize-y`} placeholder="Tell us about the space, your timeline, and anything else we should know." />
                  </div>

                  {status === 'error' && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-500"
                    >
                      <AlertCircle size={17} className="mt-0.5 shrink-0" />
                      {error}
                    </motion.p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: status === 'sending' ? 1 : 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-accent-500 px-6 py-4 font-bold text-white transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={19} className="animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Get My Free Quote
                      </>
                    )}
                  </motion.button>

                  <p className="text-center text-xs text-fg3">
                    We only use your info to reply about your project.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
