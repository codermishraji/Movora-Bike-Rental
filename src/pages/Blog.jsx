import React, { useState } from "react";
import newsbike2 from "../assets/bike2.jpg";
import blogData from "../../Blog.json";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts =
    blogData?.filter((post) =>
      post.name.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const categories = [...new Set(blogData.map((post) => post.category))];
  const tags = ["Airport", "Car", "Limousine", "Rental", "Service"];
  const recentPosts = blogData.slice(0, 3);

  return (
    <>
      {/* Banner */}
      <div className="font-sans bg-[#121212] text-white">
        <div
          className="h-[800px] w-full"
          style={{
            backgroundImage: `url(${newsbike2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="flex justify-center items-center py-[370px]">
            <div className="text-center z-10">
              <h1 className="text-[#f5b754] text-lg">Blog & News</h1>
              <h1 className="text-5xl font-semibold font-bricolage text-[#f5b754]">
                <span className="text-white">Latest</span> News
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div className="bg-zinc-900 text-white min-h-screen sm:px-6 md:px-[12%] xl:px-[12%] py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Main Blog Post */}
          <div className="lg:col-span-3">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="mb-10 bg-zinc-800 rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={post.image}
                  alt={post.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-gray-400">
                    {post.category} • {post.date}
                  </p>
                  <h2 className="text-2xl font-bold mt-2">{post.name}</h2>
                  <p className="text-sm text-gray-400 mt-2">by {post.author}</p>
                  <button className="mt-4 px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition">
                    Read more
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-8 sticky top-0 h-[10px]">
            {/* Search */}
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Search</h3>
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 rounded bg-zinc-700 text-white"
              />
            </div>

            {/* Recent Post */}
            <div className="bg-zinc-800 p-4 rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Recent Posts</h3>
              {recentPosts.map((post) => (
                <div key={post.id} className="flex items-center mb-4">
                  <img src={post.image} alt={post.name} className="w-14 h-14 object-cover rounded mr-3" />
                  <p className="text-sm">{post.name}</p>
                  </div>
              ))}
              </div>

            {/* Categories */}
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Categories</h3>
              <ul>
                {categories.map((cat, i) => (
                  <li key={i} className="text-gray-400 hover:text-yellow-500">
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="bg-zinc-800 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-zinc-700 px-3 py-1 rounded-full text-sm hover:bg-yellow-500 hover:text-black cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
