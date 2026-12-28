
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  Wrench,
  Zap,
  WashingMachine,
  Snowflake,
  Sparkles,
  ShieldCheck,
  Mail,
  Navigation,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";
const PHONE_NUMBER = "03125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const services = [
  "Plumbing",
  "Electrical",
  "Washing Machine Repair",
  "AC Repair",
  "Home Cleaning",
  "Other",
];

const contactCards = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Send us your service request directly.",
    detail: "0312 5086994",
    action: "Chat on WhatsApp",
    link: whatsappLink("Hello Prime Home Services, I need assistance with a home service."),
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Contact us to discuss your service needs.",
    detail: "0312 5086994",
    action: "Call Now",
    link: `tel:${PHONE_NUMBER}`,
  },
  {
    icon: MapPin,
    title: "Service Areas",
    description: "We serve customers across both cities.",
    detail: "Islamabad & Rawalpindi",
    action: "View Coverage",
    link: "https://www.google.com/maps/search/?api=1&query=Islamabad+Pakistan",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "Islamabad",
    service: "Plumbing",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello Prime Home Services!

I would like to request a service.

Name: ${form.name}
Phone: ${form.phone}
City: ${form.city}
Required Service: ${form.service}
Details: ${form.message || "Not provided"}

Please contact me regarding this request.`;

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-glow" />
        <div className="contact-hero-grid" />

        <div className="contact-container contact-hero-content">
          <motion.div
            className="contact-hero-copy"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-eyebrow">
              <span />
              WE'RE HERE TO HELP
            </div>

            <h1>
              Let's Talk About
              <br />
              Your <span>Home Needs.</span>
            </h1>

            <p>
              Have a repair, maintenance, or cleaning requirement?
              Get in touch with Prime Home Services and tell us
              what you need.
            </p>

            <div className="contact-hero-actions">
              <a
                href={whatsappLink("Hello Prime Home Services, I would like to discuss a service request.")}
                target="_blank"
                rel="noreferrer"
                className="contact-primary-btn"
              >
                <MessageCircle size={19} />
                Chat on WhatsApp
                <ArrowRight size={18} />
              </a>

              <a href={`tel:${PHONE_NUMBER}`} className="contact-secondary-btn">
                <Phone size={18} />
                Call 0312 5086994
              </a>
            </div>

            <div className="contact-hero-note">
              <CheckCircle2 size={16} />
              <span>Serving Islamabad and Rawalpindi</span>
            </div>
          </motion.div>

          <motion.div
            className="contact-hero-visual"
            initial={{ opacity: 0, scale: 0.92, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="contact-visual-frame">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Modern home interior"
              />

              <div className="contact-image-overlay" />

              <div className="contact-floating-card">
                <div className="contact-floating-icon">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <strong>Need assistance?</strong>
                  <span>Let's discuss your requirements.</span>
                </div>
              </div>

              <div className="contact-visual-label">
                <span>PRIME HOME SERVICES</span>
                <strong>Your home, our priority.</strong>
              </div>
            </div>

            <div className="contact-orbit contact-orbit-one" />
            <div className="contact-orbit contact-orbit-two" />
          </motion.div>
        </div>
      </section>

      <section className="contact-details-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <div className="contact-eyebrow">
              <span />
              GET IN TOUCH
            </div>
            <h2>
              Choose How You'd Like
              <br />
              to <span>Reach Us.</span>
            </h2>
            <p>
              Contact us through your preferred channel. We're ready
              to hear about your home service requirements.
            </p>
          </div>

          <div className="contact-cards-grid">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  className="contact-info-card"
                  key={card.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="contact-info-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <strong>{card.detail}</strong>

                  <a
                    href={card.link}
                    target={card.title === "Call Us" ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    {card.action}
                    <ArrowRight size={16} />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-container contact-form-layout">
          <motion.div
            className="contact-form-intro"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-eyebrow">
              <span />
              REQUEST A SERVICE
            </div>

            <h2>
              Tell Us What
              <br />
              You <span>Need.</span>
            </h2>

            <p>
              Fill in the details and we'll prepare a WhatsApp
              message with your request. You can review and send
              it directly to our team.
            </p>

            <div className="contact-form-benefits">
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>Share your service requirements</p>
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>Choose your city and service</p>
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>Continue the conversation on WhatsApp</p>
              </div>
            </div>

            <div className="contact-direct-box">
              <div className="contact-direct-icon">
                <Phone size={20} />
              </div>
              <div>
                <span>Prefer to call?</span>
                <a href={`tel:${PHONE_NUMBER}`}>0312 5086994</a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-form-heading">
              <div>
                <span>CONTACT FORM</span>
                <h3>Request a Callback</h3>
              </div>
              <div className="contact-form-heading-icon">
                <Send size={21} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="03XX XXXXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-city">Your City *</label>
                  <select
                    id="contact-city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  >
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-service">Required Service *</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  Tell Us More <span>(Optional)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Describe the issue or service you need..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <MessageCircle size={19} />
                Send Request on WhatsApp
                <ArrowRight size={18} />
              </button>

              <div className="contact-form-disclaimer">
                <ShieldCheck size={15} />
                <span>Your request will open directly in WhatsApp.</span>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="contact-services-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <div className="contact-eyebrow">
              <span />
              WHAT WE CAN HELP WITH
            </div>
            <h2>
              Home Services,
              <br />
              <span>Made Simple.</span>
            </h2>
          </div>

          <div className="contact-services-grid">
            {[
              { name: "Plumbing", icon: Wrench, path: "/services/plumbing" },
              { name: "Electrical", icon: Zap, path: "/services/electrical" },
              { name: "Washing Machine Repair", icon: WashingMachine, path: "/services/washing-machine-repair" },
              { name: "AC Repair", icon: Snowflake, path: "/services/ac-repair" },
              { name: "Home Cleaning", icon: Sparkles, path: "/services/home-cleaning" },
            ].map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.a
                  href={service.path}
                  className="contact-service-item"
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="contact-service-icon">
                    <Icon size={23} />
                  </div>
                  <span>{service.name}</span>
                  <ArrowRight size={17} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="contact-location-section">
        <div className="contact-container contact-location-layout">
          <div className="contact-location-copy">
            <div className="contact-eyebrow">
              <span />
              WHERE WE OPERATE
            </div>

            <h2>
              Serving Your
              <br />
              <span>Neighbourhood.</span>
            </h2>

            <p>
              Prime Home Services serves customers in Islamabad
              and Rawalpindi. Contact us with your area and
              service requirements to discuss your request.
            </p>

            <div className="contact-city-list">
              <div>
                <MapPin size={19} />
                <span>Islamabad, Pakistan</span>
                <CheckCircle2 size={17} />
              </div>
              <div>
                <MapPin size={19} />
                <span>Rawalpindi, Pakistan</span>
                <CheckCircle2 size={17} />
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Islamabad+Pakistan"
              target="_blank"
              rel="noreferrer"
              className="contact-map-link"
            >
              <Navigation size={17} />
              Explore Islamabad
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="contact-map-frame">
            <iframe
              title="Islamabad and Rawalpindi map"
              src="https://maps.google.com/maps?q=Islamabad%20Pakistan&t=&z=10&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact-map-caption">
              <div className="contact-map-pin">
                <MapPin size={20} />
              </div>
              <div>
                <strong>Islamabad & Rawalpindi</strong>
                <span>Our service coverage area</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-bottom-cta">
        <div className="contact-container contact-bottom-content">
          <div>
            <span>LET'S GET STARTED</span>
            <h2>Ready to Discuss Your Home Service?</h2>
            <p>Tell us what you need. Let's take it from there.</p>
          </div>

          <a
            href={whatsappLink("Hello Prime Home Services, I would like to discuss my home service requirements.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} />
            Contact Us on WhatsApp
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <style>{`
        .contact-page {
          --contact-bg: #071522;
          --contact-panel: #0d2030;
          --contact-cyan: #43e5dc;
          --contact-text: #f4f8fc;
          --contact-muted: #a0b0bd;
          background: var(--contact-bg);
          color: var(--contact-text);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .contact-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .contact-hero {
          position: relative;
          min-height: 640px;
          display: flex;
          align-items: center;
          padding: 90px 0;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(39, 176, 178, .13), transparent 42%),
            linear-gradient(120deg, #071522 0%, #0a1d2b 55%, #102d3a 100%);
        }

        .contact-hero-grid {
          position: absolute;
          inset: 0;
          opacity: .13;
          background-image:
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to right, black, transparent 85%);
          pointer-events: none;
        }

        .contact-hero-glow {
          position: absolute;
          width: 520px;
          height: 520px;
          right: 5%;
          top: 10%;
          border-radius: 50%;
          background: rgba(48, 223, 213, .08);
          filter: blur(100px);
          pointer-events: none;
        }

        .contact-hero-content {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .contact-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          color: var(--contact-cyan);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 23px;
        }

        .contact-eyebrow span {
          width: 27px;
          height: 2px;
          background: var(--contact-cyan);
          box-shadow: 0 0 12px rgba(67,229,220,.7);
        }

        .contact-hero-copy h1,
        .contact-section-heading h2,
        .contact-form-intro h2,
        .contact-location-copy h2 {
          font-family: 'Manrope', sans-serif;
          font-weight: 800;
          letter-spacing: -2.5px;
          line-height: 1.12;
        }

        .contact-hero-copy h1 {
          font-size: clamp(42px, 5.2vw, 68px);
          margin: 0 0 25px;
        }

        .contact-hero-copy h1 span,
        .contact-section-heading h2 span,
        .contact-form-intro h2 span,
        .contact-location-copy h2 span {
          color: var(--contact-cyan);
        }

        .contact-hero-copy > p {
          color: #afbdc9;
          max-width: 490px;
          font-size: 16px;
          line-height: 1.9;
          margin: 0 0 32px;
        }

        .contact-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }

        .contact-primary-btn,
        .contact-secondary-btn {
          min-height: 54px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 0 21px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          transition: .3s ease;
        }

        .contact-primary-btn {
          color: #061b22;
          background: var(--contact-cyan);
          box-shadow: 0 8px 30px rgba(67,229,220,.16);
        }

        .contact-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(67,229,220,.3);
        }

        .contact-secondary-btn {
          color: white;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.04);
        }

        .contact-secondary-btn:hover {
          border-color: var(--contact-cyan);
          color: var(--contact-cyan);
          transform: translateY(-3px);
        }

        .contact-hero-note {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 28px;
          color: #9eafbb;
          font-size: 12px;
        }

        .contact-hero-note svg {
          color: var(--contact-cyan);
        }

        .contact-hero-visual {
          position: relative;
          padding: 12px;
        }

        .contact-visual-frame {
          position: relative;
          height: 435px;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.18);
          box-shadow: 0 30px 80px rgba(0,0,0,.35);
        }

        .contact-visual-frame > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .contact-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(4,17,27,.88), transparent 65%);
        }

        .contact-floating-card {
          position: absolute;
          left: -18px;
          top: 42px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 16px 19px;
          border: 1px solid rgba(255,255,255,.16);
          border-radius: 12px;
          background: rgba(9,29,42,.88);
          backdrop-filter: blur(18px);
          box-shadow: 0 15px 45px rgba(0,0,0,.25);
        }

        .contact-floating-icon {
          width: 43px;
          height: 43px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          color: #071522;
          background: var(--contact-cyan);
        }

        .contact-floating-card strong,
        .contact-floating-card span {
          display: block;
        }

        .contact-floating-card strong {
          font-size: 13px;
          margin-bottom: 5px;
        }

        .contact-floating-card span {
          font-size: 10px;
          color: #aabac5;
        }

        .contact-visual-label {
          position: absolute;
          left: 27px;
          bottom: 27px;
        }

        .contact-visual-label span,
        .contact-visual-label strong {
          display: block;
        }

        .contact-visual-label span {
          color: var(--contact-cyan);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .contact-visual-label strong {
          font-family: 'Manrope', sans-serif;
          font-size: 24px;
        }

        .contact-orbit {
          position: absolute;
          border: 1px solid rgba(67,229,220,.15);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-orbit-one {
          width: 130px;
          height: 130px;
          right: -45px;
          top: -45px;
        }

        .contact-orbit-two {
          width: 85px;
          height: 85px;
          right: -22px;
          top: -22px;
        }

        .contact-details-section {
          padding: 110px 0;
          background: #091a28;
        }

        .contact-section-heading {
          max-width: 650px;
          margin-bottom: 48px;
        }

        .contact-section-heading h2,
        .contact-form-intro h2,
        .contact-location-copy h2 {
          font-size: clamp(35px, 4vw, 49px);
          margin: 0 0 18px;
        }

        .contact-section-heading > p,
        .contact-location-copy > p {
          color: var(--contact-muted);
          line-height: 1.9;
          font-size: 14px;
          max-width: 570px;
        }

        .contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .contact-info-card {
          padding: 30px;
          border-radius: 13px;
          border: 1px solid rgba(255,255,255,.09);
          background: linear-gradient(145deg, #102638, #0b1d2b);
          transition: .3s ease;
        }

        .contact-info-card:hover {
          transform: translateY(-7px);
          border-color: rgba(67,229,220,.45);
          box-shadow: 0 20px 50px rgba(0,0,0,.2);
        }

        .contact-info-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: rgba(67,229,220,.1);
          color: var(--contact-cyan);
          margin-bottom: 23px;
        }

        .contact-info-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 20px;
          margin: 0 0 9px;
        }

        .contact-info-card p {
          color: var(--contact-muted);
          font-size: 12px;
          line-height: 1.7;
          min-height: 40px;
          margin: 0 0 17px;
        }

        .contact-info-card > strong {
          display: block;
          font-size: 17px;
          margin-bottom: 22px;
          color: white;
        }

        .contact-info-card > a {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--contact-cyan);
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
        }

        .contact-info-card > a:hover {
          gap: 14px;
        }

        .contact-form-section {
          padding: 115px 0;
          background:
            radial-gradient(ellipse at 10% 60%, rgba(40,170,172,.08), transparent 40%),
            #071522;
        }

        .contact-form-layout {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 75px;
          align-items: start;
        }

        .contact-form-intro {
          padding-top: 25px;
        }

        .contact-form-intro > p {
          color: var(--contact-muted);
          font-size: 14px;
          line-height: 1.9;
          max-width: 430px;
        }

        .contact-form-benefits {
          display: grid;
          gap: 18px;
          margin: 35px 0;
        }

        .contact-form-benefits > div {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .contact-form-benefits > div > span {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: var(--contact-cyan);
          background: rgba(67,229,220,.1);
        }

        .contact-form-benefits p {
          margin: 0;
          color: #c3d0d9;
          font-size: 13px;
        }

        .contact-direct-box {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 19px;
          max-width: 320px;
          border: 1px solid rgba(255,255,255,.1);
          background: rgba(255,255,255,.035);
          border-radius: 11px;
        }

        .contact-direct-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          color: var(--contact-cyan);
          background: rgba(67,229,220,.1);
          border-radius: 9px;
        }

        .contact-direct-box span,
        .contact-direct-box a {
          display: block;
        }

        .contact-direct-box span {
          color: var(--contact-muted);
          font-size: 11px;
          margin-bottom: 5px;
        }

        .contact-direct-box a {
          color: white;
          font-weight: 800;
          font-size: 16px;
          text-decoration: none;
        }

        .contact-form-card {
          padding: 38px;
          border-radius: 17px;
          border: 1px solid rgba(255,255,255,.11);
          background: linear-gradient(145deg, #102637, #0b1c29);
          box-shadow: 0 30px 75px rgba(0,0,0,.22);
        }

        .contact-form-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
        }

        .contact-form-heading > div:first-child > span {
          color: var(--contact-cyan);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .contact-form-heading h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 25px;
          margin: 8px 0 0;
        }

        .contact-form-heading-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          color: var(--contact-cyan);
          background: rgba(67,229,220,.1);
        }

        .contact-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
        }

        .contact-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-bottom: 20px;
        }

        .contact-field label {
          color: #e6edf2;
          font-size: 12px;
          font-weight: 700;
        }

        .contact-field label span {
          color: #8fa2b1;
          font-weight: 400;
        }

        .contact-field input,
        .contact-field select,
        .contact-field textarea {
          width: 100%;
          min-height: 51px;
          padding: 13px 15px;
          color: white;
          font-family: inherit;
          font-size: 12px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,.12);
          background: #091a27;
          outline: none;
          transition: .25s ease;
        }

        .contact-field input::placeholder,
        .contact-field textarea::placeholder {
          color: #728696;
        }

        .contact-field select {
          color-scheme: dark;
        }

        .contact-field input:focus,
        .contact-field select:focus,
        .contact-field textarea:focus {
          border-color: var(--contact-cyan);
          box-shadow: 0 0 0 3px rgba(67,229,220,.08);
        }

        .contact-field textarea {
          resize: vertical;
          min-height: 125px;
        }

        .contact-submit-btn {
          width: 100%;
          min-height: 55px;
          border: none;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          color: #061b22;
          background: var(--contact-cyan);
          font-family: inherit;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: .3s ease;
        }

        .contact-submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(67,229,220,.2);
        }

        .contact-form-disclaimer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          margin-top: 17px;
          color: #8fa3b1;
          font-size: 10px;
        }

        .contact-form-disclaimer svg {
          color: var(--contact-cyan);
        }

        .contact-services-section {
          padding: 100px 0;
          background: #091b29;
        }

        .contact-services-section .contact-section-heading {
          margin-bottom: 35px;
        }

        .contact-services-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 13px;
        }

        .contact-service-item {
          min-height: 145px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          padding: 20px;
          text-decoration: none;
          color: white;
          background: #102637;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 11px;
          transition: .3s ease;
        }

        .contact-service-item:hover {
          transform: translateY(-6px);
          border-color: rgba(67,229,220,.45);
          background: #133044;
        }

        .contact-service-icon {
          color: var(--contact-cyan);
        }

        .contact-service-item > span {
          font-size: 12px;
          font-weight: 800;
          line-height: 1.5;
        }

        .contact-service-item > svg {
          color: var(--contact-cyan);
          align-self: flex-end;
        }

        .contact-location-section {
          padding: 110px 0;
          background: #071522;
        }

        .contact-location-layout {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          align-items: center;
          gap: 65px;
        }

        .contact-city-list {
          display: grid;
          gap: 13px;
          margin: 30px 0;
        }

        .contact-city-list > div {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 17px;
          border-radius: 8px;
          background: rgba(255,255,255,.045);
          border: 1px solid rgba(255,255,255,.07);
          color: #dbe5eb;
          font-size: 13px;
        }

        .contact-city-list > div > svg:first-child,
        .contact-city-list > div > svg:last-child {
          color: var(--contact-cyan);
        }

        .contact-city-list > div > svg:last-child {
          margin-left: auto;
        }

        .contact-map-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--contact-cyan);
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
        }

        .contact-map-frame {
          position: relative;
          height: 410px;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,.14);
          background: #102637;
          box-shadow: 0 25px 60px rgba(0,0,0,.3);
        }

        .contact-map-frame iframe {
          width: 100%;
          height: 100%;
          border: 0;
          filter: grayscale(1) invert(.88) contrast(.85) hue-rotate(155deg);
        }

        .contact-map-caption {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 10px;
          background: rgba(7,21,34,.92);
          backdrop-filter: blur(15px);
        }

        .contact-map-pin {
          width: 41px;
          height: 41px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          color: #061b22;
          background: var(--contact-cyan);
        }

        .contact-map-caption strong,
        .contact-map-caption span {
          display: block;
        }

        .contact-map-caption strong {
          font-size: 13px;
          margin-bottom: 4px;
        }

        .contact-map-caption span {
          color: #a2b3bf;
          font-size: 10px;
        }

        .contact-bottom-cta {
          padding: 60px 0;
          background: linear-gradient(110deg, #103341, #0c2636);
          border-top: 1px solid rgba(67,229,220,.15);
        }

        .contact-bottom-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .contact-bottom-content > div > span {
          color: var(--contact-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-bottom-content h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(22px, 3vw, 34px);
          margin: 10px 0;
        }

        .contact-bottom-content p {
          color: #a8bac5;
          font-size: 13px;
          margin: 0;
        }

        .contact-bottom-content > a {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 17px 22px;
          border-radius: 8px;
          background: var(--contact-cyan);
          color: #061b22;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .contact-bottom-content > a:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(67,229,220,.2);
        }

        @media (max-width: 950px) {
          .contact-hero-content {
            gap: 35px;
          }

          .contact-visual-frame {
            height: 370px;
          }

          .contact-form-layout,
          .contact-location-layout {
            gap: 35px;
          }

          .contact-services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 700px) {
          .contact-container {
            width: min(100% - 36px, 540px);
          }

          .contact-hero {
            padding: 75px 0 65px;
          }

          .contact-hero-content {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .contact-hero-copy h1 {
            font-size: clamp(40px, 10vw, 55px);
            letter-spacing: -1.8px;
          }

          .contact-hero-copy > p {
            font-size: 14px;
          }

          .contact-hero-actions {
            align-items: stretch;
          }

          .contact-primary-btn,
          .contact-secondary-btn {
            flex: 1 1 100%;
          }

          .contact-hero-visual {
            padding: 5px;
          }

          .contact-visual-frame {
            height: 320px;
          }

          .contact-floating-card {
            left: 8px;
            top: 17px;
            padding: 12px;
          }

          .contact-visual-label strong {
            font-size: 20px;
          }

          .contact-details-section,
          .contact-form-section,
          .contact-services-section,
          .contact-location-section {
            padding: 75px 0;
          }

          .contact-section-heading h2,
          .contact-form-intro h2,
          .contact-location-copy h2 {
            font-size: 37px;
            letter-spacing: -1.5px;
          }

          .contact-cards-grid {
            grid-template-columns: 1fr;
          }

          .contact-info-card {
            padding: 25px;
          }

          .contact-info-card p {
            min-height: auto;
          }

          .contact-form-layout,
          .contact-location-layout {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .contact-form-intro {
            padding-top: 0;
          }

          .contact-form-card {
            padding: 24px 18px;
          }

          .contact-input-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .contact-services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .contact-service-item {
            min-height: 125px;
            padding: 16px;
          }

          .contact-map-frame {
            height: 340px;
          }

          .contact-bottom-content {
            align-items: flex-start;
            flex-direction: column;
          }

          .contact-bottom-content > a {
            width: 100%;
          }
        }

        @media (max-width: 380px) {
          .contact-services-grid {
            grid-template-columns: 1fr;
          }

          .contact-hero-copy h1 {
            font-size: 37px;
          }
        }
      `}</style>
    </main>
  );
}
