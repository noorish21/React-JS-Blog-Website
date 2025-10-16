import React, { useEffect } from "react";
import logo from "./assets/logo.jpg"; // logo inside src/assets
import "./Header.css";
import { User } from "./User";
import { nav } from "./data";
import { Link } from "react-router-dom";

export const Header = () => {
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector(".header");
      header.classList.toggle("active", window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="scontainer">
        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        {/* Navigation */}
        <nav>
          <ul>
            {nav.map((link) => (
              <li key={link.id}>
                <Link to={link.url}>{link.text}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="account">
          <User />
        </div>
      </div>
    </header>
  );
};
