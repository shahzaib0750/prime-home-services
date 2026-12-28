
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Lightbulb,
  Cable,
  Power,
  Plug,
  Fan,
  MessageCircle,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Home,
  Wrench
} from 'lucide-react'

const phone = '923125086994'

const whatsapp = (message) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

const services = [
  {
    number: '01',
    title: 'Electrical Wiring',
    tag: 'WIRING & CONNECTIONS',
    description: 'Assistance with household wiring, damaged connections and electrical faults.',
    icon: Cable,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '02',
    title: 'Lighting Installation',
    tag: 'LIGHTING SOLUTIONS',
    description: 'Installation and replacement of indoor lights, ceiling lights and fixtures.',
    icon: Lightbulb,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '03',
    title: 'Switch & Socket Repair',
    tag: 'SWITCHES & SOCKETS',
    description: 'Help with faulty switches, damaged sockets and power connection issues.',
    icon: Plug,
    image: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '04',
    title: 'Circuit Breaker Issues',
    tag: 'POWER & SAFETY',
    description: 'Assistance with tripping breakers and common household electrical problems.',
    icon: Power,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '05',
    title: 'Fan Installation',
    tag: 'HOME ELECTRICAL',
    description: 'Installation and replacement of ceiling fans and related electrical connections.',
    icon: Fan,
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '06',
    title: 'General Electrical Repair',
    tag: 'TROUBLESHOOTING',
    description: 'Discuss unusual electrical faults and other everyday household electrical needs.',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=85'
  }
]

const benefits = [
  {
    icon: MessageCircle,
    title: 'Easy Enquiries',
    description: 'Tell us about your electrical issue through WhatsApp.'
  },
  {
    icon: MapPin,
    title: 'Local Coverage',
    description: 'Enquiries from Islamabad and Rawalpindi.'
  },
  {
    icon: Zap,
    title: 'Multiple Solutions',
    description: 'Explore assistance for common household electrical needs.'
  },
  {
    icon: ShieldCheck,
    title: 'Safety Matters',
    description: 'Electrical work should be handled by a qualified professional.'
  }
]

const steps = [
  {
    number: '01',
    title: 'Send an Enquiry',
    description: 'Contact us and explain the electrical issue you are experiencing.'
  },
  {
    number: '02',
    title: 'Share Details',
    description: 'Tell us your location and share a photo or video if helpful.'
  },
  {
    number: '03',
    title: 'Discuss Arrangements',
    description: 'Confirm the requirements and service arrangements before proceeding.'
  }
]

