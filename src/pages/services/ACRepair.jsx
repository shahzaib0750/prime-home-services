
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Wind,
  Snowflake,
  Settings,
  Zap,
  Droplets,
  Wrench,
  Phone,
  MessageCircle,
  MapPin,
  CalendarCheck,
  ShieldCheck,
  Thermometer,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const acServices = [
  {
    icon: Snowflake,
    title: "AC Not Cooling",
    description:
      "Enquire about air conditioners that are running but not providing enough cooling.",
  },
  {
    icon: Droplets,
    title: "AC Water Leakage",
    description:
      "Get assistance with indoor unit water dripping, drainage blockages and leakage problems.",
  },
  {
    icon: Zap,
    title: "AC Electrical Problems",
    description:
      "Contact us about AC power issues, unexpected shutdowns and electrical faults.",
  },
  {
    icon: Settings,
    title: "AC Installation & Setup",
    description:
      "Enquire about air conditioner installation, removal and repositioning requirements.",
  },
  {
    icon: Wind,
    title: "Weak Airflow",
    description:
      "Discuss airflow problems, unusual air circulation and other cooling performance issues.",
  },
  {
    icon: Wrench,
    title: "General AC Maintenance",
    description:
      "Ask about AC inspection, cleaning and general maintenance requirements.",
  },
];

const benefits = [
  "AC repair enquiries for common cooling problems",
  "Support for split and other household AC systems",
  "Service enquiries in Islamabad and Rawalpindi",
  "Convenient WhatsApp communication",
];

