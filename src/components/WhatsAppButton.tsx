import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { WHATSAPP_NUMBER } from '../lib/links';
const DEFAULT_MESSAGE = "Hi Muhammad, I found your portfolio and I'd like to get in touch.";

export function WhatsAppIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.653 4.527 1.786 6.393L3.5 29l7.79-2.246A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.7a9.63 9.63 0 0 1-4.914-1.35l-.352-.21-4.622 1.332 1.354-4.5-.23-.365A9.63 9.63 0 1 1 25.6 15c0 5.353-4.35 9.7-9.596 9.7Zm5.28-7.253c-.29-.145-1.71-.844-1.975-.94-.265-.096-.458-.145-.65.145-.193.29-.747.94-.916 1.133-.169.193-.337.217-.627.072-.29-.145-1.223-.451-2.33-1.437-.861-.768-1.443-1.716-1.612-2.006-.169-.29-.018-.446.127-.59.13-.13.29-.338.434-.507.145-.169.193-.29.29-.483.096-.193.048-.362-.024-.507-.072-.145-.65-1.567-.89-2.147-.234-.564-.472-.487-.65-.496l-.554-.01c-.193 0-.507.072-.772.362s-1.012.988-1.012 2.41c0 1.421 1.036 2.795 1.18 2.988.145.193 2.04 3.115 4.943 4.368.69.298 1.229.476 1.649.609.693.22 1.323.189 1.822.115.556-.083 1.71-.699 1.951-1.374.241-.676.241-1.254.169-1.375-.072-.12-.265-.193-.555-.338Z" />
    </svg>
  );
}

function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.15 }}
            className="hidden sm:inline-block bg-ink-950 text-white text-sm font-medium px-3.5 py-2 rounded-lg shadow-soft-lg whitespace-nowrap"
          >
            Chat on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-soft-lg hover:shadow-glow-lg transition-shadow"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <WhatsAppIcon size={30} />
      </motion.a>
    </div>
  );
}

export default WhatsAppButton;