export default function Electrical() {
  return (
    <main className="electrical-page">
      <style>{`
        .electrical-page {
          background: #071522;
          color: #f4f8fb;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .electrical-page * {
          box-sizing: border-box;
        }

        .electrical-container {
          width: min(1180px, calc(100% - 48px));
          margin: auto;
        }

        .electrical-hero {
          min-height: 660px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            linear-gradient(90deg,rgba(4,15,27,.97),rgba(4,15,27,.83) 48%,rgba(4,15,27,.2)),
            linear-gradient(0deg,#071522,transparent 35%),
            url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2200&q=90') center/cover;
        }

        .electrical-hero::after {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(circle at 78% 45%,rgba(255,190,75,.13),transparent 34%);
        }

        .electrical-hero-content {
          position: relative;
          z-index: 2;
          max-width: 730px;
          padding: 105px 0 115px;
        }

        .electrical-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          border: 1px solid rgba(255,205,111,.35);
          border-radius: 30px;
          background: rgba(125,88,30,.17);
          color: #ffd27a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .electrical-eyebrow span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ffd27a;
          box-shadow: 0 0 13px #ffd27a;
        }

        .electrical-hero h1 {
          margin: 0;
          font-size: clamp(43px,6.2vw,76px);
          line-height: 1.08;
          letter-spacing: -3px;
          font-weight: 800;
        }

        .electrical-hero h1 em {
          color: #ffd27a;
          font-style: normal;
        }

        .electrical-hero-content > p {
          max-width: 550px;
          color: #b5c6d1;
          font-size: 15px;
          line-height: 1.9;
          margin: 24px 0 30px;
        }

        .electrical-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
        }

        .electrical-btn {
          min-height: 50px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 21px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .electrical-btn-primary {
          background: #ffd27a;
          color: #30200a;
          box-shadow: 0 8px 30px rgba(255,194,93,.17);
        }

        .electrical-btn-primary:hover {
          background: #ffe2a6;
          transform: translateY(-4px);
        }

        .electrical-btn-outline {
          color: white;
          border: 1px solid rgba(255,255,255,.3);
          background: rgba(255,255,255,.05);
        }

        .electrical-btn-outline:hover {
          border-color: #ffd27a;
          color: #ffd27a;
        }

        .electrical-meta {
          position: absolute;
          z-index: 2;
          left: 0;
          right: 0;
          bottom: 28px;
          border-top: 1px solid rgba(255,255,255,.15);
          padding-top: 17px;
        }

        .electrical-meta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          color: #c0d0da;
          font-size: 11px;
        }

        .electrical-meta-inner span {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .electrical-meta svg {
          color: #ffd27a;
        }

        .electrical-section {
          padding: 95px 0;
        }

        .electrical-heading {
          max-width: 700px;
          margin-bottom: 42px;
        }

        .electrical-kicker {
          color: #ffd27a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 15px;
        }

        .electrical-heading h2 {
          font-size: clamp(30px,4vw,46px);
          letter-spacing: -1.8px;
          line-height: 1.18;
          margin: 0 0 15px;
        }

        .electrical-heading p {
          color: #a5b7c4;
          font-size: 13px;
          line-height: 1.9;
          max-width: 570px;
          margin: 0;
        }

        .electrical-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 19px;
        }

        .electrical-card {
          position: relative;
          min-height: 365px;
          overflow: hidden;
          border-radius: 13px;
          border: 1px solid rgba(255,255,255,.09);
          background: #102638;
          isolation: isolate;
          text-decoration: none;
          color: white;
          transition: .35s ease;
        }

        .electrical-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255,210,122,.5);
          box-shadow: 0 20px 45px rgba(0,0,0,.28);
        }

        .electrical-card-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          background-size: cover;
          background-position: center;
          transition: transform .7s ease;
        }

        .electrical-card:hover .electrical-card-image {
          transform: scale(1.08);
        }

        .electrical-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(0deg,#071522 0%,rgba(7,21,34,.9) 38%,rgba(7,21,34,.1) 100%);
        }

        .electrical-card-top {
          position: absolute;
          top: 20px;
          left: 21px;
          right: 21px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .electrical-number {
          font-size: 10px;
          letter-spacing: 2px;
          color: rgba(255,255,255,.8);
        }

        .electrical-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,210,122,.55);
          border-radius: 50%;
          color: #ffd27a;
          background: rgba(10,25,36,.5);
          backdrop-filter: blur(10px);
        }

        .electrical-card-content {
          min-height: 365px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 25px;
        }

        .electrical-tag {
          color: #ffd27a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.8px;
          margin-bottom: 11px;
        }

        .electrical-card h3 {
          font-size: 21px;
          letter-spacing: -.5px;
          margin: 0 0 10px;
        }

        .electrical-card p {
          color: #b8c7d1;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .electrical-card-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 19px;
          padding-top: 15px;
          border-top: 1px solid rgba(255,255,255,.15);
          font-size: 11px;
          font-weight: 700;
        }

        .electrical-card-link svg {
          color: #ffd27a;
        }

        .electrical-about {
          background: #0b1e2d;
        }

        .electrical-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 70px;
        }

        .electrical-about-image {
          min-height: 450px;
          border-radius: 13px;
          background:
            linear-gradient(0deg,rgba(4,18,29,.2),transparent),
            url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1100&q=85') center/cover;
          border: 1px solid rgba(255,255,255,.12);
        }

        .electrical-about-copy > p {
          color: #aabac6;
          font-size: 14px;
          line-height: 2;
          margin: 20px 0;
        }

        .electrical-benefits {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 21px;
          margin-top: 28px;
        }

        .electrical-benefit {
          display: flex;
          align-items: flex-start;
          gap: 11px;
        }

        .electrical-benefit-icon {
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 9px;
          background: rgba(255,210,122,.1);
          color: #ffd27a;
        }

        .electrical-benefit h3 {
          margin: 2px 0 6px;
          font-size: 12px;
        }

        .electrical-benefit p {
          color: #91a7b5;
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .electrical-process-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .electrical-step {
          padding: 30px;
          border: 1px solid rgba(255,255,255,.1);
          border-radius: 12px;
          background: linear-gradient(145deg,#102b3d,#0b1c2b);
        }

        .electrical-step-number {
          color: #ffd27a;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .electrical-step h3 {
          font-size: 19px;
          margin: 19px 0 10px;
        }

        .electrical-step p {
          color: #a5b7c4;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .electrical-warning {
          margin-top: 30px;
          padding: 18px 21px;
          border: 1px solid rgba(255,190,90,.3);
          background: rgba(255,190,90,.07);
          border-radius: 10px;
          color: #e7d2a9;
          font-size: 12px;
          line-height: 1.8;
        }

        .electrical-cta {
          padding: 65px 35px;
          border: 1px solid rgba(255,210,122,.2);
          border-radius: 15px;
          background:
            radial-gradient(circle at 85% 20%,rgba(255,194,93,.16),transparent 32%),
            linear-gradient(120deg,#263447,#102638 70%,#0b1d2b);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .electrical-cta h2 {
          font-size: clamp(28px,4vw,40px);
          letter-spacing: -1.5px;
          margin: 0 0 12px;
        }

        .electrical-cta p {
          color: #b4c8d2;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        @media(max-width:900px) {
          .electrical-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .electrical-about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        @media(max-width:600px) {
          .electrical-container {
            width: calc(100% - 34px);
          }

          .electrical-hero {
            min-height: 700px;
            background-position: 60% center;
          }

          .electrical-hero-content {
            padding: 110px 0 140px;
          }

          .electrical-hero h1 {
            font-size: 46px;
            letter-spacing: -2px;
          }

          .electrical-hero-content > p {
            font-size: 13px;
          }

          .electrical-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .electrical-meta-inner {
            flex-direction: column;
            align-items: flex-start;
          }

          .electrical-section {
            padding: 72px 0;
          }

          .electrical-grid {
            grid-template-columns: 1fr;
          }

          .electrical-card,
          .electrical-card-content {
            min-height: 350px;
          }

          .electrical-about-image {
            min-height: 320px;
          }

          .electrical-benefits {
            grid-template-columns: 1fr;
          }

          .electrical-process-grid {
            grid-template-columns: 1fr;
          }

          .electrical-cta {
            padding: 38px 23px;
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <section className="electrical-hero">
        <div className="electrical-container">
          <motion.div
            className="electrical-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="electrical-eyebrow">
              <span />
              ELECTRICAL SERVICES · ISLAMABAD & RAWALPINDI
            </div>

            <h1>
              Reliable Power.
              <br />
              Better Home
              <br />
              <em>Living.</em>
            </h1>

            <p>
              From wiring and lighting to switches, sockets and
              electrical troubleshooting, explore household
              electrical services in Islamabad and Rawalpindi.
            </p>

            <div className="electrical-actions">
              <a
                className="electrical-btn electrical-btn-primary"
                href={whatsapp('Hi Prime Home Services, I need electrical services. Please contact me.')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Get an Electrical Quote
                <ArrowUpRight size={17} />
              </a>

              <a
                className="electrical-btn electrical-btn-outline"
                href="#electrical-services"
              >
                Explore Services
                <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="electrical-meta">
          <div className="electrical-container electrical-meta-inner">
            <span><MapPin size={15} /> Islamabad & Rawalpindi, Pakistan</span>
            <span><Zap size={15} /> Household Electrical Solutions</span>
          </div>
        </div>
      </section>

      <section className="electrical-section" id="electrical-services">
        <div className="electrical-container">
          <motion.div
            className="electrical-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="electrical-kicker">OUR ELECTRICAL SERVICES</div>
            <h2>Electrical Solutions for Everyday Needs.</h2>
            <p>
              Explore different electrical services for your home.
              Select the issue you are experiencing and contact us
              to discuss the details.
            </p>
          </motion.div>

          <div className="electrical-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.a
                  href={whatsapp(`Hi, I need ${service.title.toLowerCase()} in Islamabad/Rawalpindi. Please share the details.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="electrical-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                >
                  <div
                    className="electrical-card-image"
                    style={{ backgroundImage: `url("${service.image}")` }}
                  />

                  <div className="electrical-card-top">
                    <span className="electrical-number">{service.number} / 06</span>
                    <span className="electrical-icon"><Icon size={20} /></span>
                  </div>

                  <div className="electrical-card-content">
                    <div className="electrical-tag">{service.tag}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="electrical-card-link">
                      Enquire About Service
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="electrical-section electrical-about">
        <div className="electrical-container electrical-about-grid">
          <motion.div
            className="electrical-about-image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          />

          <motion.div
            className="electrical-about-copy"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="electrical-kicker">PRIME HOME SERVICES</div>
            <div className="electrical-heading">
              <h2>Electrical Help Made Easier.</h2>
            </div>

            <p>
              Electrical problems can interrupt your daily routine.
              Prime Home Services makes it easier to enquire about
              household electrical work in Islamabad and Rawalpindi.
            </p>

            <p>
              Tell us what you need, share your location and discuss
              the appropriate service arrangements with our team.
            </p>

            <div className="electrical-benefits">
              {benefits.map((benefit) => {
                const Icon = benefit.icon

                return (
                  <div className="electrical-benefit" key={benefit.title}>
                    <span className="electrical-benefit-icon">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="electrical-section">
        <div className="electrical-container">
          <div className="electrical-heading">
            <div className="electrical-kicker">HOW IT WORKS</div>
            <h2>Getting Started Is Simple.</h2>
            <p>Three simple steps to discuss your electrical service requirements.</p>
          </div>

          <div className="electrical-process-grid">
            {steps.map((step) => (
              <motion.div
                className="electrical-step"
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="electrical-step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="electrical-warning">
            <strong>Electrical safety:</strong> Do not touch exposed wires,
            damaged electrical equipment or wet electrical areas. If there
            is an immediate electrical hazard, keep away and contact the
            appropriate emergency service.
          </div>
        </div>
      </section>

      <section className="electrical-section" style={{ paddingTop: 0 }}>
        <div className="electrical-container">
          <motion.div
            className="electrical-cta"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <div className="electrical-kicker">NEED ELECTRICAL ASSISTANCE?</div>
              <h2>Let's Discuss Your Requirements.</h2>
              <p>
                Contact Prime Home Services for electrical service
                enquiries in Islamabad and Rawalpindi.
              </p>
            </div>

            <a
              className="electrical-btn electrical-btn-primary"
              href={whatsapp('Hi Prime Home Services, I want to enquire about electrical services.')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Contact on WhatsApp
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
