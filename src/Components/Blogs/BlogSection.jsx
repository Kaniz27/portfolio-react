import React, { useState, useEffect } from "react";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <section className="px-4 sm:px-6 md:px-12 py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-gray-900 p-6 rounded-2xl shadow-xl flex flex-col items-center text-center border-2 border-yellow-400 hover:scale-105 transition-transform duration-300"
          >
            <div className="text-5xl mb-4">{blog.icon}</div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-2 text-yellow-400">
              {blog.title}
            </h3>
            <p className="text-gray-400 text-sm mb-4">{blog.date}</p>
            <p className="text-gray-300 mb-6">{blog.description}</p>
            <a
              href={blog.link}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-500 transition"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
