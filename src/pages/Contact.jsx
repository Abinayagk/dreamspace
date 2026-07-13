import "../styles/contact.css";
import { MapPin, Phone, Mail } from "lucide-react";

function Contact() {
  return (
    <section className="contact">
      <div className="container">

        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Get in touch with us.</p>
        </div>

        <div className="contact-container">

          <div className="contact-info">

            <div className="info-box">
              <MapPin size={25} />
              <div>
                <h3>Address</h3>
                <p>Chennai, Tamil Nadu</p>
              </div>
            </div>

            <div className="info-box">
              <Phone size={25} />
              <div>
                <h3>Phone</h3>
                <p>+91 9876543210</p>
              </div>
            </div>

            <div className="info-box">
              <Mail size={25} />
              <div>
                <h3>Email</h3>
                <p>info@dreamspace.com</p>
              </div>
            </div>

          </div>

          <div className="contact-form">
            <form>

              <input type="text" placeholder="Full Name" />

              <input type="email" placeholder="Email" />

              <input type="tel" placeholder="Phone Number" />

              <textarea placeholder="Message"></textarea>

              <button>Submit</button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;