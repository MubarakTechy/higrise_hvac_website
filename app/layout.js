
import "./globals.css";
import Link from "next/link";
import { site, services } from "@/lib/data";
import { Nav, Motion } from "@/components/ui";
import { Ld } from "@/components/blocks";
import max from "../public/img/logo.png"
import Image from "next/image";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Wind
} from "lucide-react";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "HVAC Company in Enugu | HVAC Highriser",
    template: "%s | HVAC Highriser"
  }
};

const socials = [
  {
    name: "Facebook",
    href: "YOUR_FACEBOOK_URL",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
      </svg>
    )
  },
  {
    name: "Instagram",
    href: "YOUR_INSTAGRAM_URL",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    href: "YOUR_LINKEDIN_URL",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.3 9h3.4v12H3.3zM9 9h3.3v1.6h.1A3.6 3.6 0 0 1 15.7 8.8c3.5 0 4.1 2.3 4.1 5.3V21h-3.4v-6.1c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9z" />
      </svg>
    )
  }
];

export default function L({ children }) {
  return (
    <html lang="en-NG">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700;800&family=Figtree:wght@400;500;600;700&display=swap"
        />
      </head>

      <body>
        <Motion>
          <Nav />

          <main>{children}</main>

          <footer className="hvac-footer">

            {/* CTA SECTION */}
            <div className="hvac-footer-cta">
              <div className="wrap hvac-cta-inner">

                <div>
                  <span className="hvac-footer-eyebrow">
                    NEED PROFESSIONAL HVAC SERVICES?
                  </span>

                  <h2>
                    Comfort starts with
                    <br />
                    <span>the right solution.</span>
                  </h2>

                  <p>
                    From installation to maintenance, we're ready
                    to help you create a more comfortable environment.
                  </p>
                </div>

                <Link href="/contact" className="hvac-footer-btn">
                  Get in touch
                  <ArrowUpRight size={19} />
                </Link>

              </div>
            </div>

            {/* MAIN FOOTER */}
            <div className="wrap hvac-footer-main">

              {/* BRAND */}
              <div className="hvac-footer-brand">

                <Link href="/" className="hvac-footer-logo">
                   
                   <Image
                src={max}
                alt={`${site.name} logo`}
                width={190}
                height={65}
                sizes="190px"
                className="hvac-footer-logo-img"
            />
                </Link>

                <p>
                  Delivering dependable air conditioning, ventilation
                  and refrigeration solutions for homes and businesses
                  in Enugu and beyond.
                </p>

                {/* SOCIAL MEDIA */}
                <div className="hvac-socials">
                  {socials.map(({ name, href, icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                    >
                      {icon}
                    </a>
                  ))}
                </div>

              </div>

              {/* EXPLORE */}
              <div className="hvac-footer-column">
                <h3>Explore</h3>

                {["about", "services", "projects", "blog", "contact"].map(x => (
                  <Link key={x} href={`/${x}`}>
                    {x[0].toUpperCase() + x.slice(1)}
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>

              {/* SERVICES */}
              <div className="hvac-footer-column">
                <h3>Our Services</h3>

                {services.map(s => (
                  <Link key={s.slug} href={`/services/${s.slug}`}>
                    {s.title}
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>

              {/* CONTACT */}
              <div className="hvac-footer-column hvac-contact-column">
                <h3>Get in touch</h3>

                <div className="hvac-contact-item">
                  <MapPin size={18} />
                  <p>{site.address}</p>
                </div>

                <a
                  href={`tel:${site.tel}`}
                  className="hvac-contact-item"
                >
                  <Phone size={18} />
                  <span>{site.tel}</span>
                </a>

                <div className="hvac-contact-item">
                  <Clock size={18} />

                  <div>
                    {site.hours.map(h => (
                      <p key={h}>{h}</p>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="hvac-contact-link">
                  Contact our team
                  <ArrowRight size={15} />
                </Link>

              </div>

            </div>

            {/* BOTTOM BAR */}
            <div className="hvac-footer-bottom">
              <div className="wrap hvac-bottom-inner">

                <p>
                  © {new Date().getFullYear()} {site.name}.
                  All rights reserved.
                </p>

                <div className="hvac-bottom-links">
                  <Link href="/privacy">Privacy Policy</Link>
                  <span>·</span>
                  <Link href="/contact">Contact</Link>
                </div>

                {/* WORBiX AGENCY CREDIT */}
                <a
                  href="https://worbixagency.com.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hvac-credit"
                >
                  Designed & Developed by
                  <strong>Worbix Agency</strong>
                  <ArrowUpRight size={14} />
                </a>

              </div>
            </div>

          </footer>

          {/* LOCAL BUSINESS STRUCTURED DATA */}
          <Ld
            d={{
              "@type": "HVACBusiness",
              name: site.name,
              url: site.url,
              telephone: site.tel,
              address: {
                "@type": "PostalAddress",
                streetAddress: "9 Ecochine Avenue, 9th Mile Corner (Ngwo)",
                addressLocality: "Enugu",
                addressRegion: "Enugu State",
                postalCode: "401111",
                addressCountry: "NG"
              },
              openingHours: [
                "Mo-Fr 07:30-16:30",
                "Sa 07:30-17:00"
              ]
            }}
          />

        </Motion>
      </body>
    </html>
  );
}
