// EmailJS configuration
//
// Get these three values from your EmailJS dashboard (https://dashboard.emailjs.com/):
//   1. EMAILJS_SERVICE_ID  -> Email Services tab
//   2. EMAILJS_TEMPLATE_ID -> Email Templates tab
//   3. EMAILJS_PUBLIC_KEY  -> Account > General tab
//
// Set the "To Email" field on your EmailJS template to: usmananees040@gmail.com
// so every message submitted through the contact form lands in that inbox.
//
// Fill these in via environment variables in your .env file:
//   VITE_EMAILJS_SERVICE_ID=
//   VITE_EMAILJS_TEMPLATE_ID=
//   VITE_EMAILJS_PUBLIC_KEY=

export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

export const EMAILJS_DESTINATION_EMAIL = 'usmananees040@gmail.com';

export function isEmailJsConfigured(): boolean {
  return Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
}
