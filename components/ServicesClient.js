
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { img } from "@/lib/data";

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const services = [
  {
    number: "01",
    icon: "cooling",
    title: "Air Conditioning Installation",
    description:
      "Get the right air conditioning system for your property. We provide installation solutions designed around your room size, cooling requirements and intended use.",
    features: [
      "Air conditioning system installation",
      "Equipment selection and recommendations",
      "Residential and commercial cooling",
    ],
    link: "/contact",
  },
  {
    number: "02",
    icon: "repair",
    title: "Air Conditioning Repairs & Maintenance",
    description:
      "Keep your cooling equipment in good working condition with practical servicing, fault assessment and maintenance support.",
    features: [
      "Air conditioning fault assessment",
      "Routine system maintenance",
      "Performance and operating checks",
    ],
    link: "/contact",
  },
  {
    number: "03",
    icon: "ventilation",
    title: "Ventilation & Ductwork",
    description:
      "Create better indoor airflow with ventilation and ductwork solutions planned around the layout and requirements of your building.",
    features: [
      "Ventilation system solutions",
      "Ductwork installation",
      "Air distribution planning",
    ],
    link: "/contact",
  },
  {
    number: "04",
    icon: "refrigeration",
    title: "Refrigeration Services",
    description:
      "Access refrigeration installation, servicing and technical support for equipment and environments that depend on reliable cooling.",
    features: [
      "Refrigeration equipment installation",
      "Inspection and servicing",
      "Refrigeration system support",
    ],
    link: "/contact",
  },
  {
    number: "05",
    icon: "equipment",
    title: "HVAC Equipment Procurement",
    description:
      "Find suitable HVAC equipment for your project with guidance on selecting systems and components that match your operational requirements.",
    features: [
      "HVAC equipment sourcing",
      "Equipment selection guidance",
      "Project-specific recommendations",
    ],
    link: "/contact",
  },
  {
    number: "06",
    icon: "controls",
    title: "HVAC Consultation & System Solutions",
    description:
      "Make informed decisions about your building's heating, cooling and ventilation needs with practical technical guidance and project consultation.",
    features: [
      "HVAC project consultation",
      "System and equipment recommendations",
      "Technical planning and support",
    ],
    link: "/contact",
  },
];

const process = [
  {
    number: "01",
    title: "Tell us what you need",
    text: "Share details about your property, equipment, project or the HVAC challenge you want to solve.",
  },
  {
    number: "02",
    title: "We assess your requirements",
    text: "We consider your space, intended use and technical requirements before recommending a suitable way forward.",
  },
  {
    number: "03",
    title: "We deliver the solution",
    text: "We work with you on the agreed installation, procurement, servicing or maintenance requirements.",
  },
];

function ServiceIcon({ type }) {
  const common = {
    width: 32,
    height: 32,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    cooling: (
      <>
        <path d="M12 2v20M4 6l16 12M20 6 4 18" />
        <path d="m8 4 4 2 4-2M8 20l4-2 4 2M3 10l1-4 4 1M16 17l4 1 1-4" />
      </>
    ),
    repair: (
      <>
        <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-3-3z" />
        <path d="m14 5 5 5" />
      </>
    ),
    ventilation: (
      <>
        <circle cx="12" cy="12" r="2" />
        <path d="M12 10c-1-6 3-8 5-6 2 2 0 5-5 6ZM14 12c6-1 8 3 6 5-2 2-5 0-6-5ZM12 14c1 6-3 8-5 6-2-2 0-5 5-6ZM10 12c-6 1-8-3-6-5 2-2 5 0 6 5Z" />
      </>
    ),
    refrigeration: (
      <>
        <path d="M12 2v20M4 7l16 10M20 7 4 17" />
        <path d="m9 4 3 2 3-2M9 20l3-2 3 2" />
      </>
    ),
    equipment: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 11h8M8 15h3M15 15h1" />
        <circle cx="12" cy="18" r="1" />
      </>
    ),
    controls: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2M7 3l-2 2M17 3l2 2" />
      </>
    ),
  };

  return <svg {...common}>{icons[type] || icons.equipment}</svg>;
}

