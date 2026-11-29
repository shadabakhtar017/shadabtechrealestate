import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../../config/siteConfig';

const PILL_SPRING = { type: 'spring', stiffness: 360, damping: 26 };

export function QuotePillButton({
  label = 'Get Quote',
  onClick,
  variant = 'dark',
  className = '',
}) {
  const styles =
    variant === 'light'
      ? 'bg-[#F6F4EF] text-[#121210] hover:bg-[#EDEAE2]'
      : variant === 'bronze'
      ? 'bg-[#9A7B4F] text-[#121210] hover:bg-[#B29162]'
      : variant === 'outline'
      ? 'border border-[#121210]/20 bg-[#FCFBF8] text-[#121210] hover:border-[#121210] hover:bg-[#121210] hover:text-[#F6F4EF]'
      : 'bg-[#121210] text-[#F6F4EF] hover:bg-[#2A2824]';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={PILL_SPRING}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium tracking-[0.03em] transition-colors duration-200 ${styles} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </motion.button>
  );
}

export function WhatsAppPillLink({
  label = 'WhatsApp',
  message,
  dark = false,
  className = '',
}) {
  return (
    <motion.a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={PILL_SPRING}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-xs font-medium transition-colors duration-200 ${
        dark
          ? 'border-[#F6F4EF]/22 text-[#F6F4EF] hover:border-[#F6F4EF]/60'
          : 'border-[#121210]/18 bg-[#FCFBF8] text-[#121210] hover:border-[#4A5849]'
      } ${className}`}
    >
      <MessageCircle className="h-3.5 w-3.5 text-[#4A5849]" />
      <span>{label}</span>
    </motion.a>
  );
}

export function CallPillLink({ label = 'Call', dark = false, className = '' }) {
  return (
    <motion.a
      href={SITE_CONFIG.phoneHref}
      aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={PILL_SPRING}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-xs font-medium transition-colors duration-200 ${
        dark
          ? 'border-[#F6F4EF]/22 text-[#F6F4EF] hover:border-[#F6F4EF]/60'
          : 'border-[#121210]/18 bg-transparent text-[#121210] hover:border-[#121210]/50 hover:bg-[#FCFBF8]'
      } ${className}`}
    >
      <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
      <span>{label}</span>
    </motion.a>
  );
}
