import React from "react";
import { Link } from "react-router-dom";
import "../../css/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "Cookie Policy", path: "/cookies" },
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-grid">

          <div className="footer-section">
            <h2 className="footer-logo">
              <span className="gold">POLICY</span>
              <span className="blue">PRO</span>
            </h2>

            <p className="footer-description">
              Providing comprehensive and reliable vehicle insurance
              solutions that protect what matters most to you.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>

            <ul className="footer-list">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Legal</h4>

            <ul className="footer-list">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact Us</h4>

            <div className="contact-info">
              <p>📞 +91 9876543210</p>
              <p>✉️ support@policypro.com</p>
              <p>📍 Chennai, Tamil Nadu, India</p>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {currentYear} PolicyPro. All Rights Reserved.</p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;