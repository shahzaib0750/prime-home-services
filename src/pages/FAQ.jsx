
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  Wrench,
  MapPin,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
  Phone,
  Clock,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const WHATSAPP_NUMBER = "923125086994";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const faqGroups = [
  {
    title: "General Questions",
    icon: HelpCircle,
    questions: [
      {
        question: "What is Prime Home Services?",
        answer:
          "Prime Home Services provides home service assistance for customers in Islamabad and Rawalpindi. Our listed services include plumbing, electrical work, washing machine repair, AC repair, and home cleaning.",
      },
      {
        question: "Which areas do you serve?",
        answer:
          "We serve customers in Islamabad and Rawalpindi. Contact us with your sector, neighbourhood, or location so we can discuss service availability for your area.",
      },
      {
        question: "How can I contact Prime Home Services?",
        answer:
          "You can contact us through WhatsApp or by phone at 0312 5086994. You can also use the contact form on our website to share your service requirements.",
      },
      {
        question: "What services do you provide?",
        answer:
          "Our services include plumbing, electrical work, washing machine repair, AC repair, and home cleaning. Visit the individual service pages to learn more about each category.",
      },
    ],
  },
  {
    title: "Bookings & Appointments",
    icon: CalendarCheck,
    questions: [
      {
        question: "How do I book a service?",
        answer:
          "Contact us on WhatsApp at 0312 5086994. Share your name, location, required service, and a brief description of the issue. We can then discuss the next steps with you.",
      },
      {
        question: "What information should I provide when booking?",
        answer:
          "Please share your name, phone number, city, area or sector, the service you need, and a short description of the problem. For repair requests, describing the appliance or issue can also help.",
      },
      {
        question: "Can I request a specific appointment time?",
        answer:
          "Yes, you can mention your preferred date and time when contacting us. Appointment availability will need to be confirmed with our team.",
      },
      {
        question: "Can I change or cancel my request?",
        answer:
          "If you need to change or cancel a request, contact us on WhatsApp or by phone as soon as possible so we can discuss the update.",
      },
    ],
  },
  {
    title: "Pricing & Payments",
    icon: CreditCard,
    questions: [
      {
        question: "How much do your services cost?",
        answer:
          "Pricing depends on the service, nature of the work, location, and requirements. Contact us with the details of your request so the applicable charges can be discussed before proceeding.",
      },
      {
        question: "Can I get a price estimate before booking?",
        answer:
          "You can request an estimate by sharing details about the required service. Some repair jobs may need an inspection before an accurate price can be confirmed.",
      },
      {
        question: "Are there any additional charges?",
        answer:
          "Any applicable additional charges should be discussed and confirmed before work proceeds. You can ask for a breakdown of the expected cost when making your enquiry.",
      },
    ],
  },
  {
    title: "Repairs & Home Services",
    icon: Wrench,
    questions: [
      {
        question: "Do you provide plumbing services?",
        answer:
          "Yes. Our plumbing service page covers common home plumbing requirements. Contact us with details of your issue to discuss the work you need.",
      },
      {
        question: "Can I request electrical repair?",
        answer:
          "Yes. Electrical services are among our listed service categories. Share the electrical issue and your location with us so we can discuss your request.",
      },
      {
        question: "Do you repair automatic washing machines?",
        answer:
          "We list washing machine repair as one of our services. When contacting us, mention your machine type, brand if known, and the problem you are experiencing.",
      },
      {
        question: "Do you provide AC repair services?",
        answer:
          "Yes. AC repair is one of our listed services. Share the AC issue, your location, and any relevant details when contacting us.",
      },
      {
        question: "Can I book home cleaning?",
        answer:
          "Yes. Home cleaning is available as a service category. Contact us with your location and cleaning requirements to discuss the available arrangements.",
      },
    ],
  },
];

