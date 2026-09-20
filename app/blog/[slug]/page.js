import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs, getBlogBySlug, getRelatedBlogs } from "@/data/blogData";

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Details",
      description: "Sarovar Hotels blog details.",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
  };
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  const relatedBlogs = getRelatedBlogs(blog.slug);

  return (
    <section className="blogs-section blog-detail-section">
      <div className="srcn-container blog-detail-container">
        <article className="blog-detail-article">
          <div className="destinations-head blog-detail-head">
            <span className="destinations-kicker">Sarovar Stories</span>
            <h1 className="destinations-title blog-detail-title">{blog.title}</h1>
          </div>

          <img className="blog-detail-featured-img" src={blog.image} alt={blog.title} />

          <div className="blog-detail-copy">
            <p>{blog.intro}</p>

            {blog.sections.map((section) => (
              <section className="blog-detail-copy-section" key={section.title}>
                <h2 className="blog-name">{section.title}</h2>
                <p>{section.body}</p>
                <div className="blog-detail-image-grid">
                  {section.images.map((image, index) => (
                    <img src={image} alt={`${section.title} ${index + 1}`} key={image} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        <aside className="blog-related">
          <div className="destinations-head">
            <span className="destinations-kicker">More Stories</span>
            <h2 className="destinations-title">Related Blogs</h2>
          </div>

          <div className="blog-grid blog-related-grid">
            {relatedBlogs.map((related) => (
              <Link href={`/blog/${related.slug}`} className="blog-card blog-card-link" key={related.slug}>
                <div className="blog-card-img">
                  <img src={related.image} alt={related.title} />
                </div>
                <span className="blog-card-body">
                  <h3 className="blog-name">{related.title}</h3>
                  <p className="blog-sub">{related.excerpt}</p>
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
