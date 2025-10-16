import React from "react";
import "./contact.css";
import { AiFillMail, AiFillPhone, AiFillHome } from "react-icons/ai";
import { BsFacebook, BsInstagram, BsTwitter, BsLinkedin } from "react-icons/bs";

export const Contact = () => {
  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          We’d love to hear from you! Whether you have a question, suggestion, or just want to say hello —
          feel free to reach out. Our team will get back to you as soon as possible.
        </p>
      </div>

      <div className="contact-container">
        {/* Left Side: Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have any inquiries or ideas to share? Contact us via email or drop by our office — we’re always happy
            to connect with our readers and collaborators.
          </p>

          <div className="info-item">
            <AiFillMail className="icon" />
            <div>
              <h4>Email</h4>
              <p>contact@myblog.com</p>
            </div>
          </div>

          <div className="info-item">
            <AiFillPhone className="icon" />
            <div>
              <h4>Phone</h4>
              <p>+880 1777-123456</p>
            </div>
          </div>

          <div className="info-item">
            <AiFillHome className="icon" />
            <div>
              <h4>Address</h4>
              <p>Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="social-links">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <BsFacebook className="social" />
              <BsInstagram className="social" />
              <BsTwitter className="social" />
              <BsLinkedin className="social" />
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form">
          <h2>Send a Message</h2>
          <form>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Subject" />
            </div>
            <div className="form-group">
              <textarea rows="5" placeholder="Your Message"></textarea>
            </div>
            <button type="submit" className="btn-send">Send Message</button>
          </form>
        </div>
      </div>


     
    </section>
  );
};
