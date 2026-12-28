
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Droplets,
  Zap,
  WashingMachine,
  Snowflake,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  Home as HomeIcon
} from 'lucide-react'

const phone = '923125086994'


const services = [
  {
    number: '01',
    title: 'Plumbing Services',
    description: 'Plumbing solutions for leaks, taps, pipes, drainage and everyday household issues.',
    icon: Droplets,
    tag: 'WATER & PIPEWORK',
    link: '/services/plumbing',
    image: '/images/Professional Plumber Repairing Kitchen Sink (1).png'
  },
  {
    number: '02',
    title: 'Electrical Services',
    description: 'Electrical installation, lighting, switches, wiring and troubleshooting.',
    icon: Zap,
    tag: 'POWER & LIGHTING',
    link: '/services/electrical',
    image: '/images/Focused Electrician at Work.png'
  },
  {
    number: '03',
    title: 'Washing Machine Repair',
    description: 'Help with washing machine faults, drainage problems and machine performance.',
    icon: WashingMachine,
    tag: 'APPLIANCE CARE',
    link: '/services/washing-machine-repair',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=85'
  },
  {
    number: '04',
    title: 'AC Repair',
    description: 'Air conditioning troubleshooting and repair for your home comfort.',
    icon: Snowflake,
    tag: 'COOLING SOLUTIONS',
    link: '/services/ac-repair',
    image: '/images/Professional AC Technician Servicing Unit.png'
  },
  {
    number: '05',
    title: 'Home Cleaning',
    description: 'Home cleaning services to help keep your living spaces fresh and comfortable.',
    icon: Sparkles,
    tag: 'CLEAN LIVING',
    link: '/services/home-cleaning',
    image: '/images/Prime Home Services in Action.png'
  }
]

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
}

