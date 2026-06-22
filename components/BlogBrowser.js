"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { blogCategories, blogPosts } from "@/data/site";

export default function BlogBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const visiblePosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return blogPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !normalized ||
        `${post.title} ${post.category} ${post.tags.join(" ")} ${post.excerpt}`.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="browserSurface">
      <div className="browserFilters">
        <label className="searchField">
          <Search size={18} aria-hidden="true" />
          <input
            aria-label="Search posts"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search posts"
            type="search"
            value={query}
          />
        </label>
        <select
          aria-label="Filter blog category"
          onChange={(event) => setCategory(event.target.value)}
          value={category}
        >
          <option>All</option>
          {blogCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="resourceGrid">
        {visiblePosts.map((post) => (
          <article className="resourceCard" key={post.title}>
            <span>{post.featured ? "Featured" : post.category}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="tagList">
              {post.tags.map((tag) => (
                <small key={tag}>{tag}</small>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
