
"use client";

import {
  motion,
  MotionConfig,
  AnimatePresence
} from "framer-motion";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { RiMenu3Line, RiCloseLine } from "react-icons/ri";

import {
  ArrowUpRight,
  Phone,
  MapPin,
  Clock
} from "lucide-react";
import logo from "../public/img/logo.png"

import { site, services, img } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1];

export const Motion = ({ children }) => (
  <MotionConfig reducedMotion="user">
    {children}
  </MotionConfig>
);

export const Reveal = ({
  children,
  delay = 0,
  className
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease }}
  >
    {children}
  </motion.div>
);

export const Lines = ({ lines }) => (
  <h1>
    {lines.map((l, i) => (
      <span className="mask" key={l}>
        <motion.span
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.8,
            delay: i * 0.12,
            ease
          }}
        >
          {l}{" "}
        </motion.span>
      </span>
    ))}
  </h1>
);


/* =========================================
   HIGHRISER PREMIUM NAVBAR
========================================= */

export function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },

    { name: "Contact", href: "/contact" }
  ];

  // ESCAPE KEY
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // PREVENT BACKGROUND SCROLL
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="highriser-header">

      {/* TOP INFORMATION BAR */}
      <div className="highriser-topbar">
        <div className="wrap highriser-topbar-inner">

          <div className="highriser-topbar-left">
            <span>
              <MapPin size={14} />
              9th Mile Corner, Enugu
            </span>

            <span className="highriser-topbar-divider"></span>

            <span>
              <Clock size={14} />
              Professional HVAC Solutions
            </span>
          </div>

          <a
            href={`tel:${site.tel}`}
            className="highriser-topbar-phone"
          >
            <Phone size={14} />
            {site.tel}
          </a>

        </div>
      </div>


      {/* MAIN NAVIGATION */}
      <nav
        className="highriser-navbar  wrap"
        aria-label="Main navigation"
      >

        {/* LOGO */}
        <Link
          href="/"
          className="highriser-logo"
          onClick={closeMenu}
          aria-label={`${site.name} home`}
        >
          <Image
            src={logo}
            alt={`${site.name} logo`}
            width={165}
            height={75}
            priority
            sizes="165px"
          />
        </Link>


        {/* DESKTOP NAVIGATION */}
        <ul className="highriser-desktop-links">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="highriser-nav-link"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>


        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="highriser-nav-cta"
        >
          <span>Request a service</span>

          <span className="highriser-nav-cta-icon">
            <ArrowUpRight size={18} />
          </span>
        </Link>


        {/* MOBILE TOGGLE */}
        <button
          type="button"
          className={`highriser-menu-toggle ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label={
            open
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={open}
          aria-controls="highriser-mobile-menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7
                }}
                transition={{ duration: 0.2 }}
              >
                <RiCloseLine size={29} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7
                }}
                transition={{ duration: 0.2 }}
              >
                <RiMenu3Line size={27} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

      </nav>


      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP */}
            <motion.div
              className="highriser-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              aria-hidden="true"
            />


            {/* MOBILE MENU PANEL */}
            <motion.div
              id="highriser-mobile-menu"
              className="highriser-mobile-menu"
              initial={{
                opacity: 0,
                y: -18,
                scale: 0.98
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: -12,
                scale: 0.98
              }}
              transition={{
                duration: 0.35,
                ease
              }}
            >

              <div className="highriser-mobile-menu-heading">
                <span>EXPLORE OUR WEBSITE</span>
                <span className="highriser-menu-line"></span>
              </div>


              {/* MOBILE LINKS */}
              <ul className="highriser-mobile-links">
                {links.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{
                      opacity: 0,
                      x: -15
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    transition={{
                      delay: index * 0.055,
                      duration: 0.3,
                      ease
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="highriser-mobile-link"
                    >
                      <span className="highriser-mobile-number">
                        0{index + 1}
                      </span>

                      <span className="highriser-mobile-link-name">
                        {link.name}
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="highriser-mobile-arrow"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>


              {/* MOBILE CTA */}
              <div className="highriser-mobile-bottom">

                <Link
                  href="/contact"
                  className="highriser-mobile-cta"
                  onClick={closeMenu}
                >
                  <span>Request a service</span>
                  <ArrowUpRight size={19} />
                </Link>

                <a
                  href={`tel:${site.tel}`}
                  className="highriser-mobile-phone"
                >
                  <Phone size={16} />
                  {site.tel}
                </a>

                <p>
                  Professional air conditioning,
                  ventilation and refrigeration solutions.
                </p>

              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  );
}


/* =========================================
   PROJECT GALLERY
========================================= */

export function Gallery({ items }) {
  const [i, set] = useState(null);
  const n = items.length;

  useEffect(() => {
    if (i === null) return;

    const k = (e) => {
      if (e.key === "Escape") set(null);
      if (e.key === "ArrowRight") set((i + 1) % n);
      if (e.key === "ArrowLeft") set((i + n - 1) % n);
    };

    addEventListener("keydown", k);

    return () => removeEventListener("keydown", k);
  }, [i, n]);

  return (
    <>
      <div className="grid">
        {items.map((p, j) => (
          <Reveal key={p.n} delay={j % 3 * 0.1}>
            <button
              className="shot"
              onClick={() => set(j)}
            >
              <Image
                src={img(p.n)}
                alt={p.title + " by HVAC Highriser"}
                fill
                sizes="(max-width:700px) 100vw,33vw"
              />

              <span>{p.title}</span>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {i !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={items[i].title}
            className="box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => set(null)}
          >
            <Image
              src={img(items[i].n)}
              alt={items[i].title}
              fill
              sizes="100vw"
            />

            <div onClick={e => e.stopPropagation()}>
              <button onClick={() => set((i + n - 1) % n)}>
                Previous
              </button>

              <button autoFocus onClick={() => set(null)}>
                Close
              </button>

              <button onClick={() => set((i + 1) % n)}>
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


/* =========================================
   ENQUIRY FORM
========================================= */

export function Enquiry() {
  return (
    <form
      className="form"
      onSubmit={e => {
        e.preventDefault();

        const t = [...new FormData(e.target)]
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n");

        location.href = `${site.wa}?text=${encodeURIComponent(
          "Service request\n" + t
        )}`;
      }}
    >
      {[
        ["Name", "text"],
        ["Phone", "tel"],
        ["Email", "email"],
        ["Location", "text"]
      ].map(([l, t]) => (
        <label key={l}>
          {l}
          <input
            name={l}
            type={t}
            required={l !== "Email"}
          />
        </label>
      ))}

      <label>
        Service
        <select name="Service">
          {services.map(s => (
            <option key={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </label>

      <label>
        Message
        <textarea
          name="Message"
          rows="4"
          required
        />
      </label>

      <button className="btn">
        Send on WhatsApp
      </button>

      <small>
        This opens WhatsApp with your details filled in.
        Press send there to deliver it.
      </small>
    </form>
  );
}
