
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MessageCircle,
  ArrowRight,
  Heart,
  Users,
  Send,
  ShieldCheck,
  MapPin,
  Wrench,
  Zap,
  WashingMachine,
  Snowflake,
  Sparkles,
  Quote,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const services = [
  "Plumbing",
  "Electrical",
  "Washing Machine Repair",
  "AC Repair",
  "Home Cleaning",
];

const serviceLinks = [
  { name: "Plumbing", path: "/services/plumbing", icon: Wrench },
  { name: "Electrical", path: "/services/electrical", icon: Zap },
  {
    name: "Washing Machine Repair",
    path: "/services/washing-machine-repair",
    icon: WashingMachine,
  },
  { name: "AC Repair", path: "/services/ac-repair", icon: Snowflake },
  { name: "Home Cleaning", path: "/services/home-cleaning", icon: Sparkles },
];

export default function Reviews() {
  const [form, setForm] = useState({
    name: "",
    city: "Islamabad",
    service: "Plumbing",
    rating: "5",
    feedback: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello Prime Home Services,

I would like to share feedback about your service.

Name: ${form.name}
City: ${form.city}
Service: ${form.service}
Rating: ${form.rating}/5 Stars

My Feedback:
${form.feedback}

Please let me know if you need any further details.`;

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <main className="reviews-page">
      <section className="reviews-hero">
        <div className="reviews-hero-grid" />
        <div className="reviews-hero-glow" />

        <div className="reviews-container reviews-hero-content">
          <motion.div
            className="reviews-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="reviews-eyebrow">
              <span />
              CUSTOMER FEEDBACK
            </div>

            <h1>
              Your Experience.
              <br />
              Our <span>Motivation.</span>
            </h1>

            <p>
              Every service request is an opportunity to do better.
              We value your feedback and want to hear about your
              experience with Prime Home Services.
            </p>

            <div className="reviews-hero-actions">
              <a href="#share-feedback" className="reviews-primary-btn">
                <Star size={18} />
                Share Your Feedback
                <ArrowRight size={17} />
              </a>

              <a
                href={whatsappLink("Hello Prime Home Services, I would like to share my feedback.")}
                target="_blank"
                rel="noreferrer"
                className="reviews-secondary-btn"
              >
                <MessageCircle size={18} />
                Contact Us
              </a>
            </div>

            <div className="reviews-hero-location">
              <MapPin size={16} />
              <span>Islamabad & Rawalpindi, Pakistan</span>
            </div>
          </motion.div>

          <motion.div
            className="reviews-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="reviews-visual-orbit reviews-orbit-one" />
            <div className="reviews-visual-orbit reviews-orbit-two" />

            <div className="reviews-visual-card">
              <div className="reviews-quote-icon">
                <Quote size={34} />
              </div>

              <span>YOUR VOICE MATTERS</span>

              <h3>
                Help Us Make
                <br />
                Every Experience Better.
              </h3>

              <p>
                Your honest feedback helps us understand what
                we're doing well and where we can improve.
              </p>

              <div className="reviews-visual-divider" />

              <div className="reviews-visual-footer">
                <div className="reviews-visual-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} />
                  ))}
                </div>
                <span>Share your experience</span>
              </div>
            </div>

            <div className="reviews-floating-badge">
              <Heart size={20} />
              <div>
                <strong>Thank You</strong>
                <span>For your feedback</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="reviews-values-section">
        <div className="reviews-container">
          <div className="reviews-section-heading">
            <div className="reviews-eyebrow">
              <span />
              WHY YOUR FEEDBACK MATTERS
            </div>

            <h2>
              Better Service Starts
              <br />
              With <span>Your Voice.</span>
            </h2>

            <p>
              We believe customer feedback should be genuine,
              transparent, and useful.
            </p>
          </div>

          <div className="reviews-values-grid">
            <motion.div
              className="reviews-value-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="reviews-value-icon">
                <MessageCircle size={24} />
              </div>
              <h3>Honest Feedback</h3>
              <p>
                Tell us about your actual experience so we can
                understand your expectations.
              </p>
            </motion.div>

            <motion.div
              className="reviews-value-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
            >
              <div className="reviews-value-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>Continuous Improvement</h3>
              <p>
                Your suggestions help us identify opportunities
                to improve our service experience.
              </p>
            </motion.div>

            <motion.div
              className="reviews-value-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
            >
              <div className="reviews-value-icon">
                <Heart size={24} />
              </div>
              <h3>Customer First</h3>
              <p>
                We want to understand what matters most to
                customers across our service areas.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="reviews-feedback-section" id="share-feedback">
        <div className="reviews-container reviews-feedback-layout">
          <motion.div
            className="reviews-feedback-copy"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="reviews-eyebrow">
              <span />
              SHARE YOUR EXPERIENCE
            </div>

            <h2>
              We'd Love to
              <br />
              Hear <span>From You.</span>
            </h2>

            <p>
              Have you used one of our services? Share your
              experience and let us know how we did.
            </p>

            <div className="reviews-feedback-points">
              <div>
                <CheckCircle2 size={19} />
                <span>Tell us which service you used.</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Give an honest rating.</span>
              </div>
              <div>
                <CheckCircle2 size={19} />
                <span>Share suggestions or comments.</span>
              </div>
            </div>

            <div className="reviews-feedback-contact">
              <div className="reviews-contact-icon">
                <PhoneIcon />
              </div>
              <div>
                <span>Need assistance?</span>
                <a href="tel:03125086994">0312 5086994</a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="reviews-form-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="reviews-form-heading">
              <div>
                <span>YOUR FEEDBACK</span>
                <h3>Share Your Review</h3>
              </div>
              <div className="reviews-form-heading-icon">
                <Star size={23} />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="reviews-field">
                <label htmlFor="review-name">Your Name *</label>
                <input
                  id="review-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="reviews-input-row">
                <div className="reviews-field">
                  <label htmlFor="review-city">Your City *</label>
                  <select
                    id="review-city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  >
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                  </select>
                </div>

                <div className="reviews-field">
                  <label htmlFor="review-service">Service Used *</label>
                  <select
                    id="review-service"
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

              <div className="reviews-field">
                <label htmlFor="review-rating">Your Rating *</label>
                <select
                  id="review-rating"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  required
                >
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Very Good</option>
                  <option value="3">3 Stars - Good</option>
                  <option value="2">2 Stars - Needs Improvement</option>
                  <option value="1">1 Star - Poor</option>
                </select>

                <div className="reviews-rating-preview">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      fill={star <= Number(form.rating) ? "currentColor" : "none"}
                      className={
                        star <= Number(form.rating)
                          ? "reviews-star-active"
                          : "reviews-star-inactive"
                      }
                    />
                  ))}
                  <span>{form.rating} / 5</span>
                </div>
              </div>

              <div className="reviews-field">
                <label htmlFor="review-feedback">Your Feedback *</label>
                <textarea
                  id="review-feedback"
                  name="feedback"
                  rows="5"
                  placeholder="Tell us about your experience..."
                  value={form.feedback}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="reviews-submit-btn">
                <MessageCircle size={19} />
                Submit Feedback on WhatsApp
                <ArrowRight size={18} />
              </button>

              <div className="reviews-form-note">
                <ShieldCheck size={15} />
                <span>Your feedback opens in WhatsApp for you to send.</span>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="reviews-services-section">
        <div className="reviews-container">
          <div className="reviews-section-heading">
            <div className="reviews-eyebrow">
              <span />
              OUR HOME SERVICES
            </div>

            <h2>
              How Can We <span>Help You?</span>
            </h2>

            <p>
              Explore our service categories in Islamabad and Rawalpindi.
            </p>
          </div>

          <div className="reviews-service-grid">
            {serviceLinks.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.a
                  href={service.path}
                  className="reviews-service-card"
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="reviews-service-icon">
                    <Icon size={23} />
                  </div>
                  <strong>{service.name}</strong>
                  <ArrowRight size={17} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="reviews-bottom-cta">
        <div className="reviews-container reviews-bottom-content">
          <div>
            <span>THANK YOU FOR YOUR TIME</span>
            <h2>Your Feedback Makes a Difference.</h2>
            <p>
              Have a question or need a home service?
              Our team is ready to hear from you.
            </p>
          </div>

          <a
            href={whatsappLink("Hello Prime Home Services, I would like to enquire about your services.")}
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
        .reviews-page {
          --reviews-bg: #071522;
          --reviews-cyan: #43e5dc;
          --reviews-text: #f4f8fc;
          --reviews-muted: #a0b0bd;
          background: var(--reviews-bg);
          color: var(--reviews-text);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .reviews-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .reviews-hero {
          position: relative;
          min-height: 600px;
          display: flex;
          align-items: center;
          padding: 85px 0;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 75% 45%, rgba(39,176,178,.13), transparent 42%),
            linear-gradient(120deg, #071522, #0a1d2b 55%, #102d3a);
        }

        .reviews-hero-grid {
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

        .reviews-hero-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          right: 8%;
          top: 0;
          border-radius: 50%;
          background: rgba(67,229,220,.08);
          filter: blur(100px);
          pointer-events: none;
        }

        .reviews-hero-content {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 65px;
        }

        .reviews-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          color: var(--reviews-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.4px;
          margin-bottom: 22px;
        }

        .reviews-eyebrow > span {
          width: 27px;
          height: 2px;
          background: var(--reviews-cyan);
          box-shadow: 0 0 12px rgba(67,229,220,.6);
        }

        .reviews-hero-copy h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(43px, 5.5vw, 68px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -2.5px;
          margin: 0 0 24px;
        }

        .reviews-hero-copy h1 span,
        .reviews-section-heading h2 span,
        .reviews-feedback-copy h2 span {
          color: var(--reviews-cyan);
        }

        .reviews-hero-copy > p {
          max-width: 500px;
          color: #afbdc9;
          font-size: 15px;
          line-height: 1.9;
          margin: 0 0 30px;
        }

        .reviews-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
        }

        .reviews-primary-btn,
        .reviews-secondary-btn {
          min-height: 52px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 20px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .reviews-primary-btn {
          color: #061b22;
          background: var(--reviews-cyan);
        }

        .reviews-primary-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(67,229,220,.22);
        }

        .reviews-secondary-btn {
          color: white;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.04);
        }

        .reviews-secondary-btn:hover {
          color: var(--reviews-cyan);
          border-color: var(--reviews-cyan);
        }

        .reviews-hero-location {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #9eafbb;
          font-size: 11px;
          margin-top: 28px;
        }

        .reviews-hero-location svg {
          color: var(--reviews-cyan);
        }

        .reviews-hero-visual {
          position: relative;
          min-height: 400px;
          display: grid;
          place-items: center;
        }

        .reviews-visual-card {
          position: relative;
          z-index: 2;
          width: min(100%, 385px);
          padding: 38px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 19px;
          background: linear-gradient(145deg, rgba(22,53,69,.96), rgba(8,27,41,.97));
          box-shadow: 0 35px 85px rgba(0,0,0,.3);
          backdrop-filter: blur(18px);
        }

        .reviews-quote-icon {
          color: var(--reviews-cyan);
          margin-bottom: 25px;
        }

        .reviews-visual-card > span {
          color: var(--reviews-cyan);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .reviews-visual-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 27px;
          line-height: 1.3;
          margin: 13px 0;
        }

        .reviews-visual-card > p {
          color: #aabcc7;
          font-size: 12px;
          line-height: 1.9;
        }

        .reviews-visual-divider {
          height: 1px;
          background: rgba(255,255,255,.12);
          margin: 26px 0 19px;
        }

        .reviews-visual-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .reviews-visual-stars {
          display: flex;
          gap: 4px;
          color: #f5bd55;
        }

        .reviews-visual-footer > span {
          color: #b2c1ca;
          font-size: 10px;
        }

        .reviews-floating-badge {
          position: absolute;
          z-index: 3;
          right: -12px;
          bottom: 30px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 18px;
          border-radius: 11px;
          border: 1px solid rgba(255,255,255,.16);
          background: rgba(9,29,42,.93);
          backdrop-filter: blur(15px);
          box-shadow: 0 15px 40px rgba(0,0,0,.25);
          color: var(--reviews-cyan);
        }

        .reviews-floating-badge strong,
        .reviews-floating-badge span {
          display: block;
        }

        .reviews-floating-badge strong {
          color: white;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .reviews-floating-badge span {
          color: #9fb1bd;
          font-size: 10px;
        }

        .reviews-visual-orbit {
          position: absolute;
          border: 1px solid rgba(67,229,220,.14);
          border-radius: 50%;
        }

        .reviews-orbit-one {
          width: 440px;
          height: 440px;
        }

        .reviews-orbit-two {
          width: 350px;
          height: 350px;
        }

        .reviews-values-section {
          padding: 105px 0;
          background: #091a28;
        }

        .reviews-section-heading {
          max-width: 650px;
          margin-bottom: 45px;
        }

        .reviews-section-heading h2,
        .reviews-feedback-copy h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(35px, 4vw, 48px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -2px;
          margin: 0 0 17px;
        }

        .reviews-section-heading > p {
          color: var(--reviews-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .reviews-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .reviews-value-card {
          padding: 29px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 12px;
          background: linear-gradient(145deg, #102637, #0b1d2b);
          transition: .3s ease;
        }

        .reviews-value-card:hover {
          transform: translateY(-6px);
          border-color: rgba(67,229,220,.4);
        }

        .reviews-value-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          color: var(--reviews-cyan);
          background: rgba(67,229,220,.1);
          border-radius: 12px;
          margin-bottom: 22px;
        }

        .reviews-value-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 17px;
          margin: 0 0 12px;
        }

        .reviews-value-card p {
          color: #9fb1bd;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        .reviews-feedback-section {
          padding: 110px 0;
          background:
            radial-gradient(ellipse at 10% 60%, rgba(40,170,172,.08), transparent 40%),
            #071522;
        }

        .reviews-feedback-layout {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          align-items: start;
          gap: 75px;
        }

        .reviews-feedback-copy {
          padding-top: 20px;
        }

        .reviews-feedback-copy > p {
          color: var(--reviews-muted);
          font-size: 14px;
          line-height: 1.9;
          max-width: 420px;
        }

        .reviews-feedback-points {
          display: grid;
          gap: 17px;
          margin: 32px 0;
        }

        .reviews-feedback-points > div {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #c1d0d8;
          font-size: 12px;
        }

        .reviews-feedback-points svg {
          color: var(--reviews-cyan);
        }

        .reviews-feedback-contact {
          display: flex;
          align-items: center;
          gap: 13px;
          max-width: 300px;
          padding: 17px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,.1);
          background: rgba(255,255,255,.035);
        }

        .reviews-contact-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          color: var(--reviews-cyan);
          background: rgba(67,229,220,.1);
        }

        .reviews-feedback-contact span,
        .reviews-feedback-contact a {
          display: block;
        }

        .reviews-feedback-contact span {
          color: #9eafbb;
          font-size: 10px;
          margin-bottom: 5px;
        }

        .reviews-feedback-contact a {
          color: white;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
        }

        .reviews-form-card {
          padding: 36px;
          border: 1px solid rgba(255,255,255,.11);
          border-radius: 16px;
          background: linear-gradient(145deg, #102637, #0b1c29);
          box-shadow: 0 30px 75px rgba(0,0,0,.22);
        }

        .reviews-form-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 30px;
        }

        .reviews-form-heading > div:first-child > span {
          color: var(--reviews-cyan);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .reviews-form-heading h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 24px;
          margin: 8px 0 0;
        }

        .reviews-form-heading-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          color: var(--reviews-cyan);
          background: rgba(67,229,220,.1);
        }

        .reviews-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-bottom: 19px;
        }

        .reviews-field label {
          color: #e6edf2;
          font-size: 12px;
          font-weight: 700;
        }

        .reviews-field input,
        .reviews-field select,
        .reviews-field textarea {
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

        .reviews-field input::placeholder,
        .reviews-field textarea::placeholder {
          color: #728696;
        }

        .reviews-field select {
          color-scheme: dark;
        }

        .reviews-field input:focus,
        .reviews-field select:focus,
        .reviews-field textarea:focus {
          border-color: var(--reviews-cyan);
          box-shadow: 0 0 0 3px rgba(67,229,220,.08);
        }

        .reviews-field textarea {
          min-height: 125px;
          resize: vertical;
        }

        .reviews-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .reviews-rating-preview {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 5px;
        }

        .reviews-star-active {
          color: #f5bd55;
        }

        .reviews-star-inactive {
          color: #647785;
        }

        .reviews-rating-preview > span {
          color: #a5b6c1;
          font-size: 11px;
          margin-left: 8px;
        }

        .reviews-submit-btn {
          width: 100%;
          min-height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: none;
          border-radius: 8px;
          background: var(--reviews-cyan);
          color: #061b22;
          font-family: inherit;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: .3s ease;
        }

        .reviews-submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(67,229,220,.2);
        }

        .reviews-form-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 16px;
          color: #8fa3b1;
          font-size: 10px;
        }

        .reviews-form-note svg {
          color: var(--reviews-cyan);
        }

        .reviews-services-section {
          padding: 100px 0;
          background: #091a28;
        }

        .reviews-service-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
        }

        .reviews-service-card {
          min-height: 150px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          padding: 20px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
          background: #102637;
          color: white;
          text-decoration: none;
          transition: .3s ease;
        }

        .reviews-service-card:hover {
          transform: translateY(-6px);
          border-color: rgba(67,229,220,.4);
          background: #133044;
        }

        .reviews-service-icon {
          color: var(--reviews-cyan);
        }

        .reviews-service-card strong {
          font-size: 12px;
          line-height: 1.6;
        }

        .reviews-service-card > svg {
          color: var(--reviews-cyan);
          align-self: flex-end;
        }

        .reviews-bottom-cta {
          padding: 60px 0;
          background: linear-gradient(110deg, #103341, #0c2636);
          border-top: 1px solid rgba(67,229,220,.15);
        }

        .reviews-bottom-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .reviews-bottom-content > div > span {
          color: var(--reviews-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .reviews-bottom-content h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(23px, 3vw, 34px);
          margin: 10px 0;
        }

        .reviews-bottom-content p {
          color: #a8bac5;
          font-size: 13px;
          margin: 0;
        }

        .reviews-bottom-content > a {
          flex-shrink: 0;
          min-height: 52px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 21px;
          border-radius: 8px;
          background: var(--reviews-cyan);
          color: #061b22;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .reviews-bottom-content > a:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(67,229,220,.2);
        }

        @media (max-width: 950px) {
          .reviews-hero-content {
            gap: 35px;
          }

          .reviews-feedback-layout {
            gap: 35px;
          }

          .reviews-service-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 700px) {
          .reviews-container {
            width: min(100% - 36px, 540px);
          }

          .reviews-hero {
            padding: 75px 0 65px;
          }

          .reviews-hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .reviews-hero-copy h1 {
            font-size: clamp(42px, 10vw, 55px);
            letter-spacing: -1.7px;
          }

          .reviews-hero-copy > p {
            font-size: 14px;
          }

          .reviews-hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .reviews-primary-btn,
          .reviews-secondary-btn {
            width: 100%;
          }

          .reviews-hero-visual {
            min-height: 370px;
          }

          .reviews-visual-card {
            padding: 29px;
          }

          .reviews-floating-badge {
            right: -4px;
            bottom: 12px;
          }

          .reviews-orbit-one {
            width: 350px;
            height: 350px;
          }

          .reviews-orbit-two {
            width: 290px;
            height: 290px;
          }

          .reviews-values-section,
          .reviews-feedback-section,
          .reviews-services-section {
            padding: 75px 0;
          }

          .reviews-section-heading h2,
          .reviews-feedback-copy h2 {
            font-size: 36px;
            letter-spacing: -1.5px;
          }

          .reviews-values-grid {
            grid-template-columns: 1fr;
          }

          .reviews-feedback-layout {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .reviews-form-card {
            padding: 24px 18px;
          }

          .reviews-input-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .reviews-service-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .reviews-service-card {
            min-height: 125px;
            padding: 15px;
          }

          .reviews-bottom-content {
            align-items: flex-start;
            flex-direction: column;
          }

          .reviews-bottom-content > a {
            width: 100%;
          }
        }

        @media (max-width: 380px) {
          .reviews-service-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

function PhoneIcon() {
  return <MessageCircle size={20} />;
}