const serviceLinks = [
  { name: "Plumbing", path: "/services/plumbing" },
  { name: "Electrical", path: "/services/electrical" },
  { name: "Washing Machine Repair", path: "/services/washing-machine-repair" },
  { name: "AC Repair", path: "/services/ac-repair" },
  { name: "Home Cleaning", path: "/services/home-cleaning" },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className={`faq-item ${isOpen ? "faq-item-open" : ""}`}>
      <button
        type="button"
        className="faq-question"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <span className="faq-toggle">
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer-wrapper"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <div className="faq-answer">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("General Questions");
  const [openQuestion, setOpenQuestion] = useState("What is Prime Home Services?");

  const currentGroup = faqGroups.find(
    (group) => group.title === activeCategory
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-hero-grid" />
        <div className="faq-hero-glow" />

        <div className="faq-container faq-hero-content">
          <motion.div
            className="faq-hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="faq-eyebrow">
              <span />
              ANSWERS & INFORMATION
            </div>

            <h1>
              Questions?
              <br />
              We've Got <span>Answers.</span>
            </h1>

            <p>
              Find helpful information about our home services,
              bookings, pricing, and service areas. Can't find
              what you're looking for? We're just a message away.
            </p>

            <a href="#faq-questions" className="faq-hero-btn">
              Explore FAQs
              <ArrowRight size={18} />
            </a>

            <div className="faq-hero-meta">
              <span><HelpCircle size={16} /> Helpful information</span>
              <span><MapPin size={16} /> Islamabad & Rawalpindi</span>
            </div>
          </motion.div>

          <motion.div
            className="faq-hero-visual"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="faq-visual-orbit faq-orbit-one" />
            <div className="faq-visual-orbit faq-orbit-two" />

            <div className="faq-visual-card">
              <div className="faq-visual-icon">
                <HelpCircle size={42} />
              </div>

              <span>PRIME HOME SERVICES</span>
              <h3>Need a little clarity?</h3>
              <p>
                Get answers to common questions before requesting
                your home service.
              </p>

              <div className="faq-visual-line">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="faq-visual-bottom">
                <MessageCircle size={17} />
                <span>We're here to help.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="faq-main-section" id="faq-questions">
        <div className="faq-container">
          <div className="faq-section-heading">
            <div className="faq-eyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </div>

            <h2>
              Everything You Need
              <br />
              to <span>Know.</span>
            </h2>

            <p>
              Browse the topics below to find answers about our
              services and how to get started.
            </p>
          </div>

          <div className="faq-layout">
            <aside className="faq-sidebar">
              <h3>Browse Topics</h3>

              <div className="faq-category-list">
                {faqGroups.map((group) => {
                  const Icon = group.icon;
                  const isActive = activeCategory === group.title;

                  return (
                    <button
                      type="button"
                      key={group.title}
                      className={`faq-category-btn ${isActive ? "active" : ""}`}
                      onClick={() => handleCategoryChange(group.title)}
                    >
                      <Icon size={18} />
                      <span>{group.title}</span>
                      <ChevronRight size={16} />
                    </button>
                  );
                })}
              </div>

              <div className="faq-sidebar-help">
                <div className="faq-sidebar-help-icon">
                  <MessageCircle size={21} />
                </div>
                <h4>Still have questions?</h4>
                <p>Talk to us directly about your requirements.</p>
                <a
                  href={whatsappLink("Hello Prime Home Services, I have a question about your services.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask on WhatsApp
                  <ArrowRight size={15} />
                </a>
              </div>
            </aside>

            <div className="faq-questions-panel">
              <div className="faq-panel-heading">
                <div>
                  <span>EXPLORE TOPIC</span>
                  <h3>{currentGroup.title}</h3>
                </div>

                <div className="faq-question-count">
                  {currentGroup.questions.length} Questions
                </div>
              </div>

              <div className="faq-questions-list">
                {currentGroup.questions.map((item, index) => (
                  <motion.div
                    key={item.question}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.05 }}
                  >
                    <FAQItem
                      question={item.question}
                      answer={item.answer}
                      isOpen={openQuestion === item.question}
                      onClick={() =>
                        setOpenQuestion(
                          openQuestion === item.question
                            ? null
                            : item.question
                        )
                      }
                    />
                  </motion.div>
                ))}
              </div>

              <div className="faq-panel-footer">
                <span>Didn't find your answer?</span>
                <a
                  href={whatsappLink("Hello Prime Home Services, I have a question that is not covered in your FAQs.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact our team <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-services-section">
        <div className="faq-container">
          <div className="faq-services-heading">
            <div>
              <div className="faq-eyebrow">
                <span />
                OUR SERVICES
              </div>
              <h2>
                Explore What We <span>Offer.</span>
              </h2>
              <p>Learn more about each of our home service categories.</p>
            </div>

            <a href="/contact" className="faq-all-services-link">
              Contact Us <ArrowRight size={17} />
            </a>
          </div>

          <div className="faq-service-links">
            {serviceLinks.map((service, index) => (
              <motion.a
                href={service.path}
                key={service.name}
                className="faq-service-link"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span className="faq-service-number">
                  0{index + 1}
                </span>
                <strong>{service.name}</strong>
                <ArrowRight size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-contact-cta">
        <div className="faq-cta-glow" />

        <div className="faq-container faq-cta-content">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="faq-cta-icon">
              <Sparkles size={25} />
            </div>

            <span>WE'RE ONE MESSAGE AWAY</span>
            <h2>
              Your Question Deserves
              <br />
              a <span>Clear Answer.</span>
            </h2>

            <p>
              Tell us what you need help with. Contact Prime Home
              Services directly and discuss your requirements.
            </p>

            <div className="faq-cta-actions">
              <a
                href={whatsappLink("Hello Prime Home Services, I have a question and would like some information.")}
                target="_blank"
                rel="noreferrer"
                className="faq-cta-primary"
              >
                <MessageCircle size={19} />
                Chat on WhatsApp
                <ArrowRight size={17} />
              </a>

              <a href="tel:03125086994" className="faq-cta-secondary">
                <Phone size={18} />
                0312 5086994
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .faq-page {
          --faq-bg: #071522;
          --faq-panel: #102637;
          --faq-cyan: #43e5dc;
          --faq-text: #f4f8fc;
          --faq-muted: #a0b0bd;
          background: var(--faq-bg);
          color: var(--faq-text);
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .faq-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .faq-hero {
          position: relative;
          min-height: 570px;
          display: flex;
          align-items: center;
          padding: 85px 0;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 75% 50%, rgba(39,176,178,.13), transparent 42%),
            linear-gradient(120deg, #071522, #0a1d2b 60%, #102d3a);
        }

        .faq-hero-grid {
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

        .faq-hero-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          right: 8%;
          top: 0;
          border-radius: 50%;
          background: rgba(67,229,220,.07);
          filter: blur(100px);
          pointer-events: none;
        }

        .faq-hero-content {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 70px;
        }

        .faq-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          color: var(--faq-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.4px;
          margin-bottom: 22px;
        }

        .faq-eyebrow > span {
          width: 27px;
          height: 2px;
          background: var(--faq-cyan);
          box-shadow: 0 0 12px rgba(67,229,220,.6);
        }

        .faq-hero-copy h1 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(43px, 5.5vw, 69px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -2.7px;
          margin: 0 0 24px;
        }

        .faq-hero-copy h1 span,
        .faq-section-heading h2 span,
        .faq-services-heading h2 span,
        .faq-cta-content h2 span {
          color: var(--faq-cyan);
        }

        .faq-hero-copy > p {
          max-width: 500px;
          color: #afbdc9;
          font-size: 15px;
          line-height: 1.9;
          margin: 0 0 29px;
        }

        .faq-hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          min-height: 52px;
          padding: 0 22px;
          border-radius: 8px;
          background: var(--faq-cyan);
          color: #061b22;
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
          transition: .3s ease;
        }

        .faq-hero-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(67,229,220,.22);
        }

        .faq-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 29px;
        }

        .faq-hero-meta span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #a5b6c1;
          font-size: 11px;
        }

        .faq-hero-meta svg {
          color: var(--faq-cyan);
        }

        .faq-hero-visual {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 390px;
        }

        .faq-visual-card {
          position: relative;
          z-index: 2;
          width: min(100%, 365px);
          padding: 39px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,.15);
          background: linear-gradient(145deg, rgba(22,53,69,.95), rgba(8,27,41,.96));
          box-shadow: 0 35px 85px rgba(0,0,0,.3);
          backdrop-filter: blur(20px);
        }

        .faq-visual-icon {
          width: 83px;
          height: 83px;
          display: grid;
          place-items: center;
          border-radius: 21px;
          color: var(--faq-cyan);
          background: rgba(67,229,220,.1);
          border: 1px solid rgba(67,229,220,.2);
          margin-bottom: 30px;
        }

        .faq-visual-card > span {
          color: var(--faq-cyan);
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .faq-visual-card h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 26px;
          margin: 13px 0;
        }

        .faq-visual-card > p {
          color: #a9bac5;
          font-size: 12px;
          line-height: 1.9;
        }

        .faq-visual-line {
          display: flex;
          gap: 7px;
          margin: 30px 0;
        }

        .faq-visual-line span {
          height: 4px;
          border-radius: 10px;
          background: var(--faq-cyan);
        }

        .faq-visual-line span:nth-child(1) { width: 50px; opacity: 1; }
        .faq-visual-line span:nth-child(2) { width: 30px; opacity: .7; }
        .faq-visual-line span:nth-child(3) { width: 20px; opacity: .5; }
        .faq-visual-line span:nth-child(4) { width: 15px; opacity: .3; }
        .faq-visual-line span:nth-child(5) { width: 10px; opacity: .2; }

        .faq-visual-bottom {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,.1);
          color: #c6d5dd;
          font-size: 12px;
        }

        .faq-visual-bottom svg {
          color: var(--faq-cyan);
        }

        .faq-visual-orbit {
          position: absolute;
          border: 1px solid rgba(67,229,220,.13);
          border-radius: 50%;
        }

        .faq-orbit-one {
          width: 440px;
          height: 440px;
        }

        .faq-orbit-two {
          width: 350px;
          height: 350px;
        }

        .faq-main-section {
          padding: 110px 0;
          background: #091a28;
        }

        .faq-section-heading {
          max-width: 660px;
          margin-bottom: 50px;
        }

        .faq-section-heading h2,
        .faq-services-heading h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(35px, 4vw, 49px);
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1.15;
          margin: 0 0 18px;
        }

        .faq-section-heading > p,
        .faq-services-heading > div > p {
          color: var(--faq-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .faq-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 28px;
          align-items: start;
        }

        .faq-sidebar {
          padding: 25px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 13px;
          background: #0d2130;
        }

        .faq-sidebar > h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 17px;
          margin: 0 0 20px;
        }

        .faq-category-list {
          display: grid;
          gap: 8px;
        }

        .faq-category-btn {
          width: 100%;
          min-height: 49px;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 12px;
          border: 1px solid transparent;
          border-radius: 7px;
          background: transparent;
          color: #a9bac5;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
          transition: .25s ease;
        }

        .faq-category-btn > svg:first-child {
          color: #8ea6b5;
        }

        .faq-category-btn > span {
          flex: 1;
        }

        .faq-category-btn > svg:last-child {
          opacity: 0;
        }

        .faq-category-btn:hover,
        .faq-category-btn.active {
          color: var(--faq-cyan);
          border-color: rgba(67,229,220,.2);
          background: rgba(67,229,220,.08);
        }

        .faq-category-btn.active > svg:first-child,
        .faq-category-btn.active > svg:last-child {
          color: var(--faq-cyan);
          opacity: 1;
        }

        .faq-sidebar-help {
          padding: 20px;
          margin-top: 28px;
          border-radius: 10px;
          border: 1px solid rgba(67,229,220,.17);
          background: rgba(67,229,220,.055);
        }

        .faq-sidebar-help-icon {
          color: var(--faq-cyan);
          margin-bottom: 13px;
        }

        .faq-sidebar-help h4 {
          font-size: 14px;
          margin: 0 0 8px;
        }

        .faq-sidebar-help p {
          color: #9eb1bd;
          font-size: 11px;
          line-height: 1.7;
          margin: 0 0 17px;
        }

        .faq-sidebar-help a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--faq-cyan);
          font-size: 11px;
          font-weight: 800;
          text-decoration: none;
        }

        .faq-questions-panel {
          padding: 30px;
          border-radius: 13px;
          border: 1px solid rgba(255,255,255,.09);
          background: #0d2130;
        }

        .faq-panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          padding-bottom: 25px;
          border-bottom: 1px solid rgba(255,255,255,.09);
          margin-bottom: 10px;
        }

        .faq-panel-heading > div:first-child > span {
          color: var(--faq-cyan);
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .faq-panel-heading h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 22px;
          margin: 7px 0 0;
        }

        .faq-question-count {
          padding: 8px 12px;
          border-radius: 30px;
          color: var(--faq-cyan);
          background: rgba(67,229,220,.09);
          font-size: 10px;
          font-weight: 800;
          white-space: nowrap;
        }

        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,.085);
        }

        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 21px 3px;
          border: 0;
          background: transparent;
          color: #eaf0f4;
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
          transition: .25s ease;
        }

        .faq-question:hover,
        .faq-item-open .faq-question {
          color: var(--faq-cyan);
        }

        .faq-toggle {
          flex-shrink: 0;
          width: 31px;
          height: 31px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          color: var(--faq-cyan);
          transition: .25s ease;
        }

        .faq-item-open .faq-toggle {
          border-color: var(--faq-cyan);
          background: rgba(67,229,220,.1);
        }

        .faq-answer-wrapper {
          overflow: hidden;
        }

        .faq-answer {
          padding: 0 45px 20px 3px;
        }

        .faq-answer p {
          color: #9fb2bf;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        .faq-panel-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 25px;
          margin-top: 10px;
        }

        .faq-panel-footer > span {
          color: #91a5b3;
          font-size: 11px;
        }

        .faq-panel-footer a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--faq-cyan);
          font-size: 11px;
          font-weight: 800;
          text-decoration: none;
        }

        .faq-services-section {
          padding: 100px 0;
          background: #071522;
        }

        .faq-services-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 40px;
        }

        .faq-services-heading h2 {
          font-size: clamp(32px, 4vw, 43px);
          margin-bottom: 12px;
        }

        .faq-services-heading > div > p {
          margin: 0;
        }

        .faq-all-services-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--faq-cyan);
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
        }

        .faq-service-links {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 13px;
        }

        .faq-service-link {
          min-height: 155px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-between;
          padding: 19px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
          background: #0e2231;
          color: white;
          text-decoration: none;
          transition: .3s ease;
        }

        .faq-service-link:hover {
          transform: translateY(-6px);
          border-color: rgba(67,229,220,.4);
          background: #123044;
        }

        .faq-service-number {
          color: var(--faq-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .faq-service-link strong {
          font-size: 12px;
          line-height: 1.6;
        }

        .faq-service-link > svg {
          color: var(--faq-cyan);
          align-self: flex-end;
        }

        .faq-contact-cta {
          position: relative;
          padding: 95px 0;
          overflow: hidden;
          background: linear-gradient(110deg, #103341, #0c2636);
          border-top: 1px solid rgba(67,229,220,.13);
        }

        .faq-cta-glow {
          position: absolute;
          width: 400px;
          height: 400px;
          right: 12%;
          top: -200px;
          border-radius: 50%;
          background: rgba(67,229,220,.1);
          filter: blur(90px);
          pointer-events: none;
        }

        .faq-cta-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .faq-cta-icon {
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          margin: 0 auto 20px;
          border-radius: 15px;
          color: var(--faq-cyan);
          background: rgba(67,229,220,.1);
          border: 1px solid rgba(67,229,220,.2);
        }

        .faq-cta-content > div > span {
          color: var(--faq-cyan);
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .faq-cta-content h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(34px, 4.5vw, 52px);
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1.2;
          margin: 16px 0;
        }

        .faq-cta-content > div > p {
          max-width: 530px;
          margin: 0 auto;
          color: #adc0ca;
          font-size: 13px;
          line-height: 1.9;
        }

        .faq-cta-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 30px;
        }

        .faq-cta-primary,
        .faq-cta-secondary {
          min-height: 52px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 21px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .faq-cta-primary {
          background: var(--faq-cyan);
          color: #061b22;
        }

        .faq-cta-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(67,229,220,.2);
        }

        .faq-cta-secondary {
          color: white;
          border: 1px solid rgba(255,255,255,.2);
          background: rgba(255,255,255,.04);
        }

        .faq-cta-secondary:hover {
          color: var(--faq-cyan);
          border-color: var(--faq-cyan);
        }

        @media (max-width: 950px) {
          .faq-hero-content {
            gap: 35px;
          }

          .faq-layout {
            grid-template-columns: 245px 1fr;
            gap: 17px;
          }

          .faq-sidebar {
            padding: 18px;
          }

          .faq-questions-panel {
            padding: 22px;
          }

          .faq-service-links {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 700px) {
          .faq-container {
            width: min(100% - 36px, 540px);
          }

          .faq-hero {
            padding: 75px 0 65px;
          }

          .faq-hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .faq-hero-copy h1 {
            font-size: clamp(42px, 10vw, 56px);
            letter-spacing: -1.8px;
          }

          .faq-hero-copy > p {
            font-size: 14px;
          }

          .faq-hero-meta {
            gap: 13px;
          }

          .faq-hero-visual {
            min-height: 365px;
          }

          .faq-visual-card {
            padding: 29px;
          }

          .faq-orbit-one {
            width: 360px;
            height: 360px;
          }

          .faq-orbit-two {
            width: 290px;
            height: 290px;
          }

          .faq-main-section,
          .faq-services-section {
            padding: 75px 0;
          }

          .faq-section-heading h2 {
            font-size: 37px;
            letter-spacing: -1.5px;
          }

          .faq-layout {
            grid-template-columns: 1fr;
          }

          .faq-category-list {
            grid-template-columns: repeat(2, 1fr);
          }

          .faq-category-btn {
            min-height: 55px;
            padding: 8px;
            gap: 7px;
            font-size: 10px;
          }

          .faq-category-btn > svg:last-child {
            display: none;
          }

          .faq-sidebar-help {
            margin-top: 20px;
          }

          .faq-questions-panel {
            padding: 20px 16px;
          }

          .faq-panel-heading h3 {
            font-size: 18px;
          }

          .faq-question {
            font-size: 12px;
            gap: 12px;
            padding: 18px 2px;
          }

          .faq-answer {
            padding-right: 25px;
          }

          .faq-services-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .faq-services-heading h2 {
            font-size: 34px;
          }

          .faq-service-links {
            grid-template-columns: repeat(2, 1fr);
          }

          .faq-service-link {
            min-height: 130px;
            padding: 15px;
          }

          .faq-contact-cta {
            padding: 75px 0;
          }

          .faq-cta-content h2 {
            font-size: 36px;
            letter-spacing: -1.5px;
          }

          .faq-cta-actions {
            flex-direction: column;
          }

          .faq-cta-primary,
          .faq-cta-secondary {
            width: 100%;
          }
        }

        @media (max-width: 380px) {
          .faq-category-list {
            grid-template-columns: 1fr;
          }

          .faq-service-links {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}