export default function ACRepair() {
  return (
    <main className="ac-page">
      <section className="ac-hero">
        <div className="ac-glow ac-glow-one" />
        <div className="ac-glow ac-glow-two" />

        <div className="ac-container ac-hero-grid">
          <motion.div
            className="ac-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="ac-eyebrow">
              <span className="ac-live-dot" />
              <Snowflake size={16} />
              Air Conditioning Services
            </div>

            <h1>
              AC Repair
              <span> Services in</span>
              Islamabad
            </h1>

            <p className="ac-hero-description">
              Is your air conditioner not cooling properly? Experiencing
              water leakage or unusual noises? Contact Prime Home Services
              for AC repair and maintenance enquiries in Islamabad and
              Rawalpindi.
            </p>

            <div className="ac-hero-actions">
              <a
                href={whatsappLink(
                  "Hi, I need AC repair service. Please share the details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="ac-primary-btn"
              >
                <MessageCircle size={19} />
                Get AC Repair Assistance
                <ArrowRight size={18} />
              </a>

              <a href="tel:03125086994" className="ac-secondary-btn">
                <Phone size={18} />
                0312 5086994
              </a>
            </div>

            <div className="ac-hero-meta">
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
            className="ac-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="ac-image-frame">
              <div className="ac-image-overlay" />
              <img
                src="/public/images/Professional AC Technician Servicing Unit.png"
                alt="Modern air conditioning unit installed in a room"
              />

              <div className="ac-floating-card ac-card-top">
                <span className="ac-floating-icon">
                  <Snowflake size={20} />
                </span>
                <div>
                  <strong>AC Repair Assistance</strong>
                  <small>Cooling and performance issues</small>
                </div>
              </div>

              <div className="ac-floating-card ac-card-bottom">
                <span className="ac-floating-icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <strong>Service Areas</strong>
                  <small>Islamabad & Rawalpindi</small>
                </div>
              </div>
            </div>

            <div className="ac-orbit ac-orbit-one" />
            <div className="ac-orbit ac-orbit-two" />
          </motion.div>
        </div>

        <div className="ac-hero-bottom">
          <span>PRIME HOME SERVICES</span>
          <span>AIR CONDITIONING SOLUTIONS</span>
        </div>
      </section>

      <section className="ac-problems">
        <div className="ac-container">
          <motion.div
            className="ac-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="ac-section-label">
              OUR AC SERVICES
            </span>

            <h2>
              Complete AC Repair
              <span> & Maintenance Enquiries</span>
            </h2>

            <p>
              From cooling problems to water leakage, contact us about
              your air conditioning requirements.
            </p>
          </motion.div>

          <div className="ac-service-grid">
            {acServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="ac-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <div className="ac-service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="ac-card-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href={whatsappLink(
                      `Hi, I need assistance with ${service.title.toLowerCase()}.`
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

      <section className="ac-about">
        <div className="ac-container ac-about-grid">
          <motion.div
            className="ac-about-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/public/images/Professional AC Technician Servicing Unit.png"
              alt="Technical maintenance and equipment inspection"
            />

            <div className="ac-about-image-label">
              <Thermometer size={19} />
              <span>Air Conditioning Assistance</span>
            </div>
          </motion.div>

          <motion.div
            className="ac-about-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="ac-section-label">
              PRIME HOME SERVICES
            </span>

            <h2>
              Keep Your Home
              <span> Comfortable</span>
            </h2>

            <p>
              A malfunctioning air conditioner can make your home
              uncomfortable, especially during hot weather. Prime Home
              Services makes it easy to send an enquiry and discuss your
              AC requirements.
            </p>

            <div className="ac-benefit-list">
              {benefits.map((benefit) => (
                <div className="ac-benefit" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(
                "Hi Prime Home Services, I want to enquire about AC repair."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="ac-primary-btn"
            >
              Contact Us on WhatsApp
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="ac-process">
        <div className="ac-container">
          <div className="ac-section-heading">
            <span className="ac-section-label">
              SIMPLE PROCESS
            </span>

            <h2>
              How to Get
              <span> Started</span>
            </h2>

            <p>
              Send us your AC repair enquiry in three simple steps.
            </p>
          </div>

          <div className="ac-process-grid">
            <div className="ac-process-card">
              <span>01</span>
              <MessageCircle size={27} />
              <h3>Send an Enquiry</h3>
              <p>
                Contact us through WhatsApp and describe your AC problem.
              </p>
            </div>

            <div className="ac-process-card">
              <span>02</span>
              <Phone size={27} />
              <h3>Share the Details</h3>
              <p>
                Tell us your location, AC type and the issue you are
                experiencing.
              </p>
            </div>

            <div className="ac-process-card">
              <span>03</span>
              <ShieldCheck size={27} />
              <h3>Discuss the Service</h3>
              <p>
                Discuss availability, service details and the next steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ac-coverage">
        <div className="ac-container ac-coverage-inner">
          <div>
            <span className="ac-section-label">
              OUR SERVICE AREAS
            </span>

            <h2>
              AC Repair Enquiries Across
              <span> Islamabad & Rawalpindi</span>
            </h2>

            <p>
              Contact Prime Home Services to enquire about AC repair
              assistance in your area.
            </p>
          </div>

          <div className="ac-location-cards">
            <div className="ac-location-card">
              <MapPin size={23} />
              <strong>Islamabad</strong>
              <span>Service enquiries</span>
            </div>

            <div className="ac-location-card">
              <MapPin size={23} />
              <strong>Rawalpindi</strong>
              <span>Service enquiries</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ac-cta">
        <div className="ac-cta-glow" />

        <div className="ac-container ac-cta-content">
          <span className="ac-section-label">
            NEED AC REPAIR ASSISTANCE?
          </span>

          <h2>
            Let's Get Your
            <span> AC Enquiry Started.</span>
          </h2>

          <p>
            Tell us about your air conditioner problem. Contact Prime
            Home Services today.
          </p>

          <a
            href={whatsappLink(
              "Hi, I need AC repair assistance in Islamabad or Rawalpindi."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="ac-primary-btn"
          >
            <MessageCircle size={19} />
            Chat on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="ac-cta-phone">
            <Phone size={16} />
            Or call us: 0312 5086994
          </div>
        </div>
      </section>

      <style>{`
        .ac-page {
          --ac-bg: #071522;
          --ac-card: #0d2030;
          --ac-cyan: #43e5dc;
          --ac-text: #f4f8fc;
          --ac-muted: #a5b5c3;
          background: var(--ac-bg);
          color: var(--ac-text);
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .ac-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .ac-hero {
          min-height: 690px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(48, 180, 180, .12), transparent 38%),
            linear-gradient(120deg, #071522, #0b1e2d 60%, #102b3b);
          padding: 90px 0 75px;
        }

        .ac-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .ac-hero-content {
          position: relative;
          z-index: 3;
        }

        .ac-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgba(67, 229, 220, .25);
          background: rgba(67, 229, 220, .07);
          color: var(--ac-cyan);
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 25px;
        }

        .ac-live-dot {
          width: 7px;
          height: 7px;
          background: var(--ac-cyan);
          border-radius: 50%;
          box-shadow: 0 0 12px var(--ac-cyan);
        }

        .ac-hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(42px, 5vw, 68px);
          line-height: 1.12;
          letter-spacing: -2.7px;
          font-weight: 800;
          margin: 0 0 24px;
        }

        .ac-hero h1 span,
        .ac-section-heading h2 span,
        .ac-about-content h2 span,
        .ac-coverage h2 span,
        .ac-cta h2 span {
          display: block;
          color: var(--ac-cyan);
        }

        .ac-hero-description {
          color: var(--ac-muted);
          font-size: 16px;
          line-height: 1.9;
          max-width: 570px;
          margin-bottom: 30px;
        }

        .ac-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 13px;
        }

        .ac-primary-btn,
        .ac-secondary-btn {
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

        .ac-primary-btn {
          color: #061820;
          background: var(--ac-cyan);
          box-shadow: 0 8px 30px rgba(67, 229, 220, .17);
        }

        .ac-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(67, 229, 220, .3);
        }

        .ac-secondary-btn {
          color: white;
          border: 1px solid rgba(255, 255, 255, .17);
          background: rgba(255, 255, 255, .04);
        }

        .ac-secondary-btn:hover {
          border-color: var(--ac-cyan);
          color: var(--ac-cyan);
        }

        .ac-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 23px;
          margin-top: 30px;
          color: #a9bdc8;
          font-size: 12px;
        }

        .ac-hero-meta span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .ac-hero-meta svg {
          color: var(--ac-cyan);
        }

        .ac-hero-visual {
          position: relative;
          padding: 20px;
          perspective: 1000px;
        }

        .ac-image-frame {
          height: 470px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transform: rotateY(-5deg) rotateX(2deg);
          border: 1px solid rgba(67, 229, 220, .25);
          box-shadow: 0 35px 90px rgba(0, 0, 0, .4);
        }

        .ac-image-frame img,
        .ac-about-visual > img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .ac-image-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(0deg, rgba(4, 19, 29, .45), transparent 55%);
          pointer-events: none;
        }

        .ac-floating-card {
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

        .ac-card-top {
          top: 40px;
          left: -15px;
        }

        .ac-card-bottom {
          bottom: 35px;
          right: -15px;
        }

        .ac-floating-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: var(--ac-cyan);
          background: rgba(67, 229, 220, .12);
        }

        .ac-floating-card strong,
        .ac-floating-card small {
          display: block;
        }

        .ac-floating-card strong {
          font-size: 12px;
        }

        .ac-floating-card small {
          margin-top: 4px;
          color: var(--ac-muted);
          font-size: 10px;
        }

        .ac-orbit {
          position: absolute;
          border: 1px solid rgba(67, 229, 220, .14);
          border-radius: 50%;
          pointer-events: none;
        }

        .ac-orbit-one {
          width: 500px;
          height: 500px;
          right: -50px;
          top: -10px;
        }

        .ac-orbit-two {
          width: 600px;
          height: 600px;
          right: -100px;
          top: -60px;
        }

        .ac-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .12;
          pointer-events: none;
        }

        .ac-glow-one {
          background: #43e5dc;
          top: 5%;
          left: -150px;
        }

        .ac-glow-two {
          background: #1675b3;
          right: -100px;
          bottom: -100px;
        }

        .ac-hero-bottom {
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

        .ac-problems,
        .ac-process {
          padding: 110px 0;
          background: #091a28;
        }

        .ac-section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .ac-section-label {
          color: var(--ac-cyan);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .ac-section-heading h2,
        .ac-about-content h2,
        .ac-coverage h2,
        .ac-cta h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(31px, 4vw, 47px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin: 15px 0;
          font-weight: 800;
        }

        .ac-section-heading p,
        .ac-about-content > p,
        .ac-coverage p,
        .ac-cta p {
          color: var(--ac-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .ac-service-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .ac-service-card {
          position: relative;
          min-height: 265px;
          padding: 27px 23px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .08);
          background: linear-gradient(145deg, #102637, #0b1b29);
          transition: .35s ease;
          overflow: hidden;
        }

        .ac-service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(67, 229, 220, .4);
          box-shadow: 0 20px 45px rgba(0, 0, 0, .22);
        }

        .ac-service-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: var(--ac-cyan);
          background: rgba(67, 229, 220, .1);
          margin-bottom: 23px;
        }

        .ac-card-number {
          position: absolute;
          top: 25px;
          right: 22px;
          color: rgba(255, 255, 255, .15);
          font-size: 25px;
          font-weight: 800;
        }

        .ac-service-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .ac-service-card p {
          min-height: 68px;
          color: var(--ac-muted);
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 20px;
        }

        .ac-service-card a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--ac-cyan);
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .ac-service-card a:hover {
          gap: 13px;
        }

        .ac-about {
          padding: 110px 0;
          background:
            radial-gradient(ellipse at 15% 50%, rgba(67, 229, 220, .06), transparent 40%),
            #071522;
        }

        .ac-about-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 85px;
          align-items: center;
        }

        .ac-about-visual {
          height: 480px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(67, 229, 220, .2);
          box-shadow: 20px 20px 0 rgba(67, 229, 220, .07);
        }

        .ac-about-image-label {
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
          color: var(--ac-cyan);
          font-size: 12px;
          font-weight: 700;
        }

        .ac-about-content h2 {
          margin-top: 17px;
        }

        .ac-benefit-list {
          display: grid;
          gap: 16px;
          margin: 30px 0;
        }

        .ac-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #dce7ee;
          font-size: 13px;
        }

        .ac-benefit svg {
          flex-shrink: 0;
          color: var(--ac-cyan);
        }

        .ac-process {
          background: #0a1c2a;
        }

        .ac-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .ac-process-card {
          position: relative;
          padding: 35px 28px;
          min-height: 230px;
          border-radius: 15px;
          background: #102637;
          border: 1px solid rgba(255, 255, 255, .08);
        }

        .ac-process-card > span {
          position: absolute;
          top: 20px;
          right: 23px;
          font-size: 27px;
          font-weight: 800;
          color: rgba(255, 255, 255, .13);
        }

        .ac-process-card > svg {
          color: var(--ac-cyan);
          margin-bottom: 24px;
        }

        .ac-process-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .ac-process-card p {
          color: var(--ac-muted);
          font-size: 13px;
          line-height: 1.8;
        }

        .ac-coverage {
          padding: 90px 0;
          background: linear-gradient(110deg, #0c2636, #0b1c2a);
        }

        .ac-coverage-inner {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 50px;
          align-items: center;
        }

        .ac-coverage h2 {
          font-size: clamp(28px, 3vw, 40px);
        }

        .ac-location-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .ac-location-card {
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

        .ac-location-card svg {
          color: var(--ac-cyan);
        }

        .ac-location-card strong {
          font-size: 16px;
        }

        .ac-location-card span {
          color: var(--ac-muted);
          font-size: 11px;
        }

        .ac-cta {
          padding: 100px 0;
          position: relative;
          overflow: hidden;
          text-align: center;
          background: linear-gradient(120deg, #0d2a3a, #071522);
        }

        .ac-cta-content {
          max-width: 700px;
        }

        .ac-cta h2 {
          font-size: clamp(37px, 5vw, 55px);
        }

        .ac-cta p {
          max-width: 550px;
          margin: 0 auto 28px;
        }

        .ac-cta-glow {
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

        .ac-cta-phone {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          color: #b4c5d0;
          font-size: 13px;
        }

        .ac-cta-phone svg {
          color: var(--ac-cyan);
        }

        @media (max-width: 1000px) {
          .ac-hero-grid {
            gap: 30px;
          }

          .ac-hero h1 {
            font-size: 49px;
          }

          .ac-about-grid {
            gap: 45px;
          }
        }

        @media (max-width: 700px) {
          .ac-container {
            width: min(100% - 36px, 520px);
          }

          .ac-hero {
            padding: 75px 0 65px;
          }

          .ac-hero-grid,
          .ac-about-grid,
          .ac-coverage-inner {
            grid-template-columns: 1fr;
          }

          .ac-hero-grid {
            gap: 40px;
          }

          .ac-hero h1 {
            font-size: clamp(39px, 11vw, 54px);
            letter-spacing: -1.8px;
          }

          .ac-hero-description {
            font-size: 14px;
          }

          .ac-hero-visual {
            padding: 8px;
          }

          .ac-image-frame {
            height: 340px;
            transform: none;
          }

          .ac-card-top {
            left: -5px;
            top: 25px;
          }

          .ac-card-bottom {
            right: -5px;
            bottom: 25px;
          }

          .ac-orbit {
            display: none;
          }

          .ac-hero-bottom {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .ac-problems,
          .ac-about,
          .ac-process {
            padding: 75px 0;
          }

          .ac-section-heading {
            margin-bottom: 35px;
          }

          .ac-section-heading h2,
          .ac-about-content h2,
          .ac-coverage h2 {
            font-size: 33px;
          }

          .ac-service-grid {
            grid-template-columns: 1fr;
          }

          .ac-service-card {
            min-height: auto;
          }

          .ac-service-card p {
            min-height: auto;
          }

          .ac-about-grid {
            gap: 40px;
          }

          .ac-about-visual {
            height: 340px;
          }

          .ac-process-grid {
            grid-template-columns: 1fr;
          }

          .ac-process-card {
            min-height: 190px;
          }

          .ac-coverage-inner {
            gap: 30px;
          }

          .ac-location-cards {
            grid-template-columns: 1fr 1fr;
          }

          .ac-cta {
            padding: 75px 0;
          }

          .ac-cta h2 {
            font-size: 39px;
          }

          .ac-primary-btn,
          .ac-secondary-btn {
            min-height: 52px;
            padding: 0 15px;
            font-size: 12px;
          }
        }

        @media (max-width: 390px) {
          .ac-hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .ac-hero-actions a {
            width: 100%;
          }

          .ac-location-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
