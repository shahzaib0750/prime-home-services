
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, ChevronDown, ArrowUpRight, Droplets,
  Zap, WashingMachine, Snowflake, Sparkles, Phone,
  House, Info, Star, HelpCircle, MapPin
} from 'lucide-react'

const services = [
  { name: 'Plumbing', path: '/services/plumbing', icon: Droplets, description: 'Pipes, leaks and drainage' },
  { name: 'Electrical', path: '/services/electrical', icon: Zap, description: 'Wiring and electrical repairs' },
  { name: 'Washing Machine Repair', path: '/services/washing-machine-repair', icon: WashingMachine, description: 'Appliance diagnosis and repair' },
  { name: 'AC Repair', path: '/services/ac-repair', icon: Snowflake, description: 'Cooling and AC maintenance' },
  { name: 'Home Cleaning', path: '/services/home-cleaning', icon: Sparkles, description: 'Residential cleaning services' }
]

const otherLinks = [
  { name: 'About Us', path: '/about', icon: Info },
  { name: 'Reviews', path: '/reviews', icon: Star },
  { name: 'FAQs', path: '/faq', icon: HelpCircle },
  { name: 'Contact', path: '/contact', icon: Phone }
]

const whatsapp = 'https://wa.me/923125086994?text=' +
  encodeURIComponent('Hello Prime Home Services, I need a home service in Islamabad or Rawalpindi.')

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const closeMenus = () => {
    setMobileOpen(false)
    setServicesOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-glow" />

      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={closeMenus}>
          <span className="brand-symbol">
            <House size={25} strokeWidth={1.8}/>
            <span className="brand-symbol-dot"/>
          </span>

          <span className="brand-copy">
            <strong>PRIME<span>HOME</span></strong>
            <small>PROFESSIONAL HOME SERVICES</small>
          </span>
        </Link>

        <nav className={`desktop-navigation ${mobileOpen ? 'mobile-active' : ''}`}>
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>

          <div
            className="nav-dropdown"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className={`nav-dropdown-trigger ${servicesOpen ? 'active' : ''}`}
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown size={15} className={servicesOpen ? 'chevron-rotate' : ''}/>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  className="services-mega-menu"
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mega-heading">
                    <span>OUR SERVICES</span>
                    <p>Complete care for your home.</p>
                  </div>

                  <div className="mega-service-grid">
                    {services.map(({ name, path, icon: Icon, description }) => (
                      <Link
                        to={path}
                        key={path}
                        className="mega-service"
                        onClick={closeMenus}
                      >
                        <span className="mega-icon"><Icon size={20}/></span>
                        <span>
                          <strong>{name}</strong>
                          <small>{description}</small>
                        </span>
                        <ArrowUpRight size={15} className="mega-arrow"/>
                      </Link>
                    ))}
                  </div>

                  <div className="mega-footer">
                    <MapPin size={15}/>
                    Serving Islamabad & Rawalpindi
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {otherLinks.map(({ name, path }) => (
            <NavLink key={path} to={path} onClick={closeMenus}>
              {name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-right">
          <a href="tel:03125086994" className="nav-call">
            <span className="call-icon"><Phone size={16}/></span>
            <span>
              <small>CALL US</small>
              <strong>0312 5086994</strong>
            </span>
          </a>

          <a href={whatsapp} target="_blank" rel="noreferrer" className="nav-cta">
            Get a Quote <ArrowUpRight size={16}/>
          </a>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24}/> : <Menu size={24}/>}
        </button>
      </div>
    </header>
  )
}
