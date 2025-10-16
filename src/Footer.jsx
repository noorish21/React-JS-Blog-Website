import React from "react";
import { AiFillTwitterCircle, AiFillLinkedin } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import "./footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid container">
        {/* About Section */}
        <div className="footer-item">
          <h3>About</h3>
          <p>
            Blogy’s Blog shares insightful articles on lifestyle, tech, fashion, and more.
            Stay updated with our latest posts and tips!
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-item">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-item">
          <h3>Contact</h3>
          <p>Email: noor@gmail.com</p>
          <p>Phone: +880 123 456 789</p>
          <p>Address: Dhaka, Bangladesh</p>
        </div>

        {/* Social Media + Subscribe */}
        <div className="footer-item">
          <h3>Follow Us</h3>
          <div className="social">
            <a href="#" aria-label="Facebook"><BsFacebook className="icon" /></a>
            <a href="#" aria-label="Instagram"><RiInstagramFill className="icon" /></a>
            <a href="#" aria-label="Twitter"><AiFillTwitterCircle className="icon" /></a>
            <a href="#" aria-label="LinkedIn"><AiFillLinkedin className="icon" /></a>
          </div>

          {/* Subscribe Section */}
          <div className="subscribe">
            <h4>Subscribe Us</h4>
            <form onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="subscribe-input"
              />
              <button type="submit" className="subscribe-btn">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Blogy Blog — Designed & Developed by Fatima Noor</p>
      </div>
    </footer>
  );
};
