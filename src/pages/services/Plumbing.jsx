
import { motion } from 'framer-motion'
import {
  Droplets,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  Wrench,
  ShowerHead,
  Pipette,
  Waves,
  ShieldCheck,
  MapPin,
  Clock,
  CircleHelp
} from 'lucide-react'

const phone = '923125086994'

const whatsapp = (message) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

const services = [
  {
    icon: Droplets,
    title: 'Water Leakage',
    description: 'Assistance with leaking pipes, water connections and household plumbing leaks.'
  },
  {
    icon: Pipette,
    title: 'Pipe Installation',
    description: 'Installation and replacement of household water pipes and plumbing connections.'
  },
  {
    icon: ShowerHead,
    title: 'Tap & Faucet Repair',
    description: 'Help with dripping taps, faulty faucets and water flow problems.'
  },
  {
    icon: Waves,
    title: 'Drainage Problems',
    description: 'Support for blocked drains, slow drainage and related plumbing issues.'
  },
  {
    icon: Wrench,
    title: 'Bathroom Plumbing',
    description: 'Plumbing assistance for bathroom fittings, showers and water connections.'
  },
  {
    icon: ShieldCheck,
    title: 'General Plumbing',
    description: 'Help with common plumbing maintenance and household water system issues.'
  }
]

const problems = [
  'Leaking water pipes',
  'Dripping taps and faucets',
  'Blocked kitchen drains',
  'Bathroom water leakage',
  'Low water pressure',
  'Faulty shower connections',
  'Damaged pipe connections',
  'Drainage issues'
]

const faqs = [
  {
    question: 'Which areas do you cover?',
    answer: 'Prime Home Services serves customers in Islamabad and Rawalpindi. Contact us with your location to discuss service availability.'
  },
  {
    question: 'How can I request a plumbing service?',
    answer: 'You can contact us directly on WhatsApp. Tell us about your plumbing issue and share your area so we can discuss your requirements.'
  },
  {
    question: 'Can I get help with water leakage?',
    answer: 'Yes. You can enquire about leaking pipes, dripping taps, bathroom leaks and other common household plumbing problems.'
  },
  {
    question: 'How much does plumbing service cost?',
    answer: 'The cost depends on the type of problem, required work and materials. Contact us with the details to discuss a quotation.'
  }
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
}

