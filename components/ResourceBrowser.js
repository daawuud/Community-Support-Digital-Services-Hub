"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { resourceCategories, resources } from "@/data/site";

export default function ResourceBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const visibleResources = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory = category === "All" || resource.category === category;
      const matchesQuery =
        !normalized ||
        `${resource.title} ${resource.category} ${resource.description}`.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="browserSurface">
      <div className="browserFilters">
        <label className="searchField">
          <Search size={18} aria-hidden="true" />
          <input
            aria-label="Search resources"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search resources"
            type="search"
            value={query}
          />
        </label>
        <select
          aria-label="Filter resource category"
          onChange={(event) => setCategory(event.target.value)}
          value={category}
        >
          <option>All</option>
          {resourceCategories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="resourceGrid">
        {visibleResources.map((resource) => {
          const Icon = resource.icon;

          return (
            <article className="resourceCard" key={resource.title}>
              <Icon size={24} aria-hidden="true" />
              <span>{resource.category}</span>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <a href={resource.href}>{resource.type}</a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
