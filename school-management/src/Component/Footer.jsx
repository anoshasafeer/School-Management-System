import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  return (
    <footer className="footer-section  text-black pt-5 pb-3">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* About Section */}
          <div className="about col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold mb-3">About Us</h5>
            <p>
              We are committed to providing quality education that builds strong
              foundations for lifelong learning and success.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#home" className="text-black text-decoration-none">Home</a></li>
              <li><a href="#admission" className="text-black text-decoration-none">Admission</a></li>
              <li><a href="#faculty" className="text-black text-decoration-none">Faculty</a></li>
              <li><a href="#contact" className="text-black text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold mb-3">Contact Us</h5>
            <p><FontAwesomeIcon icon={faLocationDot}/>&nbsp; &nbsp;123 Main Street, Karachi, Pakistan</p>
            <p><FontAwesomeIcon icon={faEnvelope}/> &nbsp; &nbsp;school@example.com</p>
            <p><FontAwesomeIcon icon={faPhone}/>&nbsp; &nbsp;123-456-7890</p>
          </div>
        </div>

        <hr className="border-secondary" />

        {/* Bottom Line */}
        <div className="text-center">
          <p className="mb-0 text-secondary">
            © {new Date().getFullYear()} School System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
