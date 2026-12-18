import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import { services, projects, posts, img } from "@/lib/data";
import { Lines, Reveal, Gallery } from "@/components/ui";
import { Cards, Cta, meta } from "@/components/blocks";

export const metadata = meta(
  "HVAC Services in Enugu | HVAC Highriser",
  "Air conditioner installation, repair, maintenance, ventilation and refrigeration services in Enugu.",
  "/"
);

const faq = [
  ["Do you install and repair air conditioners?", "Yes. We handle installation, repair and maintenance."],
  ["Can you supply equipment?", "Yes, we offer HVAC equipment procurement."],
  ["Where do you work?", "We are based at 9th Mile Corner, Ngwo. Send your location and we will confirm coverage."],
  ["How do I get an estimate?", "Use the request form, WhatsApp or call. Online estimates and onsite services are available."],
];

export default function Home() {
  return (
    <>
      {/* HERO: images are set in globals.css */}
      <section className="hero">
        <div className="hero-slideshow" aria-hidden="true">
          <div className="hero-slide hero-slide-1" />
          <div className="hero-slide hero-slide-2" />
          <div className="hero-slide hero-slide-3" />
        </div>
        <div className="hero-overlay" />
        <div className="wrap hero-content">
          <Lines lines={["Reliable HVAC solutions.", "Comfort built around you."]} />
          <Reveal delay={0.3}>
            <p>Air conditioning, ventilation and refrigeration services in Enugu, from equipment to installation and upkeep.</p>
            <div className="row">
              <Link className="btn" href="/contact">Request a service</Link>
              <Link className="btn alt" href="/services">Explore our services</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ul className="strip wrap">
        {["Equipment procurement", "Professional installation", "Repair and maintenance", "Consultation and estimates"].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <section className="wrap">
        <h2>What we do</h2>
        <Cards items={services} />
      </section>

      <section className="wrap two">
        <Reveal className="tall">
          <Image src={img(17)} alt="Technician fitting flexible ductwork" fill sizes="(max-width:700px) 100vw,50vw" />
        </Reveal>
        <Reveal delay={0.15}>
          
<h2>About HVAC Highriser</h2>

<p>
  At HVAC Highriser, we believe every indoor space deserves a reliable
  and comfortable environment. We provide practical heating, ventilation,
  air conditioning and refrigeration solutions designed around the needs
  of homes, offices and commercial facilities.
</p>

<p>
  From air conditioner supply and installation to repairs, routine
  maintenance and ventilation solutions, we approach every project with
  careful planning and attention to detail. We take the time to understand
  your space, assess your requirements and recommend solutions that make
  sense for your property and budget.
</p>

<p>
  Our goal goes beyond installing equipment. We are committed to helping
  customers maintain efficient systems, enjoy better indoor comfort and
  get dependable support whenever their HVAC systems need attention.
</p>

<Link className="btn" href="/about">
  Discover Our Story
</Link>

        </Reveal>
      </section>

      <section className="dark">
        <div className="wrap">
          <h2>Why choose us</h2>
          <div className="why">
            {[
              ["One team, start to finish", "Advice, equipment, installation and aftercare."],
              ["Practical recommendations", "Options matched to your space and use."],
              ["Support after installation", "Repair and maintenance when you need it."],
            ].map(([title, description], index) => (
              <Reveal key={title} delay={index * 0.12}>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Our work</h2>
        <Gallery items={projects.slice(0, 6)} />
        <p><Link href="/projects">See all project photos</Link></p>
      </section>

      <section className="wrap">
        <h2>How it works</h2>
        <ol className="why">
          {["Understand your requirements", "Assess the HVAC needs", "Recommend the right solution", "Install, repair or maintain"].map((item, index) => (
            <li key={item}>
              <Reveal delay={index * 0.15}>
                <b>0{index + 1}</b>
                <h3>{item}</h3>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <h2>Customer feedback</h2>
        <p className="empty">Verified customer reviews will appear here. Worked with us? Send your feedback on WhatsApp.</p>
      </section>

      <section className="wrap">
        <h2>Common questions</h2>
        {faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      <section className="wrap">
        <h2>From the blog</h2>
        <Cards items={posts} base="blog" />
      </section>

      <Cta />
    </>
  );
}