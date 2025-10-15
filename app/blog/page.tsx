
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";

export default function Blog_Page() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Latest News">
      <section className="sidebar-page-container">
        <div className="container">
          <div className="row">
            {/* Blog Content */}
            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
              <div className="blog-content">
                
                {/* Single Blog Item */}
                {[1,2,3,4].map((item) => (
                  <div key={item} className="single-blog-content">
                    <div className="inner-box">
                      <figure className="image-box">
                        <Link href="/blog-single">
                          <Image
                            src={`/assets/images/resource/blog-${item}.jpg`}
                            alt={`Blog ${item}`}
                            width={770}
                            height={450}
                            style={{ width: "100%", height: "auto" }}
                          />
                        </Link>
                      </figure>
                      <div className="lower-content">
                        <div className="upper-box">
                          <div className="post-date">
                            <i className="fas fa-calendar-alt"></i> January {12 - item}, 2019
                          </div>
                          <h3>
                            <Link href="/blog-single">
                              {item === 1 && "Design your apps in your own way Business Strategies"}
                              {item === 2 && "We support our user every time and upgrade our app."}
                              {item === 3 && "We developed the app for our customer to use it easily."}
                              {item === 4 && "Top aide possible contender forced to resign over creepy."}
                            </Link>
                          </h3>
                          <div className="text">
                            Eveniet in vulputate velit esse molestie consequat, dolore eu feugiat nulla facilisis at seds eros sed et accumsan et iusto odio dignissim. Temporibus autem quibusdam et aut officiis.
                          </div>
                        </div>
                        <div className="lower-box clearfix">
                          <div className="left-content pull-left">
                            <figure className="admin-image">
                              <Image
                                src="/assets/images/resource/admin-1.png"
                                alt="Admin"
                                width={50}
                                height={50}
                              />
                            </figure>
                            <span className="admin-name">by Jhon Kenedy</span>
                          </div>
                          <ul className="right-content pull-right">
                            <li>
                              <Link href="/blog-single">{10 * item} &nbsp;<i className="far fa-comments"></i></Link>
                            </li>
                            <li className="share">
                              <Link href="/blog-single"><i className="fas fa-share-alt"></i></Link>
                              <ul className="social-links">
                                <li><Link href="/blog-single"><i className="fab fa-facebook-f"></i></Link></li>
                                <li><Link href="/blog-single"><i className="fab fa-twitter"></i></Link></li>
                                <li><Link href="/blog-single"><i className="fab fa-vimeo-v"></i></Link></li>
                                <li><Link href="/blog-single"><i className="fab fa-linkedin-in"></i></Link></li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Pagination */}
                <div className="pagination-wrapper centred">
                  <ul className="pagination">
                    <li><Link href="/blog-single"><i className="fas fa-angle-left"></i></Link></li>
                    {[1,2,3,4,5].map((p) => (
                      <li key={p}><Link href="/blog-single" className={p === 3 ? "active" : ""}>{p}</Link></li>
                    ))}
                    <li><Link href="/blog-single"><i className="fas fa-angle-right"></i></Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
              <div className="sidebar">
                {/* Search */}
                <div className="sidebar-search sidebar-widget">
                  <div className="search-form">
                    <form action="/blog-single" method="post">
                      <div className="form-group">
                        <input type="search" name="search-field" placeholder="Search Now" required />
                        <button type="submit"><i className="fas fa-search"></i></button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Categories */}
                <div className="sidebar-categories sidebar-widget">
                  <h3 className="sidebar-title">Categories</h3>
                  <div className="widget-content">
                    <ul>
                      <li><Link href="/blog-single">Web Design <span>(09)</span></Link></li>
                      <li><Link href="/blog-single">Graphics <span>(13)</span></Link></li>
                      <li><Link href="/blog-single">Web Development <span>(05)</span></Link></li>
                      <li><Link href="/blog-single">IOS/Android Development <span>(19)</span></Link></li>
                      <li><Link href="/blog-single">Others <span>(12)</span></Link></li>
                    </ul>
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="sidebar-post sidebar-widget">
                  <h3 className="sidebar-title">Recent News</h3>
                  <div className="widget-content">
                    <div className="post">
                        <figure className="image">
                          <Image src="/assets/images/resource/post-1.jpg" alt="Image" width={80} height={80} priority />
                        </figure>
                        <h5><Link href="/blog-single">Best website traffice Booster with great tools.</Link></h5>
                        <span className="post-date">12 May, 2016</span>
                      </div>
                      <div className="post">
                        <figure className="image">
                          <Image src="/assets/images/resource/post-2.jpg" alt="Image" width={80} height={80} priority />
                        </figure>
                        <h5><Link href="/blog-single">Google take latest step & Catch the black SEO</Link></h5>
                        <span className="post-date">11 May, 2016</span>
                      </div>
                      <div className="post">
                        <figure className="image">
                          <Image src="/assets/images/resource/post-3.jpg" alt="Image" width={80} height={80} priority />
                        </figure>
                        <h5><Link href="/blog-single">How to become a best sale marketer in a year!</Link></h5>
                        <span className="post-date">10 May, 2016</span>
                      </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="sidebar-tags sidebar-widget">
                  <h3 className="sidebar-title">Popular Tags</h3>
                  <div className="widget-content">
                    <ul className="tag-list clearfix">
                      {["SEO Digital","Animation","Ideas","Design","Development"].map((tag, i) => (
                        <li key={i}><Link href="/blog-single">{tag}</Link></li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Instagram */}
                <div className="sidebar-instagram sidebar-widget">
                  <h3 className="sidebar-title">Instagram</h3>
                  <div className="widget-content">
                    <div className="image-list clearfix">
                      {[1,2,3,4,5,6].map((img) => (
                        <figure key={img} className="image">
                          <Image
                            src={`/assets/images/resource/instagram-${img}.jpg`}
                            alt={`Instagram ${img}`}
                            width={100}
                            height={100}
                          />
                        </figure>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
      <Clients />
    </Layout>
  );
}
