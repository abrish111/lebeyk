import Image from 'next/image'
import { Phone, Send, Star } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-accent pt-24"
    >
      <div className="hero-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-brand-dark ring-1 ring-brand/20">
            <Star className="h-4 w-4 fill-gold text-gold" />
            Trusted Since 2010
          </span>
          <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.05] text-brand-dark text-balance md:text-6xl">
            Your Trusted Bridge to International Employment
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Connecting Ethiopian job seekers with trusted global employers
            through ethical and efficient recruitment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#recruitment"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-brand-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              <Send className="h-4 w-4" />
              Apply Now
            </a>
            <a
              href="tel:0911246783"
              className="inline-flex items-center gap-2 rounded-xl border border-brand/40 bg-background px-6 py-3.5 font-semibold text-brand transition-colors hover:bg-secondary"
            >
              <Phone className="h-4 w-4" />
              Call Us
            </a>
            <a
              href="https://wa.me/251911246783"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-[26rem] w-[26rem] rounded-full border border-brand/15" />
          <div className="absolute h-[20rem] w-[20rem] rounded-full border border-dashed border-brand/20" />
          <div className="relative flex flex-col items-center">
            <div className="relative h-64 w-64 md:h-72 md:w-72">
              <Image
                src="/images/hero-emblem.png"
                alt="Lebeyk Foreign Employment Agency emblem"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 256px, 288px"
              />
            </div>
            <span className="mt-4 rounded-full bg-brand px-6 py-2 text-sm font-semibold tracking-[0.2em] text-brand-foreground">
              EST. 2010
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
