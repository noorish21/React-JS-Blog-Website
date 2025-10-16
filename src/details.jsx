// src/details.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { blog } from "./data";

import "./details.css";
import "./Header.css";
import { BsPencilSquare } from "react-icons/bs";
import { AiOutlineDelete } from "react-icons/ai";

export const Details = () => {
  const { id } = useParams();
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    const selectedBlog = blog.find((b) => b.id === parseInt(id));
    if (selectedBlog) setBlogs(selectedBlog);
  }, [id]);

  if (!blogs) return null;

  return (
    <section className="singlePage">
      <div className="container">
        <div className="left">
          <img src={blogs.cover} alt={blogs.title} />
        </div>
        <div className="right">
          <div className="buttons">
            <button className="button">
              <BsPencilSquare />
            </button>
            <button className="button">
              <AiOutlineDelete />
            </button>
          </div>
          <h1>{blogs.title}</h1>
          <p>{blogs.desc}</p>
          <p>Author: Sunil</p>
        </div>
      </div>
    </section>
  );
};
