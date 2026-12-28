
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Wrench,
  Zap,
  WashingMachine,
  Snowflake,
  Sparkles,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
  Users,
  ClipboardCheck,
  Building2,
  Clock,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const services = [
  {
    icon: Wrench,
    title: "Plumbing Services",
    description:
      "Enquiries for plumbing issues, water leakage, pipe problems and household plumbing requirements.",
    link: "/services/plumbing",
  },
  {
    icon: Zap,
    title: "Electrical Services",
    description:
      "Enquiries for household electrical problems, lighting, switches and electrical maintenance.",
    link: "/services/electrical",
  },
  {
    icon: WashingMachine,
    title: "Washing Machine Repair",
    description:
      "Assistance with common washing machine faults, water leakage and operating problems.",
    link: "/services/washing-machine-repair",
  },
  {
    icon: Snowflake,
    title: "AC Repair Services",
    description:
      "Enquiries for air conditioning problems, cooling issues, maintenance and installation.",
    link: "/services/ac-repair",
  },
  {
    icon: Sparkles,
    title: "Home Cleaning",
    description:
      "House cleaning, apartment cleaning and deep cleaning service enquiries.",
    link: "/services/home-cleaning",
  },
];

const values = [
  {
    icon: MessageCircle,
    title: "Easy Communication",
    description:
      "Contact us directly through WhatsApp or phone to explain your home service requirements.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Requirements",
    description:
      "We encourage customers to share their location and service requirements before discussing the next steps.",
  },
  {
    icon: MapPin,
    title: "Local Service Focus",
    description:
      "Our service enquiries focus on households in Islamabad and Rawalpindi.",
  },
];

const steps = [
  {
    number: "01",
    title: "Contact Our Team",
    description:
      "Send us a WhatsApp message or call us with your home service requirement.",
  },
  {
    number: "02",
    title: "Share Your Details",
    description:
      "Tell us about the issue, your property and your location.",
  },
  {
    number: "03",
    title: "Discuss the Next Steps",
    description:
      "Discuss the service details, availability and any relevant arrangements.",
  },
];