function Plumbing() {
  return (
    <main className="plumbing-page">
      <style>{`
        .plumbing-page {
          background: #071522;
          color: #f4f8fb;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .plumbing-page * {
          box-sizing: border-box;
        }

        .pl-container {
          width: min(1180px, calc(100% - 48px));
          margin: auto;
        }

        .pl-hero {
          min-height: 680px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            linear-gradient(90deg, rgba(4,15,27,.97) 0%, rgba(4,15,27,.86) 43%, rgba(4,15,27,.25) 100%),
            linear-gradient(0deg, #071522 0%, transparent 45%),
            url('https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=2200&q=90') center/cover;
        }

        .pl-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 76% 40%, rgba(56,220,211,.16), transparent 36%);
          pointer-events: none;
        }

        .pl-hero-content {
          position: relative;
          z-index: 2;
          max-width: 720px;
          padding: 100px 0 120px;
        }

        .pl-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #68e3da;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.4px;
          margin-bottom: 25px;
        }

        .pl-eyebrow span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #62ddd5;
          box-shadow: 0 0 14px #62ddd5;
        }

        .pl-hero h1 {
          font-family: Manrope, sans-serif;
          font-size: clamp(44px, 6.5vw, 76px);
          line-height: 1.08;
          letter-spacing: -3px;
          margin: 0;
          font-weight: 800;
        }

        .pl-hero h1 em {
          color: #62ddd5;
          font-style: normal;
        }

        .pl-hero-description {
          max-width: 540px;
          color: #bdcbd5;
          font-size: 15px;
          line-height: 1.9;
          margin: 25px 0 32px;
        }

        .pl-actions {
          display: flex;
          gap: 13px;
          flex-wrap: wrap;
        }

        .pl-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 22px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 800;
          transition: .3s ease;
        }

        .pl-btn-primary {
          background: #58d9d0;
          color: #06202a;
          box-shadow: 0 8px 30px rgba(70,216,205,.2);
        }

        .pl-btn-primary:hover {
          background: #8af0e8;
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(68,216,205,.3);
        }

        .pl-btn-outline {
          border: 1px solid rgba(255,255,255,.3);
          color: white;
          background: rgba(255,255,255,.05);
        }

        .pl-btn-outline:hover {
          border-color: #62ddd5;
          color: #62ddd5;
          transform: translateY(-4px);
        }

        .pl-hero-location {
          position: absolute;
          z-index: 2;
          bottom: 30px;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          gap: 9px;
          color: #b9cbd4;
          font-size: 11px;
          letter-spacing: .5px;
        }

        .pl-hero-location svg {
          color: #62ddd5;
        }

        .pl-section {
          padding: 100px 0;
        }

        .pl-section-dark {
          background: #0b1e2d;
        }

        .pl-section-heading {
          max-width: 700px;
          margin-bottom: 45px;
        }

        .pl-kicker {
          color: #62ddd5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 15px;
        }

        .pl-section-heading h2,
        .pl-about-copy h2 {
          font-family: Manrope, sans-serif;
          font-size: clamp(32px, 4vw, 47px);
          line-height: 1.16;
          letter-spacing: -1.8px;
          margin: 0 0 17px;
        }

        .pl-section-heading p,
        .pl-about-copy p {
          color: #a8bac7;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        .pl-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
        }

        .pl-service-card {
          padding: 28px;
          min-height: 220px;
          border-radius: 12px;
          background: linear-gradient(145deg, #102b3e, #0a1d2c);
          border: 1px solid rgba(255,255,255,.09);
          transition: .35s ease;
        }

        .pl-service-card:hover {
          transform: translateY(-7px);
          border-color: rgba(98,221,213,.5);
          box-shadow: 0 18px 45px rgba(0,0,0,.2);
        }

        .pl-service-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: rgba(98,221,213,.1);
          border: 1px solid rgba(98,221,213,.25);
          color: #68e3da;
          margin-bottom: 22px;
        }

        .pl-service-card h3 {
          font-family: Manrope, sans-serif;
          font-size: 17px;
          margin: 0 0 10px;
        }

        .pl-service-card p {
          color: #9fb1bf;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .pl-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }

        .pl-about-image {
          min-height: 470px;
          position: relative;
          border-radius: 13px;
          background:
            linear-gradient(0deg, rgba(4,18,29,.25), transparent),
            url('/public/images/Professional Plumber Repairing Kitchen Sink (1).png') center/cover;
          border: 1px solid rgba(255,255,255,.12);
        }

        .pl-image-label {
          position: absolute;
          bottom: 22px;
          left: 22px;
          right: 22px;
          padding: 20px;
          background: rgba(5,24,39,.82);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(98,221,213,.3);
          border-radius: 10px;
        }

        .pl-image-label strong {
          display: block;
          color: #6de2da;
          font-size: 14px;
          margin-bottom: 6px;
        }

        .pl-image-label span {
          color: #c0d0d9;
          font-size: 11px;
          line-height: 1.7;
        }

        .pl-about-copy h2 {
          margin-bottom: 20px;
        }

        .pl-about-copy p + p {
          margin-top: 15px;
        }

        .pl-check-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
          margin-top: 30px;
        }

        .pl-check-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #d8e5e9;
          font-size: 12px;
        }

        .pl-check-item svg {
          color: #65ded5;
          flex-shrink: 0;
        }

        .pl-problem-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .pl-problem {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 17px;
          border-radius: 9px;
          background: rgba(19,52,75,.65);
          border: 1px solid rgba(255,255,255,.08);
          color: #d3e1e8;
          font-size: 12px;
        }

        .pl-problem svg {
          color: #65ded5;
          flex-shrink: 0;
        }

        .pl-process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .pl-process-card {
          text-align: center;
          padding: 32px 24px;
          border: 1px solid rgba(255,255,255,.09);
          background: linear-gradient(145deg,#102b3e,#0a1d2c);
          border-radius: 12px;
        }

        .pl-process-number {
          color: #65ded5;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .pl-process-icon {
          width: 60px;
          height: 60px;
          margin: 20px auto;
          display: grid;
          place-items: center;
          border-radius: 17px;
          color: #65ded5;
          background: rgba(98,221,213,.1);
          border: 1px solid rgba(98,221,213,.25);
        }

        .pl-process-card h3 {
          font-family: Manrope, sans-serif;
          font-size: 17px;
          margin: 0 0 10px;
        }

        .pl-process-card p {
          color: #9fb1bf;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .pl-faq-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .pl-faq-item {
          padding: 24px;
          background: #10283a;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 10px;
        }

        .pl-faq-item h3 {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #f1f7fa;
          font-size: 14px;
          margin: 0 0 12px;
        }

        .pl-faq-item h3 svg {
          color: #65ded5;
          flex-shrink: 0;
        }

        .pl-faq-item p {
          color: #9fb1bf;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .pl-contact-banner {
          padding: 65px;
          border-radius: 15px;
          border: 1px solid rgba(98,221,213,.23);
          background:
            radial-gradient(circle at 85% 20%, rgba(82,218,208,.18), transparent 30%),
            linear-gradient(120deg,#123447,#0b2637 65%,#0b1d2b);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
        }

        .pl-contact-banner h2 {
          font-family: Manrope, sans-serif;
          font-size: clamp(28px,4vw,42px);
          letter-spacing: -1.5px;
          margin: 0 0 12px;
        }

        .pl-contact-banner p {
          color: #b4c8d2;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        @media(max-width:850px) {
          .pl-hero {
            min-height: 680px;
            background-position: 60% center;
          }

          .pl-hero-content {
            padding: 120px 0 130px;
          }

          .pl-about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .pl-services-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .pl-problem-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .pl-contact-banner {
            padding: 40px 30px;
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media(max-width:550px) {
          .pl-container {
            width: calc(100% - 34px);
          }

          .pl-hero {
            min-height: 720px;
            background-position: 58% center;
          }

          .pl-hero h1 {
            font-size: 46px;
            letter-spacing: -2.2px;
          }

          .pl-hero-description {
            font-size: 13px;
          }

          .pl-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .pl-section {
            padding: 75px 0;
          }

          .pl-services-grid,
          .pl-problem-grid,
          .pl-process-grid,
          .pl-faq-list {
            grid-template-columns: 1fr;
          }

          .pl-about-image {
            min-height: 340px;
          }

          .pl-check-list {
            grid-template-columns: 1fr;
          }

          .pl-contact-banner {
            padding: 35px 23px;
          }

          .pl-contact-banner .pl-btn {
            width: 100%;
          }
        }
      `}</style>

      <section className="pl-hero">
        <div className="pl-container">
          <motion.div
            className="pl-hero-content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14 } }
            }}
          >
            <motion.div className="pl-eyebrow" variants={fadeUp}>
              <span />
              PRIME HOME SERVICES · PLUMBING
            </motion.div>

            <motion.h1 variants={fadeUp}>
              Reliable Plumbing
              <br />
              Solutions for
              <br />
              <em>Your Home.</em>
            </motion.h1>

            <motion.p className="pl-hero-description" variants={fadeUp}>
              From leaking pipes and dripping taps to drainage and
              bathroom plumbing problems, get in touch with Prime
              Home Services in Islamabad and Rawalpindi.
            </motion.p>

            <motion.div className="pl-actions" variants={fadeUp}>
              <a
                className="pl-btn pl-btn-primary"
                href={whatsapp('Hi Prime Home Services, I need plumbing service. My area is: ')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Request Plumbing Service
                <ArrowUpRight size={17} />
              </a>

              <a className="pl-btn pl-btn-outline" href="tel:03125086994">
                <Phone size={17} />
                Call 0312 5086994
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="pl-container pl-hero-location">
          <MapPin size={16} />
          Serving Islamabad & Rawalpindi, Pakistan
        </div>
      </section>

      <section className="pl-section">
        <div className="pl-container">
          <motion.div
            className="pl-section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="pl-kicker">OUR PLUMBING SERVICES</div>
            <h2>Plumbing Assistance for Everyday Home Needs.</h2>
            <p>
              Explore the plumbing services available through Prime
              Home Services. Contact us to discuss the issue and
              the work you need.
            </p>
          </motion.div>

          <div className="pl-services-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.div
                  className="pl-service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: .45, delay: index * .07 }}
                >
                  <div className="pl-service-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pl-section pl-section-dark">
        <div className="pl-container pl-about-grid">
          <motion.div
            className="pl-about-image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="pl-image-label">
              <strong>PLUMBING SUPPORT</strong>
              <span>
                Discuss your plumbing issue and find out what
                service options are available for your property.
              </span>
            </div>
          </motion.div>

          <motion.div
            className="pl-about-copy"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="pl-kicker">YOUR HOME, OUR PRIORITY</div>
            <h2>Get Help With Common Plumbing Problems.</h2>
            <p>
              Plumbing problems can affect your everyday routine.
              A leaking pipe, blocked drain or faulty tap can make
              normal household activities difficult.
            </p>
            <p>
              Prime Home Services makes it easy to enquire about
              plumbing requirements in Islamabad and Rawalpindi.
              Tell us what happened and where you need assistance.
            </p>

            <div className="pl-check-list">
              {[
                'Household plumbing enquiries',
                'Bathroom plumbing issues',
                'Water pipe problems',
                'Kitchen drainage issues',
                'Tap and faucet problems',
                'Plumbing maintenance'
              ].map((item) => (
                <div className="pl-check-item" key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pl-section">
        <div className="pl-container">
          <div className="pl-section-heading">
            <div className="pl-kicker">COMMON PLUMBING ISSUES</div>
            <h2>What Plumbing Problem Are You Facing?</h2>
            <p>
              Contact us if you need assistance with any of these
              common household plumbing issues.
            </p>
          </div>

          <div className="pl-problem-grid">
            {problems.map((problem) => (
              <div className="pl-problem" key={problem}>
                <CheckCircle2 size={17} />
                {problem}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pl-section pl-section-dark">
        <div className="pl-container">
          <div className="pl-section-heading">
            <div className="pl-kicker">HOW TO GET STARTED</div>
            <h2>Requesting a Plumbing Service Is Simple.</h2>
            <p>
              Contact Prime Home Services and tell us what you need.
            </p>
          </div>

          <div className="pl-process-grid">
            <div className="pl-process-card">
              <div className="pl-process-number">STEP 01</div>
              <div className="pl-process-icon">
                <MessageCircle size={27} />
              </div>
              <h3>Contact Us</h3>
              <p>
                Send us a WhatsApp message explaining your plumbing
                problem and location.
              </p>
            </div>

            <div className="pl-process-card">
              <div className="pl-process-number">STEP 02</div>
              <div className="pl-process-icon">
                <CircleHelp size={27} />
              </div>
              <h3>Discuss Your Needs</h3>
              <p>
                Share the details of the issue so the service
                requirements can be discussed.
              </p>
            </div>

            <div className="pl-process-card">
              <div className="pl-process-number">STEP 03</div>
              <div className="pl-process-icon">
                <CheckCircle2 size={27} />
              </div>
              <h3>Discuss the Next Step</h3>
              <p>
                Confirm availability, pricing and the next steps
                before proceeding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pl-section">
        <div className="pl-container">
          <div className="pl-section-heading">
            <div className="pl-kicker">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Plumbing Service FAQs.</h2>
          </div>

          <div className="pl-faq-list">
            {faqs.map((faq) => (
              <div className="pl-faq-item" key={faq.question}>
                <h3>
                  <CircleHelp size={18} />
                  {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pl-section" style={{ paddingTop: 15 }}>
        <div className="pl-container">
          <motion.div
            className="pl-contact-banner"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="pl-kicker">NEED PLUMBING ASSISTANCE?</div>
              <h2>Let's Discuss Your Plumbing Needs.</h2>
              <p>
                Contact Prime Home Services for plumbing enquiries
                in Islamabad and Rawalpindi.
              </p>
            </div>

            <a
              className="pl-btn pl-btn-primary"
              href={whatsapp('Hi Prime Home Services, I need plumbing assistance. My location is: ')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Plumbing
