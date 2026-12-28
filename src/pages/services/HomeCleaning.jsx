
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Home,
  Building2,
  Sofa,
  Bath,
  Brush,
  Wind,
  Phone,
  MessageCircle,
  MapPin,
  CalendarCheck,
  ShieldCheck,
  SprayCan,
  ClipboardCheck,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const cleaningServices = [
  {
    icon: Home,
    title: "House Cleaning",
    description:
      "Enquire about cleaning services for bedrooms, living areas, kitchens and other spaces in your home.",
  },
  {
    icon: Building2,
    title: "Apartment Cleaning",
    description:
      "Keep your apartment tidy with cleaning enquiries for different room sizes and property layouts.",
  },
  {
    icon: Bath,
    title: "Bathroom Cleaning",
    description:
      "Ask about bathroom cleaning, including floors, surfaces, fixtures and other frequently used areas.",
  },
  {
    icon: Sofa,
    title: "Sofa Cleaning",
    description:
      "Enquire about cleaning services for sofas and upholstered furniture.",
  },
  {
    icon: Brush,
    title: "Kitchen Cleaning",
    description:
      "Get assistance with kitchen surfaces, cabinets, floors and general kitchen cleaning requirements.",
  },
  {
    icon: SprayCan,
    title: "Deep Cleaning",
    description:
      "Discuss detailed cleaning requirements for areas that need more attention.",
  },
];

const benefits = [
  "House and apartment cleaning enquiries",
  "General and deep cleaning requirements",
  "Cleaning enquiries for different rooms",
  "Service coverage in Islamabad and Rawalpindi",
];

