
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  Phone,
  ShieldCheck,
  Wrench,
  Settings,
  WashingMachine as WashingMachineIcon,
  MessageCircle,
  MapPin,
  Zap,
  Sparkles,
  CalendarCheck,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const services = [
  {
    icon: Droplets,
    title: "Water Leakage Issues",
    description:
      "Get help with washing machine water leaks, drainage problems and water supply issues.",
  },
  {
    icon: Settings,
    title: "Machine Not Spinning",
    description:
      "Assistance with machines that stop spinning, struggle with loads or fail during cycles.",
  },
  {
    icon: Zap,
    title: "Electrical Problems",
    description:
      "Enquire about machines that will not power on, experience electrical faults or stop unexpectedly.",
  },
  {
    icon: Wrench,
    title: "General Machine Repair",
    description:
      "Get assistance with unusual noises, vibration, cycle interruptions and other machine issues.",
  },
];

const benefits = [
  "Washing machine repair enquiries",
  "Support for common machine problems",
  "Service coverage in Islamabad and Rawalpindi",
  "Convenient WhatsApp communication",
];

export default function WashingMachine() {
  return (
    <main className="wm-page">
      <section className="wm-hero">
        <div className="wm-hero-glow wm-glow-one" />
        <div className="wm-hero-glow wm-glow-two" />

        <div className="wm-container wm-hero-grid">
          <motion.div
            className="wm-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="wm-eyebrow">
              <span className="wm-eyebrow-dot" />
              <WashingMachineIcon size={16} />
              Washing Machine Repair Enquiries
            </div>

            <h1>
              Washing Machine
              <span> Repair Services</span>
              in Islamabad
            </h1>

            <p className="wm-hero-description">
              Having trouble with your washing machine? Contact Prime Home
              Services for repair enquiries and assistance with common
              washing machine problems in Islamabad and Rawalpindi.
            </p>

            <div className="wm-hero-actions">
              <a
                href={whatsappLink(
                  "Hi, I need washing machine repair service. Please share the details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="wm-primary-btn"
              >
                <MessageCircle size={19} />
                Get Repair Assistance
                <ArrowRight size={18} />
              </a>

              <a href="tel:03125086994" className="wm-secondary-btn">
                <Phone size={18} />
                0312 5086994
              </a>
            </div>

            <div className="wm-hero-meta">
              <span>
                <MapPin size={15} />
                Islamabad & Rawalpindi
              </span>
              <span>
                <CalendarCheck size={15} />
                Easy WhatsApp Enquiries
              </span>
            </div>
          </motion.div>

          <motion.div
            className="wm-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="wm-image-frame">
              <div className="wm-image-overlay" />
              <img
                src="https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1100&q=85"
                alt="Modern front-loading washing machine in a laundry room"
              />

              <div className="wm-floating-card wm-card-top">
                <span className="wm-floating-icon">
                  <Wrench size={19} />
                </span>
                <div>
                  <strong>Repair Assistance</strong>
                  <small>Common machine issues</small>
                </div>
              </div>

              <div className="wm-floating-card wm-card-bottom">
                <span className="wm-floating-icon">
                  <MapPin size={19} />
                </span>
                <div>
                  <strong>Service Areas</strong>
                  <small>Islamabad & Rawalpindi</small>
                </div>
              </div>
            </div>

            <div className="wm-orbit wm-orbit-one" />
            <div className="wm-orbit wm-orbit-two" />
          </motion.div>
        </div>

        <div className="wm-hero-bottom">
          <span>PRIME HOME SERVICES</span>
          <span>WASHING MACHINE REPAIR</span>
        </div>
      </section>

      <section className="wm-problems">
        <div className="wm-container">
          <motion.div
            className="wm-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="wm-section-label">WHAT WE CAN HELP WITH</span>
            <h2>
              Washing Machine Problems?
              <span> Let's Find a Solution.</span>
            </h2>
            <p>
              From water leakage to spinning problems, contact us about
              common washing machine faults.
            </p>
          </motion.div>

          <div className="wm-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="wm-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="wm-service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="wm-card-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href={whatsappLink(
                      `Hi, I need help with ${service.title.toLowerCase()} in my washing machine.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire Now <ArrowRight size={16} />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wm-about">
        <div className="wm-container wm-about-grid">
          <motion.div
            className="wm-about-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1000&q=85"
              alt="Laundry room with washing machine"
            />

            <div className="wm-about-image-label">
              <Sparkles size={18} />
              <span>Home Appliance Assistance</span>
            </div>
          </motion.div>

          <motion.div
            className="wm-about-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="wm-section-label">
              PRIME HOME SERVICES
            </span>

            <h2>
              Get Help With Your
              <span> Washing Machine</span>
            </h2>

            <p>
              A faulty washing machine can interrupt your daily routine.
              Prime Home Services makes it easy to send your repair enquiry
              and discuss the problem with our team.
            </p>

            <div className="wm-benefit-list">
              {benefits.map((benefit) => (
                <div className="wm-benefit" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(
                "Hi Prime Home Services, I want to enquire about washing machine repair."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="wm-primary-btn"
            >
              Contact Us on WhatsApp
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="wm-process">
        <div className="wm-container">
          <div className="wm-section-heading">
            <span className="wm-section-label">SIMPLE PROCESS</span>
            <h2>
              How to Get
              <span> Started</span>
            </h2>
            <p>
              Send your enquiry and share a few details about your washing
              machine problem.
            </p>
          </div>

          <div className="wm-process-grid">
            <div className="wm-process-card">
              <span>01</span>
              <MessageCircle size={27} />
              <h3>Send an Enquiry</h3>
              <p>
                Contact us through WhatsApp and explain the issue.
              </p>
            </div>

            <div className="wm-process-card">
              <span>02</span>
              <Phone size={27} />
              <h3>Discuss the Problem</h3>
              <p>
                Share your machine type, location and the problem you are
                experiencing.
              </p>
            </div>

            <div className="wm-process-card">
              <span>03</span>
              <ShieldCheck size={27} />
              <h3>Discuss the Service</h3>
              <p>
                Discuss the next steps, availability and service details.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wm-coverage">
        <div className="wm-container wm-coverage-inner">
          <div>
            <span className="wm-section-label">OUR SERVICE AREAS</span>
            <h2>
              Washing Machine Repair Enquiries Across
              <span> Islamabad & Rawalpindi</span>
            </h2>
            <p>
              Contact Prime Home Services to enquire about washing machine
              repair assistance in your area.
            </p>
          </div>

          <div className="wm-location-cards">
            <div className="wm-location-card">
              <MapPin size={23} />
              <strong>Islamabad</strong>
              <span>Service enquiries</span>
            </div>

            <div className="wm-location-card">
              <MapPin size={23} />
              <strong>Rawalpindi</strong>
              <span>Service enquiries</span>
            </div>
          </div>
        </div>
      </section>

      <section className="wm-cta">
        <div className="wm-cta-glow" />

        <div className="wm-container wm-cta-content">
          <span className="wm-section-label">
            NEED WASHING MACHINE REPAIR?
          </span>

          <h2>
            Let's Get Your
            <span> Enquiry Started.</span>
          </h2>

          <p>
            Tell us what's wrong with your washing machine. Contact Prime
            Home Services today.
          </p>

          <a
            href={whatsappLink(
              "Hi, I need washing machine repair assistance in Islamabad or Rawalpindi."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="wm-primary-btn"
          >
            <MessageCircle size={19} />
            Chat on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="wm-cta-phone">
            <Phone size={16} />
            Or call us: 0312 5086994
          </div>
        </div>
      </section>

      <style>{`
        .wm-page {
          --wm-bg: #071522;
          --wm-card: #0d2030;
          --wm-cyan: #43e5dc;
          --wm-text: #f4f8fc;
          --wm-muted: #a5b5c3;
          background: var(--wm-bg);
          color: var(--wm-text);
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .wm-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .wm-hero {
          min-height: 690px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(48, 180, 180, .12), transparent 38%),
            linear-gradient(120deg, #071522, #0b1e2d 60%, #102b3b);
          padding: 90px 0 75px;
        }

        .wm-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .wm-hero-content {
          position: relative;
          z-index: 3;
        }

        .wm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgba(67, 229, 220, .25);
          background: rgba(67, 229, 220, .07);
          color: var(--wm-cyan);
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .4px;
          margin-bottom: 25px;
        }

        .wm-eyebrow-dot {
          width: 7px;
          height: 7px;
          background: var(--wm-cyan);
          border-radius: 50%;
          box-shadow: 0 0 12px var(--wm-cyan);
        }

        .wm-hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(42px, 5vw, 68px);
          line-height: 1.12;
          letter-spacing: -2.7px;
          font-weight: 800;
          margin: 0 0 24px;
        }

        .wm-hero h1 span,
        .wm-section-heading h2 span,
        .wm-about-content h2 span,
        .wm-coverage h2 span,
        .wm-cta h2 span {
          display: block;
          color: var(--wm-cyan);
        }

        .wm-hero-description {
          color: var(--wm-muted);
          font-size: 16px;
          line-height: 1.9;
          max-width: 570px;
          margin-bottom: 30px;
        }

        .wm-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 13px;
        }

        .wm-primary-btn,
        .wm-secondary-btn {
          min-height: 54px;
          padding: 0 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .wm-primary-btn {
          color: #061820;
          background: var(--wm-cyan);
          box-shadow: 0 8px 30px rgba(67, 229, 220, .17);
        }

        .wm-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(67, 229, 220, .3);
        }

        .wm-secondary-btn {
          color: white;
          border: 1px solid rgba(255, 255, 255, .17);
          background: rgba(255, 255, 255, .04);
        }

        .wm-secondary-btn:hover {
          border-color: var(--wm-cyan);
          color: var(--wm-cyan);
        }

        .wm-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 23px;
          margin-top: 30px;
          color: #a9bdc8;
          font-size: 12px;
        }

        .wm-hero-meta span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .wm-hero-meta svg {
          color: var(--wm-cyan);
        }

        .wm-hero-visual {
          position: relative;
          padding: 20px;
          perspective: 1000px;
        }

        .wm-image-frame {
          height: 470px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transform: rotateY(-5deg) rotateX(2deg);
          border: 1px solid rgba(67, 229, 220, .25);
          box-shadow: 0 35px 90px rgba(0, 0, 0, .4);
        }

        .wm-image-frame img,
        .wm-about-visual > img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .wm-image-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(0deg, rgba(4, 19, 29, .45), transparent 55%);
          pointer-events: none;
        }

        .wm-floating-card {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 17px;
          border: 1px solid rgba(255, 255, 255, .15);
          border-radius: 13px;
          background: rgba(8, 27, 40, .88);
          backdrop-filter: blur(16px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, .25);
        }

        .wm-card-top {
          top: 40px;
          left: -15px;
        }

        .wm-card-bottom {
          bottom: 35px;
          right: -15px;
        }

        .wm-floating-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: var(--wm-cyan);
          background: rgba(67, 229, 220, .12);
        }

        .wm-floating-card strong,
        .wm-floating-card small {
          display: block;
        }

        .wm-floating-card strong {
          font-size: 12px;
        }

        .wm-floating-card small {
          margin-top: 4px;
          color: var(--wm-muted);
          font-size: 10px;
        }

        .wm-orbit {
          position: absolute;
          border: 1px solid rgba(67, 229, 220, .14);
          border-radius: 50%;
          pointer-events: none;
        }

        .wm-orbit-one {
          width: 500px;
          height: 500px;
          right: -50px;
          top: -10px;
        }

        .wm-orbit-two {
          width: 600px;
          height: 600px;
          right: -100px;
          top: -60px;
        }

        .wm-hero-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .12;
          pointer-events: none;
        }

        .wm-glow-one {
          background: #43e5dc;
          top: 5%;
          left: -150px;
        }

        .wm-glow-two {
          background: #1675b3;
          right: -100px;
          bottom: -100px;
        }

        .wm-hero-bottom {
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

        .wm-problems,
        .wm-process {
          padding: 110px 0;
          background: #091a28;
        }

        .wm-section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .wm-section-label {
          color: var(--wm-cyan);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .wm-section-heading h2,
        .wm-about-content h2,
        .wm-coverage h2,
        .wm-cta h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(31px, 4vw, 47px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin: 15px 0;
          font-weight: 800;
        }

        .wm-section-heading p,
        .wm-about-content > p,
        .wm-coverage p,
        .wm-cta p {
          color: var(--wm-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .wm-service-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .wm-service-card {
          position: relative;
          min-height: 265px;
          padding: 27px 23px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .08);
          background: linear-gradient(145deg, #102637, #0b1b29);
          transition: .35s ease;
          overflow: hidden;
        }

        .wm-service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(67, 229, 220, .4);
          box-shadow: 0 20px 45px rgba(0, 0, 0, .22);
        }

        .wm-service-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: var(--wm-cyan);
          background: rgba(67, 229, 220, .1);
          margin-bottom: 23px;
        }

        .wm-card-number {
          position: absolute;
          top: 25px;
          right: 22px;
          color: rgba(255, 255, 255, .15);
          font-size: 25px;
          font-weight: 800;
        }

        .wm-service-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .wm-service-card p {
          min-height: 68px;
          color: var(--wm-muted);
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 20px;
        }

        .wm-service-card a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--wm-cyan);
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .wm-service-card a:hover {
          gap: 13px;
        }

        .wm-about {
          padding: 110px 0;
          background:
            radial-gradient(ellipse at 15% 50%, rgba(67, 229, 220, .06), transparent 40%),
            #071522;
        }

        .wm-about-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 85px;
          align-items: center;
        }

        .wm-about-visual {
          height: 480px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(67, 229, 220, .2);
          box-shadow: 20px 20px 0 rgba(67, 229, 220, .07);
        }

        .wm-about-image-label {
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
          color: var(--wm-cyan);
          font-size: 12px;
          font-weight: 700;
        }

        .wm-about-content h2 {
          margin-top: 17px;
        }

        .wm-benefit-list {
          display: grid;
          gap: 16px;
          margin: 30px 0;
        }

        .wm-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #dce7ee;
          font-size: 13px;
        }

        .wm-benefit svg {
          flex-shrink: 0;
          color: var(--wm-cyan);
        }

        .wm-process {
          background: #0a1c2a;
        }

        .wm-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .wm-process-card {
          position: relative;
          padding: 35px 28px;
          min-height: 230px;
          border-radius: 15px;
          background: #102637;
          border: 1px solid rgba(255, 255, 255, .08);
        }

        .wm-process-card > span {
          position: absolute;
          top: 20px;
          right: 23px;
          font-size: 27px;
          font-weight: 800;
          color: rgba(255, 255, 255, .13);
        }

        .wm-process-card > svg {
          color: var(--wm-cyan);
          margin-bottom: 24px;
        }

        .wm-process-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .wm-process-card p {
          color: var(--wm-muted);
          font-size: 13px;
          line-height: 1.8;
        }

        .wm-coverage {
          padding: 90px 0;
          background: linear-gradient(110deg, #0c2636, #0b1c2a);
        }

        .wm-coverage-inner {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 50px;
          align-items: center;
        }

        .wm-coverage h2 {
          font-size: clamp(28px, 3vw, 40px);
        }

        .wm-location-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .wm-location-card {
          min-height: 145px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 10px;
          padding: 20px;
          border-radius: 13px;
          border: 1px solid rgba(67, 229, 220, .2);
          background: rgba(67, 229, 220, .05);
        }

        .wm-location-card svg {
          color: var(--wm-cyan);
        }

        .wm-location-card strong {
          font-size: 16px;
        }

        .wm-location-card span {
          color: var(--wm-muted);
          font-size: 11px;
        }

        .wm-cta {
          padding: 100px 0;
          position: relative;
          overflow: hidden;
          text-align: center;
          background: linear-gradient(120deg, #0d2a3a, #071522);
        }

        .wm-cta-content {
          max-width: 700px;
        }

        .wm-cta h2 {
          font-size: clamp(37px, 5vw, 55px);
        }

        .wm-cta p {
          max-width: 550px;
          margin: 0 auto 28px;
        }

        .wm-cta-glow {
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

        .wm-cta-phone {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          color: #b4c5d0;
          font-size: 13px;
        }

        .wm-cta-phone svg {
          color: var(--wm-cyan);
        }

        @media (max-width: 1000px) {
          .wm-hero-grid {
            gap: 30px;
          }

          .wm-hero h1 {
            font-size: 49px;
          }

          .wm-service-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .wm-about-grid {
            gap: 45px;
          }
        }

        @media (max-width: 700px) {
          .wm-container {
            width: min(100% - 36px, 520px);
          }

          .wm-hero {
            padding: 75px 0 65px;
          }

          .wm-hero-grid,
          .wm-about-grid,
          .wm-coverage-inner {
            grid-template-columns: 1fr;
          }

          .wm-hero-grid {
            gap: 40px;
          }

          .wm-hero h1 {
            font-size: clamp(39px, 11vw, 54px);
            letter-spacing: -1.8px;
          }

          .wm-hero-description {
            font-size: 14px;
          }

          .wm-hero-visual {
            padding: 8px;
          }

          .wm-image-frame {
            height: 340px;
            transform: none;
          }

          .wm-card-top {
            left: -5px;
            top: 25px;
          }

          .wm-card-bottom {
            right: -5px;
            bottom: 25px;
          }

          .wm-orbit {
            display: none;
          }

          .wm-hero-bottom {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .wm-problems,
          .wm-about,
          .wm-process {
            padding: 75px 0;
          }

          .wm-section-heading {
            margin-bottom: 35px;
          }

          .wm-section-heading h2,
          .wm-about-content h2,
          .wm-coverage h2 {
            font-size: 33px;
          }

          .wm-service-grid {
            grid-template-columns: 1fr;
          }

          .wm-service-card {
            min-height: auto;
          }

          .wm-service-card p {
            min-height: auto;
          }

          .wm-about-grid {
            gap: 40px;
          }

          .wm-about-visual {
            height: 340px;
          }

          .wm-process-grid {
            grid-template-columns: 1fr;
          }

          .wm-process-card {
            min-height: 190px;
          }

          .wm-coverage-inner {
            gap: 30px;
          }

          .wm-location-cards {
            grid-template-columns: 1fr 1fr;
          }

          .wm-cta {
            padding: 75px 0;
          }

          .wm-cta h2 {
            font-size: 39px;
          }

          .wm-primary-btn,
          .wm-secondary-btn {
            min-height: 52px;
            padding: 0 15px;
            font-size: 12px;
          }
        }

        @media (max-width: 390px) {
          .wm-hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .wm-hero-actions a {
            width: 100%;
          }

          .wm-location-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