function Home() {
  const whatsapp = (message) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  return (
    <main className="home-page">
      <style>{`
        .home-page {
          background: #071522;
          color: #f4f8fb;
          font-family: 'DM Sans', 'Inter', sans-serif;
          overflow: hidden;
        }

        .home-page * {
          box-sizing: border-box;
        }

        .home-container {
          width: min(1180px, calc(100% - 48px));
          margin: auto;
        }

        .home-hero {
          min-height: 720px;
          height: min(850px, calc(100vh - 70px));
          max-height: 900px;
          position: relative;
          display: flex;
          align-items: center;
          background:
            linear-gradient(90deg, rgba(4,15,27,.96) 0%, rgba(4,15,27,.82) 42%, rgba(4,15,27,.18) 100%),
            linear-gradient(0deg, #071522 0%, transparent 35%),
            url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90') center/cover;
        }

        .home-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 76% 43%, rgba(43,205,199,.18), transparent 34%);
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 720px;
          padding: 90px 0 120px;
        }

        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid rgba(89,224,214,.35);
          background: rgba(20,104,111,.18);
          color: #73e3dc;
          padding: 10px 16px;
          border-radius: 30px;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 700;
          margin-bottom: 26px;
        }

        .hero-eyebrow span {
          height: 7px;
          width: 7px;
          background: #5ce1d5;
          border-radius: 50%;
          box-shadow: 0 0 14px #5ce1d5;
        }

        .hero-title {
          font-size: clamp(43px, 6.4vw, 79px);
          line-height: 1.06;
          letter-spacing: -3.5px;
          font-weight: 800;
          margin: 0;
          max-width: 760px;
        }

        .hero-title em {
          color: #63dcd4;
          font-style: normal;
        }

        .hero-description {
          color: #b4c4d0;
          font-size: 16px;
          line-height: 1.9;
          max-width: 530px;
          margin: 25px 0 32px;
        }

        .hero-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .home-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 23px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
          transition: .3s ease;
        }

        .home-btn-primary {
          background: #56d5cd;
          color: #06202a;
          box-shadow: 0 8px 35px rgba(68,216,205,.2);
        }

        .home-btn-primary:hover {
          background: #8af0e8;
          transform: translateY(-4px);
          box-shadow: 0 12px 35px rgba(68,216,205,.35);
        }

        .home-btn-outline {
          border: 1px solid rgba(255,255,255,.3);
          color: white;
          background: rgba(255,255,255,.05);
          backdrop-filter: blur(10px);
        }

        .home-btn-outline:hover {
          border-color: #63dcd4;
          color: #63dcd4;
          transform: translateY(-4px);
        }

        .hero-bottom {
          position: absolute;
          z-index: 2;
          bottom: 36px;
          left: 0;
          right: 0;
        }

        .hero-bottom-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-top: 1px solid rgba(255,255,255,.17);
          padding-top: 20px;
        }

        .hero-location {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #c2d2db;
          font-size: 12px;
          letter-spacing: .6px;
        }

        .hero-location svg {
          color: #62ddd5;
        }

        .hero-scroll {
          color: #b7c7d1;
          font-size: 10px;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .hero-scroll::before {
          content: '';
          width: 35px;
          height: 1px;
          background: #63dcd4;
        }

        .home-section {
          padding: 105px 0;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 30px;
          margin-bottom: 45px;
        }

        .section-kicker {
          color: #60dcd3;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2.5px;
          margin-bottom: 15px;
        }

        .section-title {
          color: #f4f8fb;
          font-size: clamp(32px, 4vw, 48px);
          letter-spacing: -1.8px;
          line-height: 1.15;
          margin: 0;
        }

        .section-description {
          color: #9eafbc;
          font-size: 14px;
          line-height: 1.8;
          max-width: 410px;
          margin: 0;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 17px;
        }

        .service-card {
          grid-column: span 2;
          position: relative;
          overflow: hidden;
          min-height: 390px;
          border-radius: 13px;
          background: #102638;
          border: 1px solid rgba(255,255,255,.08);
          text-decoration: none;
          color: white;
          transition: .4s ease;
          isolation: isolate;
        }

        .service-card:nth-child(4) {
          grid-column: 2 / span 2;
        }

        .service-card:hover {
          transform: translateY(-9px);
          border-color: rgba(89,224,214,.55);
          box-shadow: 0 22px 55px rgba(0,0,0,.28);
        }

        .service-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          background-size: cover;
          background-position: center;
          transition: transform .7s ease;
        }

        .service-card:hover .service-image {
          transform: scale(1.08);
        }

        .service-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(0deg, #071522 0%, rgba(7,21,34,.88) 34%, rgba(7,21,34,.12) 100%);
        }

        .service-card-content {
          height: 100%;
          min-height: 390px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 26px;
        }

        .service-card-top {
          position: absolute;
          top: 22px;
          left: 23px;
          right: 23px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .service-number {
          color: rgba(255,255,255,.8);
          font-size: 11px;
          letter-spacing: 2px;
        }

        .service-icon {
          height: 43px;
          width: 43px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.38);
          border-radius: 50%;
          background: rgba(5,24,36,.35);
          backdrop-filter: blur(10px);
          color: #70e2d9;
        }

        .service-tag {
          font-size: 9px;
          color: #70e2d9;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .service-card h3 {
          font-size: 23px;
          letter-spacing: -.6px;
          margin: 0 0 11px;
        }

        .service-card p {
          color: #b8c7d1;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .service-card-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid rgba(255,255,255,.16);
          font-size: 11px;
          font-weight: 700;
          color: #fff;
        }

        .service-card-link svg {
          color: #70e2d9;
          transition: .3s;
        }

        .service-card:hover .service-card-link svg {
          transform: translate(4px,-4px);
        }

        .about-section {
          background: #0b1e2d;
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 75px;
        }

        .about-visual {
          min-height: 510px;
          position: relative;
        }

        .about-image {
          position: absolute;
          inset: 0 45px 35px 0;
          border-radius: 12px;
          background:
            linear-gradient(0deg, rgba(4,18,29,.2), transparent),
            url('/public/images/Faisal Mosque at Twilight.png') center/cover;
        }

        .about-glass {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 220px;
          padding: 25px;
          background: rgba(26,75,87,.8);
          border: 1px solid rgba(105,224,215,.3);
          border-radius: 10px;
          backdrop-filter: blur(15px);
          box-shadow: 0 15px 50px rgba(0,0,0,.25);
        }

        .about-glass strong {
          display: block;
          color: #70e2d9;
          font-size: 19px;
          margin-bottom: 7px;
        }

        .about-glass span {
          font-size: 11px;
          color: #d0e0e7;
          line-height: 1.7;
        }

        .about-copy p {
          color: #aabac6;
          font-size: 14px;
          line-height: 2;
          margin: 22px 0;
        }

        .about-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin: 30px 0;
        }

        .about-point {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #dce8ed;
          font-size: 12px;
        }

        .about-point svg {
          color: #64ddd4;
          flex-shrink: 0;
        }

        .areas-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: 38px;
        }

        .area-card {
          border: 1px solid rgba(255,255,255,.1);
          background: linear-gradient(135deg, #102b3d, #0b1c2b);
          border-radius: 12px;
          padding: 30px;
          display: flex;
          align-items: center;
          gap: 18px;
          transition: .3s;
        }

        .area-card:hover {
          border-color: #55d7ce;
          transform: translateY(-5px);
        }

        .area-icon {
          height: 55px;
          width: 55px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(82,218,208,.1);
          color: #68e0d7;
        }

        .area-card h3 {
          margin: 0 0 6px;
          font-size: 17px;
        }

        .area-card p {
          margin: 0;
          color: #91a7b5;
          font-size: 12px;
        }

        .contact-banner {
          padding: 70px 30px;
          background:
            radial-gradient(circle at 85% 20%, rgba(82,218,208,.2), transparent 30%),
            linear-gradient(120deg, #123447, #0b2637 65%, #0b1d2b);
          border: 1px solid rgba(93,219,209,.2);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .contact-banner h2 {
          font-size: clamp(29px, 4vw, 43px);
          letter-spacing: -1.5px;
          margin: 0 0 12px;
        }

        .contact-banner p {
          color: #b4c8d2;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .home-footer {
          padding: 45px 0 25px;
          border-top: 1px solid rgba(255,255,255,.08);
          background: #050f19;
        }

        .footer-top {
          display: flex;
          justify-content: space-between;
          gap: 35px;
          padding-bottom: 35px;
        }

        .footer-brand {
          max-width: 360px;
        }

        .footer-logo {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 13px;
        }

        .footer-logo span {
          color: #62ddd5;
        }

        .footer-brand p {
          color: #8ea1af;
          font-size: 12px;
          line-height: 1.9;
        }

        .footer-links h4 {
          font-size: 12px;
          margin: 4px 0 18px;
          color: #e8f2f5;
        }

        .footer-links a {
          display: block;
          text-decoration: none;
          color: #8ea1af;
          font-size: 12px;
          margin-bottom: 12px;
          transition: .2s;
        }

        .footer-links a:hover {
          color: #65ded5;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,.08);
          padding-top: 20px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #718493;
          font-size: 11px;
        }

        .floating-whatsapp {
          position: fixed;
          right: 25px;
          bottom: 25px;
          z-index: 100;
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #20c979;
          color: white;
          box-shadow: 0 7px 30px rgba(32,201,121,.35);
          transition: .3s;
          text-decoration: none;
        }

        .floating-whatsapp:hover {
          transform: scale(1.1);
        }
          @media (min-width: 851px) and (max-width: 1100px) {
  .section-heading {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }

  .section-description {
    max-width: 650px;
  }

  .services-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .service-card,
  .service-card:nth-child(4) {
    grid-column: auto;
  }

  .service-card:last-child {
    grid-column: 1 / -1;
  }

  .hero-title {
    font-size: 64px;
  }
}

        @media(max-width: 850px) {
          .home-hero {
            min-height: 700px;
            height: auto;
            background-position: 60% center;
          }

          .hero-content {
            padding: 130px 0 150px;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .service-card,
          .service-card:nth-child(4) {
            grid-column: auto;
          }

          .service-card:last-child {
            grid-column: 1 / -1;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .about-visual {
            min-height: 420px;
          }

          .contact-banner {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media(max-width: 550px) {
          .home-container {
            width: min(100% - 34px, 1180px);
          }

          .home-hero {
            min-height: 720px;
            background-position: 62% center;
          }

          .hero-content {
            padding: 100px 0 150px;
          }

          .hero-title {
            font-size: 46px;
            letter-spacing: -2.3px;
          }

          .hero-description {
            font-size: 13px;
          }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-bottom-inner {
            align-items: flex-start;
            flex-direction: column;
          }

          .hero-scroll {
            display: none;
          }

          .home-section {
            padding: 75px 0;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .service-card,
          .service-card:nth-child(4),
          .service-card:last-child {
            grid-column: auto;
            min-height: 360px;
          }

          .service-card-content {
            min-height: 360px;
          }

          .about-visual {
            min-height: 340px;
          }

          .about-image {
            right: 25px;
          }

          .about-glass {
            width: 175px;
            padding: 18px;
          }

          .about-points {
            grid-template-columns: 1fr;
          }

          .areas-grid {
            grid-template-columns: 1fr;
          }

          .area-card {
            padding: 22px;
          }

          .contact-banner {
            padding: 38px 23px;
          }

          .footer-top {
            flex-direction: column;
          }

          .footer-bottom {
            flex-direction: column;
          }

          .floating-whatsapp {
            right: 16px;
            bottom: 18px;
          }
        }
      `}</style>

      <section className="home-hero">
        <div className="home-container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } }
            }}
          >
            <motion.div className="hero-eyebrow" variants={fadeUp}>
              <span />
              HOME SERVICES · ISLAMABAD & RAWALPINDI
            </motion.div>

            <motion.h1 className="hero-title" variants={fadeUp}>
              Your Home.
              <br />
              Your Comfort.
              <br />
              <em>Our Priority.</em>
            </motion.h1>

            <motion.p className="hero-description" variants={fadeUp}>
              From plumbing and electrical work to appliance repair,
              AC services and home cleaning — find the home services
              you need in Islamabad and Rawalpindi.
            </motion.p>

            <motion.div className="hero-actions" variants={fadeUp}>
              <a
                className="home-btn home-btn-primary"
                href={whatsapp('Hi, I need home services in Islamabad/Rawalpindi. Please share the details.')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Get a Quote on WhatsApp
                <ArrowUpRight size={17} />
              </a>

              <a className="home-btn home-btn-outline" href="/services/plumbing">
                Explore Our Services
                <ArrowRight size={17} />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero-bottom">
          <div className="home-container hero-bottom-inner">
            <div className="hero-location">
              <MapPin size={16} />
              Islamabad & Rawalpindi, Pakistan
            </div>
            <div className="hero-scroll">EXPLORE PRIME HOME SERVICES</div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div>
              <div className="section-kicker">WHAT WE OFFER</div>
              <h2 className="section-title">
                Complete Care for
                <br />
                Your Living Space.
              </h2>
            </div>
            <p className="section-description">
              Explore our range of home services. Choose the service
              you need and contact us directly to discuss your
              requirements.
            </p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.a
                  href={service.link}
                  className="service-card"
                  key={service.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div
                    className="service-image"
                    style={{ backgroundImage: `url("${service.image}")` }}
                  />

                  <div className="service-card-top">
                    <span className="service-number">{service.number} / 05</span>
                    <span className="service-icon">
                      <Icon size={20} />
                    </span>
                  </div>

                  <div className="service-card-content">
                    <div className="service-tag">{service.tag}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-card-link">
                      Explore Service
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="home-section about-section">
        <div className="home-container about-grid">
          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image" />
            <div className="about-glass">
              <strong>PRIME</strong>
              <span>
                Home services for everyday household needs in
                Islamabad and Rawalpindi.
              </span>
            </div>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-kicker">ABOUT PRIME</div>
            <h2 className="section-title">
              Making Home Care
              <br />
              More Convenient.
            </h2>
            <p>
              Your home deserves attention and care. Prime Home
              Services brings different household service options
              together in one place, making it easier to find the
              help you need.
            </p>
            <p>
              Whether you need plumbing, electrical work, appliance
              repair, AC repair or cleaning, explore our services
              and get in touch with us.
            </p>

            <div className="about-points">
              {[
                'Multiple home services',
                'Easy WhatsApp enquiries',
                'Islamabad coverage',
                'Rawalpindi coverage'
              ].map((item) => (
                <div className="about-point" key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                </div>
              ))}
            </div>

            <a href="/about" className="home-btn home-btn-primary">
              Discover Prime
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-kicker">WHERE WE OPERATE</div>
          <h2 className="section-title">
            Serving Your Neighbourhood.
          </h2>
          <p className="section-description" style={{ marginTop: 16 }}>
            Prime Home Services serves customers across two major
            cities in Pakistan.
          </p>

          <div className="areas-grid">
            <div className="area-card">
              <div className="area-icon">
                <MapPin size={25} />
              </div>
              <div>
                <h3>Islamabad</h3>
                <p>Home services across Islamabad.</p>
              </div>
            </div>

            <div className="area-card">
              <div className="area-icon">
                <HomeIcon size={25} />
              </div>
              <div>
                <h3>Rawalpindi</h3>
                <p>Home services across Rawalpindi.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 20 }}>
        <div className="home-container">
          <motion.div
            className="contact-banner"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <div className="section-kicker">LET'S GET STARTED</div>
              <h2>Need Help Around Your Home?</h2>
              <p>
                Tell us what you need. Contact Prime Home Services
                directly on WhatsApp.
              </p>
            </div>

            <a
              className="home-btn home-btn-primary"
              href={whatsapp('Hi Prime Home Services, I would like to enquire about your services.')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Contact Us on WhatsApp
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                PRIME <span>HOME SERVICES.</span>
              </div>
              <p>
                Home service solutions for customers in Islamabad
                and Rawalpindi. Get in touch to discuss your
                household service requirements.
              </p>
            </div>

            <div className="footer-links">
              <h4>QUICK LINKS</h4>
              <a href="/">Home</a>
              <a href="/about">About Us</a>
              <a href="/reviews">Reviews</a>
              <a href="/faq">FAQs</a>
              <a href="/contact">Contact</a>
            </div>

            <div className="footer-links">
              <h4>OUR SERVICES</h4>
              <a href="/services/plumbing">Plumbing</a>
              <a href="/services/electrical">Electrical</a>
              <a href="/services/washing-machine-repair">Washing Machine Repair</a>
              <a href="/services/ac-repair">AC Repair</a>
              <a href="/services/home-cleaning">Home Cleaning</a>
            </div>

            <div className="footer-links">
              <h4>CONTACT</h4>
              <a href="tel:03125086994">
                <Phone size={13} style={{ display: 'inline', marginRight: 7 }} />
                0312 5086994
              </a>
              <a
                href={whatsapp('Hi, I would like to enquire about your home services.')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={13} style={{ display: 'inline', marginRight: 7 }} />
                WhatsApp Us
              </a>
              <a href="/contact">Islamabad & Rawalpindi</a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Prime Home Services. All rights reserved.</span>
            <span>Designed for better home care.</span>
          </div>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsapp('Hi, I need a home service.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Prime Home Services on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </main>
  )
}

export default Home
