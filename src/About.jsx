
import React from "react";
import "./about.css";
import aboutImage from "./assets/im1.jpg";
import team1 from "./assets/team1.jpeg";
import team2 from "./assets/team2.jpeg";
import team3 from "./assets/team3.jpg";

export const About = () => {
  return (
    <section className="about-page">
      <div className="container">
        {/* About Header Section */}
        <div className="about-header">
          {/* Left Image */}
          <div className="about-image">
            <img src={aboutImage} alt="About Us" />
          </div>

          {/* Right Content */}
          <div className="about-content">
            <h2>About Our Blog</h2>
            <p>
              Welcome to our blog! We share inspiring stories, practical guides,
              and in-depth insights on various topics ranging from lifestyle,
              creativity, and wellness to technology and innovation.
            </p>
            <p>
              Our mission is simple — to empower readers with meaningful content
              that sparks curiosity, learning, and self-growth. Each article is
              crafted with care by a passionate team of writers, designers, and
              editors.
            </p>
            <p>
              Whether you’re a dreamer, a thinker, or a doer — there’s always
              something new for you to explore here.
            </p>
            <button className="btn-contact">Contact Us</button>
          </div>
        </div>

        {/* Mission & Vision Section */}
        

        {/* Team Section */}
        <div className="team-section">
          <h3>Meet Our Team</h3>
          <div className="team-grid">
            <div className="team-card">
              <img src={team1} alt="Team Member" />
              <h4>Fatima Noor</h4>
              <p>Founder & Content Strategist</p>
            </div>
            <div className="team-card">
              <img src={team2} alt="Team Member" />
              <h4>Ali Rahman</h4>
              <p>Lead Designer</p>
            </div>
            <div className="team-card">
              <img src={team3} alt="Team Member" />
              <h4>Sadia Hasan</h4>
              <p>Writer & Editor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
