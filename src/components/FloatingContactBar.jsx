
import { Phone, MessageCircle, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import './FloatingContactBar.css'

const phone = '923125086994'
const whatsappMessage = encodeURIComponent(
  'Hi, I need home service assistance. Please share the details.'
)

export default function FloatingContactBar() {
  return (
    <div className="floating-contact-bar">
      <a href={`tel:+${phone}`} className="contact-bar-item call-item">
        <span className="contact-bar-icon">
          <Phone />
        </span>
        <span>Call Now</span>
      </a>

      <a
        href={`https://wa.me/${phone}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-bar-item whatsapp-item"
      >
        <span className="whatsapp-main-icon">
          <MessageCircle />
        </span>
        <span>WhatsApp</span>
      </a>

      <Link to="/services" className="contact-bar-item services-item">
        <span className="contact-bar-icon">
          <Wrench />
        </span>
        <span>Services</span>
      </Link>
    </div>
  )
}
