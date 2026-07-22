import Image from 'next/image'
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react'
import { WhatsAppIcon, TelegramIcon, FacebookIcon } from '@/components/icons'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Recruitment', href: '#recruitment' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const PHONES = ['0911246783', '0970488888', '0970666662']
const ADDRESS = 'Seka Business Center, Piasa, Addis Ababa, Ethiopia'
const MAPS_QUERY = encodeURIComponent(ADDRESS)

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="bg-brand-dark text-white/80"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/20">
              <Image
                src="/images/lebeyk-logo.png"
                alt="Lebeyk Foreign Employment Agency"
                fill
                className="object-cover"
                sizes="44px"
              />
            </span>
            <span className="font-serif text-2xl font-bold text-white">
              Lebeyk
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Your trusted bridge to international employment since 2010.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://wa.me/251911246783"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" />
            </a>
            <a
              href="tel:0911246783"
              aria-label="Call"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
            >
              <Phone className="h-4 w-4 text-white" />
            </a>
            <a
              href="mailto:Lebeykagency@gmail.com"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
            >
              <Mail className="h-4 w-4 text-white" />
            </a>
            <a
              href="#"
              aria-label="Telegram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
            >
              <TelegramIcon className="h-4 w-4 text-white" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
            >
              <FacebookIcon className="h-4 w-4 text-white" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-white">
            Contact Info
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {PHONES.map((phone) => (
              <li key={phone} className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${phone}`} className="hover:text-white">
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <a
                href="mailto:Lebeykagency@gmail.com"
                className="hover:text-white"
              >
                Lebeykagency@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <a
                  href={`https://maps.google.com/?q=${MAPS_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white hover:underline"
                >
                  {ADDRESS}
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span className="mt-1 block text-white/60">
                  Lebeyk Foreign Employment Agency
                </span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-white">
            Our Location
          </h4>
          <div className="mt-4 overflow-hidden rounded-xl border border-white/15">
            <iframe
              title="Lebeyk Foreign Employment Agency - Seka Business Center, Piasa, Addis Ababa"
              src={`https://maps.google.com/maps?q=${MAPS_QUERY}&z=15&output=embed`}
              className="h-48 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://maps.google.com/?q=${MAPS_QUERY}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
          >
            <MapPin className="h-3 w-3 text-gold" />
            {ADDRESS}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-sm text-white/60">
          &copy; {new Date().getFullYear()} Lebeyk Foreign Employment Agency.
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}
