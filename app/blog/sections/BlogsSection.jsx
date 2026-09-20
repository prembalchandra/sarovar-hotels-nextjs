import Link from "next/link";
import { blogs } from "@/data/blogData";

export default function BlogsSection() {
  return (
    <section className="blogs-section">
      <div className="srcn-container">
        <div className="destinations-head">
          <span className="destinations-kicker">Featured Story</span>
          <h2 className="destinations-title">Highlight Story</h2>
          <p className="destinations-text">Explore stories that inspire your next adventure.</p>
        </div>

        <div className="blogs-grid" id="blogsGrid">
          {blogs.map((blog) => (
            <Link
              href={`/blog/${blog.slug}`}
              className="blog-card blog-card-link"
              key={blog.slug}
            >
              <div className="blog-card-img">
                <img src={blog.image} alt={blog.title} />
              </div>
              <div className="blog-card-body">
                <h3 className="blog-name">{blog.title}</h3>
                <p className="blog-sub">{blog.excerpt}</p>
                <div className="blog-actions">
                  <span className="common-btn-area">
                    MORE INFO
                    <span className="arrow-btn">
                      <i className="fa fa-arrow-up" />
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="blog-pagination" id="blogPagination">
          <button className="pagination-btn prev-btn" data-page="prev" type="button">
            <i className="fa fa-angle-left" />
          </button>
          <div className="pagination-numbers" id="paginationNumbers" />
          <button className="pagination-btn next-btn" data-page="next" type="button">
            <i className="fa fa-angle-right" />
          </button>
        </div>
      </div>
    </section>
  );
}
