import { blogPosts } from "@/data/site";

export const metadata = {
  title: "Manage Blog Posts | Dashboard"
};

export default function BlogPostsDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Blog Posts</h1>
        <p>Manage categories, tags, featured posts, and related knowledge hub content.</p>
      </section>
      <section className="dashboardGrid">
        {blogPosts.map((post) => (
          <article className="dashboardCard" key={post.title}>
            <strong>{post.title}</strong>
            <span>{post.category} - {post.tags.join(", ")}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
