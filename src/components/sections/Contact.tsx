import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Send, Mail, Phone, MapPin, CheckCircle, AlertCircle, Linkedin, Github, Instagram, Facebook } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useProfile } from '../../hooks/usePortfolioData';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_DESTINATION_EMAIL, isEmailJsConfigured } from '../../lib/emailjs';
import SectionHeading from '../SectionHeading';
import FiverrIcon from '../FiverrIcon';
import { FIVERR_URL } from '../../lib/links';

function Contact() {
  const { profile } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        subject: formData.subject || null,
        message: formData.message,
      });

      if (error) throw error;

      // Send an email notification via EmailJS in addition to storing the
      // message in Supabase. This won't block or fail the form submission
      // if EmailJS isn't configured yet (see src/lib/emailjs.ts).
      if (isEmailJsConfigured()) {
        try {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            {
              from_name: formData.name,
              from_email: formData.email,
              phone: formData.phone || 'Not provided',
              subject: formData.subject || 'New portfolio contact form message',
              message: formData.message,
              to_email: EMAILJS_DESTINATION_EMAIL,
              time: new Date().toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short',
              }),
            },
            { publicKey: EMAILJS_PUBLIC_KEY }
          );
        } catch (emailErr) {
          // Don't fail the whole submission if only the email step fails -
          // the message is already safely stored in Supabase.
          console.error('EmailJS send failed:', emailErr);
        }
      } else {
        console.info('EmailJS is not configured yet - skipping email notification. See src/lib/emailjs.ts');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.error('Failed to send message:', err);
      setStatus('error');
    }
  };

  const socialLinks = [
    { url: profile?.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
    { url: profile?.github_url, icon: Github, label: 'GitHub' },
    { url: profile?.instagram_url, icon: Instagram, label: 'Instagram' },
    { url: profile?.facebook_url, icon: Facebook, label: 'Facebook' },
    { url: FIVERR_URL, icon: FiverrIcon, label: 'Fiverr' },
  ].filter((s) => s.url);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's work together"
          subtitle="Have a product idea or a web project in mind? Tell me about it and I'll help you build it."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl overflow-hidden shadow-soft-lg border border-neutral-100 grid grid-cols-1 lg:grid-cols-5"
        >
          {/* Info panel */}
          <div className="lg:col-span-2 relative bg-ink-950 text-white p-8 sm:p-10 overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern bg-grid bg-grid-fade opacity-30" />
            <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500/20 rounded-full blur-[90px] -translate-y-1/3 translate-x-1/4" />

            <div className="relative z-10">
              <h3 className="text-xl font-semibold text-white mb-2">Contact Information</h3>
              <p className="text-neutral-400 text-sm mb-8 leading-relaxed">
                Reach out directly, or use the form and I&apos;ll get back to you as soon as possible.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-primary-300" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Email</h4>
                    <a
                      href={`mailto:${profile?.email || 'usmananees040@gmail.com'}`}
                      className="text-sm sm:text-base text-neutral-200 hover:text-primary-300 transition-colors break-all"
                    >
                      {profile?.email || 'usmananees040@gmail.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-primary-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Phone</h4>
                    <a
                      href={`tel:${profile?.phone || '0330 600 7684'}`}
                      className="text-neutral-200 hover:text-primary-300 transition-colors"
                    >
                      {profile?.phone || '0330 600 7684'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-primary-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">Location</h4>
                    <p className="text-neutral-200">{profile?.location || 'Kot Addu, Pakistan'}</p>
                  </div>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex gap-3 mt-9">
                  {socialLinks.map(({ url, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-primary-300 hover:border-primary-400/40 hover:bg-white/10 transition-all"
                    >
                      <Icon size={17} />
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-9 p-4 bg-white/5 border border-white/10 rounded-xl">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Currently available for freelance projects: SaaS MVPs, web apps, portals and AI integrations.
                </p>
                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full mt-4"
                >
                  <FiverrIcon size={20} className="mr-1.5" />
                  Hire Me on Fiverr
                </a>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className="lg:col-span-3 bg-white p-8 sm:p-10">
            <h3 className="text-xl font-semibold text-neutral-900 mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Your phone (optional)"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="What's this about?"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Tell me about your project or inquiry..."
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {status === 'loading' ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    <CheckCircle size={16} />
                    Message sent successfully!
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-700 text-sm font-medium bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    <AlertCircle size={16} />
                    Failed to send. Please try again.
                  </div>
                )}
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
