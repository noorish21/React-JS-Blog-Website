// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { About } from "./About";
// Componentsimport { Contact } from "./Contact";
import { Contact } from "./Contact";
import { Header } from "./Header";
import { Category } from "./catagory";
import { Blog } from "./blog";
import { Details } from "./details"; // Correct import
import { Footer } from "./Footer";
import { Login } from "./login"; // <-- Import Login page

function App() {
  return (
    <Router>
      {/* Header always visible */}
      <Header />

      {/* Routes */}
      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Category />
              <Blog />
            </>
          }
        />

        {/* Details page */}
        <Route path="/details/:id" element={<Details />} />

        {/* Other pages */}
        <Route path="/about" element={<About />} />
        
        <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<div>Account Page</div>} />
        
        <Route path="/login" element={<Login />} /> {/* Login page route */}
      </Routes>
            <Footer />
    </Router>

  );
}

export default App;