export default function HomeCleaning() {
  return (
    <main className="hc-page">
      <section className="hc-hero">
        <div className="hc-glow hc-glow-one" />
        <div className="hc-glow hc-glow-two" />

        <div className="hc-container hc-hero-grid">
          <motion.div
            className="hc-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="hc-eyebrow">
              <span className="hc-live-dot" />
              <Sparkles size={16} />
              Professional Home Cleaning
            </div>

            <h1>
              Home Cleaning
              <span> Services in</span>
              Islamabad
            </h1>

            <p className="hc-hero-description">
              Looking for help keeping your home clean and fresh? Contact
              Prime Home Services for house cleaning, apartment cleaning
              and deep cleaning enquiries in Islamabad and Rawalpindi.
            </p>

            <div className="hc-hero-actions">
              <a
                href={whatsappLink(
                  "Hi, I need home cleaning service. Please share the details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hc-primary-btn"
              >
                <MessageCircle size={19} />
                Get Cleaning Assistance
                <ArrowRight size={18} />
              </a>

              <a href="tel:03125086994" className="hc-secondary-btn">
                <Phone size={18} />
                0312 5086994
              </a>
            </div>

            <div className="hc-hero-meta">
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
            className="hc-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="hc-image-frame">
              <div className="hc-image-overlay" />
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
                alt="Clean and modern home interior"
              />

              <div className="hc-floating-card hc-card-top">
                <span className="hc-floating-icon">
                  <Sparkles size={20} />
                </span>
                <div>
                  <strong>Home Cleaning</strong>
                  <small>Cleaning service enquiries</small>
                </div>
              </div>

              <div className="hc-floating-card hc-card-bottom">
                <span className="hc-floating-icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <strong>Service Areas</strong>
                  <small>Islamabad & Rawalpindi</small>
                </div>
              </div>
            </div>

            <div className="hc-orbit hc-orbit-one" />
            <div className="hc-orbit hc-orbit-two" />
          </motion.div>
        </div>

        <div className="hc-hero-bottom">
          <span>PRIME HOME SERVICES</span>
          <span>HOME CLEANING SOLUTIONS</span>
        </div>
      </section>

      <section className="hc-services">
        <div className="hc-container">
          <motion.div
            className="hc-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="hc-section-label">
              OUR CLEANING SERVICES
            </span>

            <h2>
              Cleaning Solutions
              <span> For Your Home</span>
            </h2>

            <p>
              Explore our cleaning service categories and contact us
              about your property requirements.
            </p>
          </motion.div>

          <div className="hc-service-grid">
            {cleaningServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  className="hc-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <div className="hc-service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="hc-card-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href={whatsappLink(
                      `Hi, I want to enquire about ${service.title.toLowerCase()}.`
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

      <section className="hc-about">
        <div className="hc-container hc-about-grid">
          <motion.div
            className="hc-about-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85"
              alt="Home cleaning equipment and supplies"
            />

            <div className="hc-about-image-label">
              <Sparkles size={19} />
              <span>Home Cleaning Assistance</span>
            </div>
          </motion.div>

          <motion.div
            className="hc-about-content"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="hc-section-label">
              PRIME HOME SERVICES
            </span>

            <h2>
              A Cleaner Home,
              <span> A Better Everyday</span>
            </h2>

            <p>
              Whether you need general house cleaning or a more detailed
              cleaning service, Prime Home Services makes it easy to
              discuss your requirements and enquire about available
              services.
            </p>

            <div className="hc-benefit-list">
              {benefits.map((benefit) => (
                <div className="hc-benefit" key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(
                "Hi Prime Home Services, I want to enquire about home cleaning."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hc-primary-btn"
            >
              Contact Us on WhatsApp
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="hc-process">
        <div className="hc-container">
          <div className="hc-section-heading">
            <span className="hc-section-label">
              SIMPLE PROCESS
            </span>

            <h2>
              How to Book
              <span> A Cleaning Service</span>
            </h2>

            <p>
              Tell us about your property and cleaning requirements.
            </p>
          </div>

          <div className="hc-process-grid">
            <div className="hc-process-card">
              <span>01</span>
              <MessageCircle size={27} />
              <h3>Send an Enquiry</h3>
              <p>
                Contact us through WhatsApp and tell us what type of
                cleaning you need.
              </p>
            </div>

            <div className="hc-process-card">
              <span>02</span>
              <ClipboardCheck size={27} />
              <h3>Share Your Requirements</h3>
              <p>
                Share your property type, location and cleaning
                requirements.
              </p>
            </div>

            <div className="hc-process-card">
              <span>03</span>
              <CalendarCheck size={27} />
              <h3>Discuss Availability</h3>
              <p>
                Discuss the service details, availability and next steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="hc-coverage">
        <div className="hc-container hc-coverage-inner">
          <div>
            <span className="hc-section-label">
              OUR SERVICE AREAS
            </span>

            <h2>
              Home Cleaning Enquiries Across
              <span> Islamabad & Rawalpindi</span>
            </h2>

            <p>
              Contact Prime Home Services to enquire about home cleaning
              in your area.
            </p>
          </div>

          <div className="hc-location-cards">
            <div className="hc-location-card">
              <MapPin size={23} />
              <strong>Islamabad</strong>
              <span>Service enquiries</span>
            </div>

            <div className="hc-location-card">
              <MapPin size={23} />
              <strong>Rawalpindi</strong>
              <span>Service enquiries</span>
            </div>
          </div>
        </div>
      </section>

      <section className="hc-cta">
        <div className="hc-cta-glow" />

        <div className="hc-container hc-cta-content">
          <span className="hc-section-label">
            READY FOR A CLEANER HOME?
          </span>

          <h2>
            Let's Discuss Your
            <span> Cleaning Requirements.</span>
          </h2>

          <p>
            Tell us about your home and the cleaning service you need.
            Contact Prime Home Services today.
          </p>

          <a
            href={whatsappLink(
              "Hi, I need home cleaning assistance in Islamabad or Rawalpindi."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hc-primary-btn"
          >
            <MessageCircle size={19} />
            Chat on WhatsApp
            <ArrowRight size={18} />
          </a>

          <div className="hc-cta-phone">
            <Phone size={16} />
            Or call us: 0312 5086994
          </div>
        </div>
      </section>

      <style>{`
        .hc-page {
          --hc-bg: #071522;
          --hc-card: #0d2030;
          --hc-cyan: #43e5dc;
          --hc-text: #f4f8fc;
          --hc-muted: #a5b5c3;
          background: var(--hc-bg);
          color: var(--hc-text);
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .hc-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .hc-hero {
          min-height: 690px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(48, 180, 180, .12), transparent 38%),
            linear-gradient(120deg, #071522, #0b1e2d 60%, #102b3b);
          padding: 90px 0 75px;
        }

        .hc-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .hc-hero-content {
          position: relative;
          z-index: 3;
        }

        .hc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgba(67, 229, 220, .25);
          background: rgba(67, 229, 220, .07);
          color: var(--hc-cyan);
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 25px;
        }

        .hc-live-dot {
          width: 7px;
          height: 7px;
          background: var(--hc-cyan);
          border-radius: 50%;
          box-shadow: 0 0 12px var(--hc-cyan);
        }

        .hc-hero h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(42px, 5vw, 68px);
          line-height: 1.12;
          letter-spacing: -2.7px;
          font-weight: 800;
          margin: 0 0 24px;
        }

        .hc-hero h1 span,
        .hc-section-heading h2 span,
        .hc-about-content h2 span,
        .hc-coverage h2 span,
        .hc-cta h2 span {
          display: block;
          color: var(--hc-cyan);
        }

        .hc-hero-description {
          color: var(--hc-muted);
          font-size: 16px;
          line-height: 1.9;
          max-width: 570px;
          margin-bottom: 30px;
        }

        .hc-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 13px;
        }

        .hc-primary-btn,
        .hc-secondary-btn {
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

        .hc-primary-btn {
          color: #061820;
          background: var(--hc-cyan);
          box-shadow: 0 8px 30px rgba(67, 229, 220, .17);
        }

        .hc-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(67, 229, 220, .3);
        }

        .hc-secondary-btn {
          color: white;
          border: 1px solid rgba(255, 255, 255, .17);
          background: rgba(255, 255, 255, .04);
        }

        .hc-secondary-btn:hover {
          border-color: var(--hc-cyan);
          color: var(--hc-cyan);
        }

        .hc-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 23px;
          margin-top: 30px;
          color: #a9bdc8;
          font-size: 12px;
        }

        .hc-hero-meta span {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .hc-hero-meta svg {
          color: var(--hc-cyan);
        }

        .hc-hero-visual {
          position: relative;
          padding: 20px;
          perspective: 1000px;
        }

        .hc-image-frame {
          height: 470px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transform: rotateY(-5deg) rotateX(2deg);
          border: 1px solid rgba(67, 229, 220, .25);
          box-shadow: 0 35px 90px rgba(0, 0, 0, .4);
        }

        .hc-image-frame img,
        .hc-about-visual > img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .hc-image-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(0deg, rgba(4, 19, 29, .45), transparent 55%);
          pointer-events: none;
        }

        .hc-floating-card {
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

        .hc-card-top {
          top: 40px;
          left: -15px;
        }

        .hc-card-bottom {
          bottom: 35px;
          right: -15px;
        }

        .hc-floating-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: var(--hc-cyan);
          background: rgba(67, 229, 220, .12);
        }

        .hc-floating-card strong,
        .hc-floating-card small {
          display: block;
        }

        .hc-floating-card strong {
          font-size: 12px;
        }

        .hc-floating-card small {
          margin-top: 4px;
          color: var(--hc-muted);
          font-size: 10px;
        }

        .hc-orbit {
          position: absolute;
          border: 1px solid rgba(67, 229, 220, .14);
          border-radius: 50%;
          pointer-events: none;
        }

        .hc-orbit-one {
          width: 500px;
          height: 500px;
          right: -50px;
          top: -10px;
        }

        .hc-orbit-two {
          width: 600px;
          height: 600px;
          right: -100px;
          top: -60px;
        }

        .hc-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .12;
          pointer-events: none;
        }

        .hc-glow-one {
          background: #43e5dc;
          top: 5%;
          left: -150px;
        }

        .hc-glow-two {
          background: #1675b3;
          right: -100px;
          bottom: -100px;
        }

        .hc-hero-bottom {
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

        .hc-services,
        .hc-process {
          padding: 110px 0;
          background: #091a28;
        }

        .hc-section-heading {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 55px;
        }

        .hc-section-label {
          color: var(--hc-cyan);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .hc-section-heading h2,
        .hc-about-content h2,
        .hc-coverage h2,
        .hc-cta h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(31px, 4vw, 47px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin: 15px 0;
          font-weight: 800;
        }

        .hc-section-heading p,
        .hc-about-content > p,
        .hc-coverage p,
        .hc-cta p {
          color: var(--hc-muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .hc-service-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .hc-service-card {
          position: relative;
          min-height: 265px;
          padding: 27px 23px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, .08);
          background: linear-gradient(145deg, #102637, #0b1b29);
          transition: .35s ease;
          overflow: hidden;
        }

        .hc-service-card:hover {
          transform: translateY(-8px);
          border-color: rgba(67, 229, 220, .4);
          box-shadow: 0 20px 45px rgba(0, 0, 0, .22);
        }

        .hc-service-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: var(--hc-cyan);
          background: rgba(67, 229, 220, .1);
          margin-bottom: 23px;
        }

        .hc-card-number {
          position: absolute;
          top: 25px;
          right: 22px;
          color: rgba(255, 255, 255, .15);
          font-size: 25px;
          font-weight: 800;
        }

        .hc-service-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .hc-service-card p {
          min-height: 68px;
          color: var(--hc-muted);
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 20px;
        }

        .hc-service-card a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--hc-cyan);
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
        }

        .hc-service-card a:hover {
          gap: 13px;
        }

        .hc-about {
          padding: 110px 0;
          background:
            radial-gradient(ellipse at 15% 50%, rgba(67, 229, 220, .06), transparent 40%),
            #071522;
        }

        .hc-about-grid {
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          gap: 85px;
          align-items: center;
        }

        .hc-about-visual {
          height: 480px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(67, 229, 220, .2);
          box-shadow: 20px 20px 0 rgba(67, 229, 220, .07);
        }

        .hc-about-image-label {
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
          color: var(--hc-cyan);
          font-size: 12px;
          font-weight: 700;
        }

        .hc-about-content h2 {
          margin-top: 17px;
        }

        .hc-benefit-list {
          display: grid;
          gap: 16px;
          margin: 30px 0;
        }

        .hc-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #dce7ee;
          font-size: 13px;
        }

        .hc-benefit svg {
          flex-shrink: 0;
          color: var(--hc-cyan);
        }

        .hc-process {
          background: #0a1c2a;
        }

        .hc-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .hc-process-card {
          position: relative;
          padding: 35px 28px;
          min-height: 230px;
          border-radius: 15px;
          background: #102637;
          border: 1px solid rgba(255, 255, 255, .08);
        }

        .hc-process-card > span {
          position: absolute;
          top: 20px;
          right: 23px;
          font-size: 27px;
          font-weight: 800;
          color: rgba(255, 255, 255, .13);
        }

        .hc-process-card > svg {
          color: var(--hc-cyan);
          margin-bottom: 24px;
        }

        .hc-process-card h3 {
          font-size: 17px;
          margin: 0 0 12px;
        }

        .hc-process-card p {
          color: var(--hc-muted);
          font-size: 13px;
          line-height: 1.8;
        }

        .hc-coverage {
          padding: 90px 0;
          background: linear-gradient(110deg, #0c2636, #0b1c2a);
        }

        .hc-coverage-inner {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 50px;
          align-items: center;
        }

        .hc-coverage h2 {
          font-size: clamp(28px, 3vw, 40px);
        }

        .hc-location-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .hc-location-card {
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

        .hc-location-card svg {
          color: var(--hc-cyan);
        }

        .hc-location-card strong {
          font-size: 16px;
        }

        .hc-location-card span {
          color: var(--hc-muted);
          font-size: 11px;
        }

        .hc-cta {
          padding: 100px 0;
          position: relative;
          overflow: hidden;
          text-align: center;
          background: linear-gradient(120deg, #0d2a3a, #071522);
        }

        .hc-cta-content {
          max-width: 700px;
        }

        .hc-cta h2 {
          font-size: clamp(37px, 5vw, 55px);
        }

        .hc-cta p {
          max-width: 550px;
          margin: 0 auto 28px;
        }

        .hc-cta-glow {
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

        .hc-cta-phone {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          color: #b4c5d0;
          font-size: 13px;
        }

        .hc-cta-phone svg {
          color: var(--hc-cyan);
        }

        @media (max-width: 1000px) {
          .hc-hero-grid {
            gap: 30px;
          }

          .hc-hero h1 {
            font-size: 49px;
          }

          .hc-about-grid {
            gap: 45px;
          }
        }

        @media (max-width: 700px) {
          .hc-container {
            width: min(100% - 36px, 520px);
          }

          .hc-hero {
            padding: 75px 0 65px;
          }

          .hc-hero-grid,
          .hc-about-grid,
          .hc-coverage-inner {
            grid-template-columns: 1fr;
          }

          .hc-hero-grid {
            gap: 40px;
          }

          .hc-hero h1 {
            font-size: clamp(39px, 11vw, 54px);
            letter-spacing: -1.8px;
          }

          .hc-hero-description {
            font-size: 14px;
          }

          .hc-hero-visual {
            padding: 8px;
          }

          .hc-image-frame {
            height: 340px;
            transform: none;
          }

          .hc-card-top {
            left: -5px;
            top: 25px;
          }

          .hc-card-bottom {
            right: -5px;
            bottom: 25px;
          }

          .hc-orbit {
            display: none;
          }

          .hc-hero-bottom {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .hc-services,
          .hc-about,
          .hc-process {
            padding: 75px 0;
          }

          .hc-section-heading {
            margin-bottom: 35px;
          }

          .hc-section-heading h2,
          .hc-about-content h2,
          .hc-coverage h2 {
            font-size: 33px;
          }

          .hc-service-grid {
            grid-template-columns: 1fr;
          }

          .hc-service-card {
            min-height: auto;
          }

          .hc-service-card p {
            min-height: auto;
          }

          .hc-about-grid {
            gap: 40px;
          }

          .hc-about-visual {
            height: 340px;
          }

          .hc-process-grid {
            grid-template-columns: 1fr;
          }

          .hc-process-card {
            min-height: 190px;
          }

          .hc-coverage-inner {
            gap: 30px;
          }

          .hc-location-cards {
            grid-template-columns: 1fr 1fr;
          }

          .hc-cta {
            padding: 75px 0;
          }

          .hc-cta h2 {
            font-size: 39px;
          }

          .hc-primary-btn,
          .hc-secondary-btn {
            min-height: 52px;
            padding: 0 15px;
            font-size: 12px;
          }
        }

        @media (max-width: 390px) {
          .hc-hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .hc-hero-actions a {
            width: 100%;
          }

          .hc-location-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