export default function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-glow about-glow-one" />
        <div className="about-hero-glow about-glow-two" />

        <div className="about-container about-hero-grid">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-eyebrow">
              <span className="about-live-dot" />
              <Building2 size={16} />
              ABOUT PRIME HOME SERVICES
            </div>

            <h1>
              Making Home
              <span> Services Simpler.</span>
            </h1>

            <p>
              Prime Home Services connects households with convenient
              home service enquiries in Islamabad and Rawalpindi.
              From plumbing and electrical work to appliance repair,
              AC services and home cleaning, we're here to make it
              easier to discuss your household needs.
            </p>

            <div className="about-hero-actions">
              <a
                href={whatsappLink(
                  "Hi Prime Home Services, I would like to know more about your services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="about-primary-btn"
              >
                <MessageCircle size={19} />
                Contact Our Team
                <ArrowRight size={18} />
              </a>

              <a href="/contact" className="about-secondary-btn">
                Explore Contact Page
              </a>
            </div>

            <div className="about-hero-meta">
              <span>
                <MapPin size={15} />
                Islamabad
              </span>
              <span>
                <MapPin size={15} />
                Rawalpindi
              </span>
            </div>
          </motion.div>

          <motion.div
            className="about-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="about-hero-image">
              <div className="about-image-shade" />
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Modern and comfortable home interior"
              />
            </div>

            <div className="about-floating-card about-float-top">
              <span className="about-floating-icon">
                <Home size={20} />
              </span>
              <div>
                <strong>Home Services</strong>
                <small>Everyday household needs</small>
              </div>
            </div>

            <div className="about-floating-card about-float-bottom">
              <span className="about-floating-icon">
                <MapPin size={20} />
              </span>
              <div>
                <strong>Local Service Focus</strong>
                <small>Islamabad & Rawalpindi</small>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="about-hero-bottom">
          <span>PRIME HOME SERVICES</span>
          <span>ABOUT OUR BUSINESS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction">
        <div className="about-container about-intro-grid">
          <motion.div
            className="about-intro-image"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/images/Faisal Mosque at Twilight.png"
              alt="Bright and welcoming residential interior"
            />

            <div className="about-image-caption">
              <Sparkles size={18} />
              <span>Care for Your Home</span>
            </div>
          </motion.div>

          <motion.div
            className="about-intro-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-section-label">
              WHO WE ARE
            </span>

            <h2>
              Your Home,
              <span> Our Service Focus.</span>
            </h2>

            <p>
              Your home needs attention in many different ways. A plumbing
              issue, an electrical problem, a faulty appliance or a
              cleaning requirement can all interrupt your routine.
            </p>

            <p>
              Prime Home Services brings these everyday household service
              categories together in one place. We make it convenient
              for customers in Islamabad and Rawalpindi to explore
              available services and contact us directly.
            </p>

            <p>
              Our goal is simple: make it easier to explain what you
              need, communicate with our team and discuss the next steps.
            </p>

            <a href="/services/plumbing" className="about-text-link">
              Explore Our Services
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="about-purpose">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">
              WHAT MATTERS TO US
            </span>

            <h2>
              A Straightforward Approach
              <span> to Home Services.</span>
            </h2>

            <p>
              We focus on making the enquiry process convenient,
              understandable and accessible.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="about-value-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="about-value-icon">
                    <Icon size={26} />
                  </div>

                  <span className="about-card-number">
                    0{index + 1}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="about-services">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">
              WHAT WE OFFER
            </span>

            <h2>
              Home Services,
              <span> All in One Place.</span>
            </h2>

            <p>
              Explore our service categories and find the right page
              for your household requirements.
            </p>
          </div>

          <div className="about-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.a
                  href={service.link}
                  className="about-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <div className="about-service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="about-service-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="about-service-link">
                    Explore Service
                    <ArrowRight size={16} />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="about-process">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">
              HOW IT WORKS
            </span>

            <h2>
              Getting Started
              <span> Is Simple.</span>
            </h2>

            <p>
              Contact us and tell us what you need. We'll discuss
              the relevant service details with you.
            </p>
          </div>

          <div className="about-process-grid">
            {steps.map((step, index) => (
              <motion.article
                className="about-process-card"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <span className="about-process-number">
                  {step.number}
                </span>

                <div className="about-process-line" />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="about-coverage">
        <div className="about-container about-coverage-grid">
          <div className="about-coverage-content">
            <span className="about-section-label">
              WHERE WE OPERATE
            </span>

            <h2>
              Serving Homes Across
              <span> Islamabad & Rawalpindi.</span>
            </h2>

            <p>
              Prime Home Services focuses on home service enquiries
              from customers in Islamabad and Rawalpindi.
              Contact us with your location and requirements to
              discuss the service you need.
            </p>

            <a
              href={whatsappLink(
                "Hi Prime Home Services, I would like to enquire about your services in my area."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="about-primary-btn"
            >
              <MessageCircle size={18} />
              Ask About Your Area
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="about-coverage-cards">
            <div className="about-city-card">
              <MapPin size={27} />
              <span>01 / SERVICE AREA</span>
              <h3>Islamabad</h3>
              <p>Home service enquiries</p>
            </div>

            <div className="about-city-card">
              <MapPin size={27} />
              <span>02 / SERVICE AREA</span>
              <h3>Rawalpindi</h3>
              <p>Home service enquiries</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="about-cta-glow" />

        <div className="about-container about-cta-content">
          <span className="about-section-label">
            PRIME HOME SERVICES
          </span>

          <h2>
            Need Help Around
            <span> Your Home?</span>
          </h2>

          <p>
            From plumbing and electrical enquiries to appliance repair,
            AC services and cleaning, tell us what you need.
          </p>

          <div className="about-cta-actions">
            <a
              href={whatsappLink(
                "Hi Prime Home Services, I would like to enquire about a home service."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="about-primary-btn"
            >
              <MessageCircle size={19} />
              Message Us on WhatsApp
              <ArrowRight size={18} />
            </a>

            <a href="tel:03125086994" className="about-secondary-btn">
              <Phone size={18} />
              0312 5086994
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .about-page {
          --ab-bg: #071522;
          --ab-card: #102637;
          --ab-cyan: #43e5dc;
          --ab-text: #f4f8fc;
          --ab-muted: #a5b5c3;
          background: var(--ab-bg);
          color: var(--ab-text);
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .about-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .about-hero {
          min-height: 690px;
          position: relative;
          display: flex;
          align-items: center;
          padding: 90px 0 75px;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(48, 180, 180, .12), transparent 38%),
            linear-gradient(120deg, #071522, #0b1e2d 60%, #102b3b);
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .about-hero-content {
          position: relative;
          z-index: 3;
        }

        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgba(67, 229, 220, .25);
          background: rgba(67, 229, 220, .07);
          color: var(--ab-cyan);
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .7px;
          margin-bottom: 25px;
        }

        .about-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--ab-cyan);
          box-shadow: 0 0 12px var(--ab-cyan);
        }

        .about-hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(43px, 5.2vw, 69px);
          line-height: 1.12;
          letter-spacing: -2.8px;
          font-weight: 800;
          margin: 0 0 24px;
        }

        .about-hero h1 span,
        .about-section-heading h2 span,
        .about-intro-content h2 span,
        .about-coverage-content h2 span,
        .about-cta h2 span {
          display: block;
          color: var(--ab-cyan);
        }

        .about-hero-content > p {
          color: var(--ab-muted);
          font-size: 15px;
          line-height: 1.95;
          max-width: 570px;
          margin-bottom: 30px;
        }

        .about-hero-actions,
        .about-cta-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 13px;
        }

        .about-primary-btn,
        .about-secondary-btn {
          min-height: 54px;
          padding: 0 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .about-primary-btn {
          color: #061820;
          background: var(--ab-cyan);
          box-shadow: 0 8px 30px rgba(67, 229, 220, .17);
        }

        .about-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(67, 229, 220, .3);
        }

        .about-secondary-btn {
          color: white;
          border: 1px solid rgba(255, 255, 255, .17);
          background: rgba(255, 255, 255, .04);
        }

        .about-secondary-btn:hover {
          border-color: var(--ab-cyan);
          color: var(--ab-cyan);
        }

        .about-hero-meta {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          margin-top: 30px;
          color: #a9bdc8;
          font-size: 12px;
        }

        .about-hero-meta span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .about-hero-meta svg {
          color: var(--ab-cyan);
        }

        .about-hero-visual {
          position: relative;
          padding: 20px;
          perspective: 1000px;
        }

        .about-hero-image {
          height: 470px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transform: rotateY(-5deg) rotateX(2deg);
          border: 1px solid rgba(67, 229, 220, .25);
          box-shadow: 0 35px 90px rgba(0, 0, 0, .4);
        }

        .about-hero-image img,
        .about-intro-image > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .about-image-shade {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(0deg, rgba(4, 19, 29, .5), transparent 55%);
          pointer-events: none;
        }

        .about-floating-card {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          border: 1px solid rgba(255, 255, 255, .15);
          border-radius: 13px;
          background: rgba(8, 27, 40, .9);
          backdrop-filter: blur(16px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, .25);
        }

        .about-float-top {
          top: 40px;
          left: -15px;
        }

        .about-float-bottom {
          bottom: 35px;
          right: -15px;
        }

        .about-floating-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: var(--ab-cyan);
          background: rgba(67, 229, 220, .12);
        }

        .about-floating-card strong,
        .about-floating-card small {
          display: block;
        }

        .about-floating-card strong {
          font-size: 12px;
        }

        .about-floating-card small {
          margin-top: 4px;
          color: var(--ab-muted);
          font-size: 10px;
        }

        .about-hero-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .12;
          pointer-events: none;
        }

        .about-glow-one {
          background: #43e5dc;
          top: 5%;
          left: -150px;
        }

        .about-glow-two {
          background: #1675b3;
          right: -100px;
          bottom: -100px;
        }

        .about-hero-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 17px 5%;
          display: flex;
          justify-content: space-between;
          border-top: 1px solid rgba(255, 255, 255, .08);
          color: #718b9b;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .about-introduction {
          padding: 110px 0;
          background: #071522;
        }

        .about-intro-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 85px;
          align-items: center;
        }

        .about-intro-image {
          height: 490px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(67, 229, 220, .2);
          box-shadow: 20px 20px 0 rgba(67, 229, 220, .07);
        }

        .about-image-caption {
          position: absolute;
          left: 20px;
          bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 17px;
          border: 1px solid rgba(255, 255, 255, .15);
          border-radius: 10px;
          background: rgba(7, 21, 34, .9);
          color: var(--ab-cyan);
          font-size: 12px;
          font-weight: 700;
        }

        .about-section-label {
          color: var(--ab-cyan);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .about-intro-content h2,
        .about-section-heading h2,
        .about-coverage-content h2,
        .about-cta h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(32px, 4vw, 47px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          font-weight: 800;
          margin: 16px 0 22px;
        }

        .about-intro-content > p,
        .about-coverage-content > p,
        .about-section-heading > p,
        .about-cta-content > p {
          color: var(--ab-muted);
          font-size: 14px;
          line-height: 1.95;
          margin-bottom: 17px;
        }

        .about-text-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 13px;
          color: var(--ab-cyan);
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .about-text-link:hover {
          gap: 16px;
        }

        .about-purpose,
        .about-process {
          padding: 105px 0;
          background: #091a28;
        }

        .about-section-heading {
          max-width: 720px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .about-section-heading h2 {
          margin-bottom: 15px;
        }

        .about-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .about-value-card {
          position: relative;
          min-height: 245px;
          padding: 30px 27px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .08);
          background: linear-gradient(145deg, #102637, #0b1b29);
          transition: .35s ease;
        }

        .about-value-card:hover {
          transform: translateY(-7px);
          border-color: rgba(67, 229, 220, .35);
        }

        .about-value-icon,
        .about-service-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: var(--ab-cyan);
          background: rgba(67, 229, 220, .1);
          margin-bottom: 23px;
        }

        .about-card-number {
          position: absolute;
          top: 25px;
          right: 22px;
          color: rgba(255, 255, 255, .14);
          font-size: 26px;
          font-weight: 800;
        }

        .about-value-card h3,
        .about-service-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .about-value-card p,
        .about-service-card p {
          color: var(--ab-muted);
          font-size: 12px;
          line-height: 1.9;
        }

        .about-services {
          padding: 110px 0;
          background: #071522;
        }

        .about-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .about-service-card {
          position: relative;
          display: block;
          min-height: 280px;
          padding: 27px 23px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .08);
          background: linear-gradient(145deg, #102637, #0b1b29);
          text-decoration: none;
          color: var(--ab-text);
          transition: .35s ease;
          overflow: hidden;
        }

        .about-service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(67, 229, 220, .4);
          box-shadow: 0 20px 45px rgba(0, 0, 0, .22);
        }

        .about-service-number {
          position: absolute;
          top: 25px;
          right: 22px;
          color: rgba(255, 255, 255, .15);
          font-size: 25px;
          font-weight: 800;
        }

        .about-service-card p {
          min-height: 75px;
          margin-bottom: 19px;
        }

        .about-service-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--ab-cyan);
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .about-service-card:hover .about-service-link {
          gap: 15px;
        }

        .about-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .about-process-card {
          position: relative;
          padding: 35px 28px;
          min-height: 210px;
          border-radius: 15px;
          background: #102637;
          border: 1px solid rgba(255, 255, 255, .08);
        }

        .about-process-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: rgba(67, 229, 220, .1);
          color: var(--ab-cyan);
          font-size: 14px;
          font-weight: 800;
          margin-bottom: 27px;
        }

        .about-process-line {
          position: absolute;
          top: 57px;
          left: 90px;
          right: 25px;
          height: 1px;
          background: rgba(67, 229, 220, .2);
        }

        .about-process-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .about-process-card p {
          color: var(--ab-muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .about-coverage {
          padding: 100px 0;
          background: linear-gradient(110deg, #0c2636, #0b1c2a);
        }

        .about-coverage-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 65px;
        }

        .about-coverage-content h2 {
          font-size: clamp(32px, 3.5vw, 43px);
        }

        .about-coverage-content > p {
          margin-bottom: 27px;
        }

        .about-coverage-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .about-city-card {
          min-height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 12px;
          padding: 23px;
          border-radius: 15px;
          border: 1px solid rgba(67, 229, 220, .2);
          background: rgba(67, 229, 220, .05);
        }

        .about-city-card > svg {
          color: var(--ab-cyan);
        }

        .about-city-card > span {
          color: var(--ab-cyan);
          font-size: 9px;
          letter-spacing: 1.5px;
          font-weight: 800;
        }

        .about-city-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 20px;
          margin: 0;
        }

        .about-city-card p {
          color: var(--ab-muted);
          font-size: 11px;
          margin: 0;
        }

        .about-cta {
          padding: 105px 0;
          position: relative;
          overflow: hidden;
          text-align: center;
          background: linear-gradient(120deg, #0d2a3a, #071522);
        }

        .about-cta-content {
          max-width: 760px;
        }

        .about-cta h2 {
          font-size: clamp(39px, 5vw, 56px);
        }

        .about-cta-content > p {
          max-width: 570px;
          margin: 0 auto 30px;
        }

        .about-cta-actions {
          justify-content: center;
        }

        .about-cta-glow {
          position: absolute;
          width: 450px;
          height: 450px;
          border-radius: 50%;
          background: rgba(67, 229, 220, .1);
          filter: blur(100px);
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        @media (max-width: 1000px) {
          .about-hero-grid {
            gap: 30px;
          }

          .about-hero h1 {
            font-size: 50px;
          }

          .about-intro-grid {
            gap: 45px;
          }

          .about-coverage-grid {
            gap: 35px;
          }
        }

        @media (max-width: 700px) {
          .about-container {
            width: min(100% - 36px, 520px);
          }

          .about-hero {
            padding: 75px 0 65px;
          }

          .about-hero-grid,
          .about-intro-grid,
          .about-coverage-grid {
            grid-template-columns: 1fr;
          }

          .about-hero-grid {
            gap: 40px;
          }

          .about-hero h1 {
            font-size: clamp(40px, 11vw, 55px);
            letter-spacing: -1.8px;
          }

          .about-hero-content > p {
            font-size: 14px;
          }

          .about-hero-visual {
            padding: 8px;
          }

          .about-hero-image {
            height: 340px;
            transform: none;
          }

          .about-float-top {
            left: -5px;
            top: 25px;
          }

          .about-float-bottom {
            right: -5px;
            bottom: 25px;
          }

          .about-hero-bottom {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .about-introduction,
          .about-purpose,
          .about-services,
          .about-process {
            padding: 75px 0;
          }

          .about-intro-grid {
            gap: 40px;
          }

          .about-intro-image {
            height: 340px;
          }

          .about-intro-content h2,
          .about-section-heading h2,
          .about-coverage-content h2 {
            font-size: 34px;
          }

          .about-section-heading {
            margin-bottom: 35px;
          }

          .about-values-grid,
          .about-services-grid,
          .about-process-grid {
            grid-template-columns: 1fr;
          }

          .about-value-card {
            min-height: 210px;
          }

          .about-service-card {
            min-height: auto;
          }

          .about-service-card p {
            min-height: auto;
          }

          .about-process-card {
            min-height: 190px;
          }

          .about-coverage-grid {
            gap: 35px;
          }

          .about-city-card {
            min-height: 160px;
          }

          .about-cta {
            padding: 75px 0;
          }

          .about-cta h2 {
            font-size: 40px;
          }

          .about-primary-btn,
          .about-secondary-btn {
            min-height: 52px;
            padding: 0 15px;
            font-size: 12px;
          }
        }

        @media (max-width: 390px) {
          .about-hero-actions,
          .about-cta-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .about-hero-actions a,
          .about-cta-actions a {
            width: 100%;
          }

          .about-coverage-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