export default function ServicesClient() {
  return (
    <main className="services-page">

      {/* HERO SECTION */}
      <section className="services-hero">
        <div className="services-hero-image">
          <Image
            src={img(4)}
            alt="HVAC air conditioning and mechanical installation"
            fill
            priority
            sizes="100vw"
          />
          <div className="services-hero-overlay" />
        </div>

        <div className="services-container services-hero-content">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <div className="services-breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Services</span>
            </div>

            <span className="services-eyebrow">
              <span />
              What We Do
            </span>

            <h1>
              HVAC solutions built around
              <span> your environment.</span>
            </h1>

            <p>
              From air conditioning installation and repairs to ventilation,
              refrigeration and equipment procurement, HVAC Highriser provides
              practical HVAC solutions for properties and projects in Enugu.
            </p>

            <div className="services-hero-actions">
              <Link href="/contact" className="services-btn">
                Discuss your project
                <span>↗</span>
              </Link>

              <a href="#our-services" className="services-text-link">
                Explore our services
                <span>↓</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="services-hero-bottom">
          <span>HVAC HIGHRISER</span>
          <span>ENGINEERING COMFORT & RELIABILITY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="services-intro-section">
        <div className="services-container services-intro-grid">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <span className="services-label">Our Expertise</span>
            <h2>
              The right systems.
              <span> The right approach.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <p>
              Every building has different cooling, ventilation and
              refrigeration requirements. Our approach starts with
              understanding those requirements and identifying solutions
              suited to the space and its intended use.
            </p>

            <p>
              Whether you are planning a new installation, sourcing
              equipment or maintaining an existing system, we are ready
              to discuss your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="services-list-section" id="our-services">
        <div className="services-container">

          <motion.div
            className="services-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <div>
              <span className="services-label">Our Services</span>
              <h2>
                Complete HVAC support
                <span> for your space.</span>
              </h2>
            </div>

            <p>
              Explore our air conditioning, ventilation, refrigeration
              and technical services.
            </p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article
                key={service.number}
                className="service-card"
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="service-card-top">
                  <div className="service-card-icon">
                    <ServiceIcon type={service.icon} />
                  </div>
                  <span>{service.number}</span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-card-description">
                  {service.description}
                </p>

                <ul>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href={service.link} className="service-card-link">
                  Discuss this service
                  <span>↗</span>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="services-feature-section">
        <div className="services-container services-feature-grid">

          <motion.div
            className="services-feature-image"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <Image
              src={img(19)}
              alt="Professional HVAC equipment and installation work"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="services-image-tag">
              <span>HVAC HIGHRISER</span>
              <strong>Comfort through better engineering.</strong>
            </div>
          </motion.div>

          <motion.div
            className="services-feature-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <span className="services-label">A Better Approach</span>

            <h2>
              Your project deserves
              <span> more than a quick fix.</span>
            </h2>

            <p>
              HVAC systems affect comfort, airflow and the everyday
              operation of a building. That is why understanding the
              requirements matters before choosing equipment or
              recommending a solution.
            </p>

            <p>
              We focus on practical recommendations, appropriate
              equipment and solutions that address the needs of your space.
            </p>

            <Link href="/contact" className="services-btn">
              Speak with our team
              <span>↗</span>
            </Link>
          </motion.div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="services-process-section">
        <div className="services-container">

          <motion.div
            className="services-process-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <span className="services-label">How We Work</span>
            <h2>
              A straightforward process.
              <span> A considered solution.</span>
            </h2>
            <p>
              We keep the process clear, from the first conversation
              to the delivery of your HVAC service.
            </p>
          </motion.div>

          <div className="services-process-grid">
            {process.map((item, index) => (
              <motion.div
                key={item.number}
                className="services-process-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <span className="services-process-number">
                  {item.number}
                </span>

                <div className="services-process-line" />

                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="services-location-section">
        <div className="services-container services-location-inner">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
          >
            <span className="services-label">Where We Are</span>
            <h2>
              HVAC services in
              <span> Enugu, Nigeria.</span>
            </h2>

            <p>
              Based at 9th Mile Corner, Ngwo, Enugu, HVAC Highriser
              provides air conditioning, ventilation and refrigeration
              services for customers with residential and commercial
              project requirements.
            </p>
          </motion.div>

          <Link href="/contact" className="services-location-link">
            Contact HVAC Highriser
            <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
