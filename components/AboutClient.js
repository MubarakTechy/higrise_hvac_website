
"use client";

import Image from "next/image";
import { img } from "@/lib/data";
import { Cta } from "@/components/blocks";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Wind,
  Snowflake,
  Settings,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  ThermometerSun,
} from "lucide-react";

export default function AboutClient() {
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut" },
    },
  };


  
  const services = [
    {
      icon: Wind,
      title: "Air Conditioning",
      text: "Professional air conditioning solutions designed around your space and cooling requirements.",
    },
    {
      icon: Settings,
      title: "Ventilation Systems",
      text: "Effective ventilation solutions that support comfortable and properly ventilated environments.",
    },
    {
      icon: Snowflake,
      title: "Refrigeration",
      text: "Refrigeration installation, servicing and support for different operational needs.",
    },
    {
      icon: Wrench,
      title: "Repairs & Maintenance",
      text: "Practical maintenance and repair services to keep HVAC equipment operating reliably.",
    },
  ];

  const reasons = [
    "Solutions tailored to your specific space",
    "Professional installation and servicing",
    "Practical technical recommendations",
    "Attention to quality and workmanship",
  ];

  const steps = [
    {
      number: "01",
      title: "Understand",
      text: "We listen to your needs and assess your space, equipment and requirements.",
    },
    {
      number: "02",
      title: "Recommend",
      text: "We identify suitable options and explain the solutions available for your project.",
    },
    {
      number: "03",
      title: "Deliver",
      text: "We work towards delivering the installation, service or maintenance your system needs.",
    },
  ];

  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <Image
            src={img(4)}
            alt="Professional HVAC installation"
            fill
            priority
            sizes="100vw"
            className="about-hero-image"
          />
          <div className="about-hero-overlay" />
        </div>

        <div className="about-wrap">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="about-hero-content"
          >
            <div className="about-eyebrow">
              <span className="about-eyebrow-line" />
              About HVAC Highriser
            </div>

            <h1>
              Creating comfort.
              <span>Engineering reliability.</span>
            </h1>

            <p className="about-hero-description">
              We provide air conditioning, ventilation and refrigeration
              solutions designed to make indoor environments more
              comfortable, efficient and dependable.
            </p>

            <a href="/contact" className="about-primary-btn">
              Talk to our team
              <ArrowUpRight size={19} />
            </a>
          </motion.div>
        </div>

        <div className="about-hero-accent" />
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="about-section">
        <div className="about-wrap about-grid">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="about-image-column"
          >
            <div className="about-image-frame">
              <Image
                src={img(18)}
                alt="HVAC equipment installation"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="about-content-image"
              />
            </div>

            <div className="about-image-note">
              <ThermometerSun size={32} />
              <p>Comfort starts with the right solution.</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="about-section-label">Who We Are</span>

            <h2 className="about-section-title">
              More than cooling. We create better environments.
            </h2>

            <p className="about-body-text">
              HVAC Highriser is an air conditioning, ventilation and
              refrigeration company based at 9th Mile Corner, Ngwo,
              Enugu. We help customers find practical solutions for
              their heating, cooling and ventilation requirements.
            </p>

            <p className="about-body-text">
              From equipment procurement and installation to repairs
              and maintenance, we approach every project with a focus
              on understanding the space, identifying the requirements
              and recommending suitable solutions.
            </p>

            <div className="about-trust-row">
              <div className="about-trust-icon">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h3>Quality-focused service</h3>
                <p>
                  Thoughtful solutions and professional workmanship.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy">
        <div className="about-wrap">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="about-philosophy-content"
          >
            <span className="about-section-label">
              Our Philosophy
            </span>

            <h2>
              Every space deserves the right
              <span> climate solution.</span>
            </h2>

            <p>
              The right HVAC solution begins with understanding the
              environment. We consider the space, its requirements
              and the equipment needed before recommending a way forward.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="about-section">
        <div className="about-wrap">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="about-services-intro"
          >
            <span className="about-section-label">What We Do</span>

            <h2 className="about-section-title">
              Complete HVAC solutions, thoughtfully delivered.
            </h2>

            <p className="about-body-text">
              We support customers across essential HVAC services,
              from selecting equipment to keeping systems in good condition.
            </p>
          </motion.div>

          <div className="about-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="about-service-card"
                >
                  <div className="about-service-icon">
                    <Icon size={27} />
                  </div>

                  <span className="about-service-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.text}</p>

                  <ArrowUpRight
                    size={20}
                    className="about-service-arrow"
                  />
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-section about-why">
        <div className="about-wrap about-grid">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="about-section-label">
              Why HVAC Highriser
            </span>

            <h2 className="about-section-title">
              The right people for your HVAC needs.
            </h2>

            <p className="about-body-text">
              Choosing an HVAC provider matters. We focus on understanding
              your needs, offering practical recommendations and delivering
              solutions with care.
            </p>

            <div className="about-reasons">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="about-reason"
                >
                  <CheckCircle2 size={21} />
                  <span>{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-why-image"
          >
            <Image
              src={img(4)}
              alt="HVAC equipment and mechanical installation"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="about-image-caption">
              <Wind size={30} />

              <h3>Built around your needs.</h3>

              <p>
                We believe good HVAC service starts with listening,
                understanding and recommending what works.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="about-section">
        <div className="about-wrap">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="about-process-heading"
          >
            <span className="about-section-label">
              How We Work
            </span>

            <h2 className="about-section-title">
              A clear approach. From start to finish.
            </h2>
          </motion.div>

          <div className="about-process-grid">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="about-process-card"
              >
                <span className="about-process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.text}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <Cta />

    </main>
  );
}
