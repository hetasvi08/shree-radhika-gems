import { PageHero } from '../components/ui/PageHero';
import { blogPosts } from '../data/mockData';

export const BlogPage = () => (
  <div className="bg-white">
    <PageHero
      eyebrow="Blog System"
      title="SEO-ready gemstone editorial content"
      description="Browse education, buying guides, certificates, and wholesale content designed to rank and convert."
      image="https://images.unsplash.com/photo-1494365958169-9f4e7ae82f42?auto=format&fit=crop&w=1400&q=80"
    />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.title} className="rounded-[1.5rem] border border-border bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-gold-500">{post.category}</div>
            <h2 className="font-display mt-3 text-2xl font-semibold text-ink">{post.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">SEO-friendly article with comments, tags, and rich content structure.</p>
            <div className="mt-4 text-xs uppercase tracking-[0.28em] text-slate-500">{post.readTime}</div>
          </article>
        ))}
      </div>
    </section>
  </div>
);
