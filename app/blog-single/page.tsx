
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";

export default function Blog_Details() {
  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="News Details">
      <section className="sidebar-page-container">
        <div className="container">
          <div className="row">
            {/* Blog Content */}
            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
              <div className="blog-single-content">
                <div className="post-details">
                    <figure className="image-box"><Image src="/assets/images/resource/blog-3.jpg" alt="Image" width={770} height={450} priority /></figure>
                    <div className="inner-box">
                        <div className="upper-box">
                            <div className="post-date"><i className="fas fa-calendar-alt"></i>January 09, 2019</div>
                            <h3>We developed the app for our customer to easy to use it.</h3>
                            <div className="text">Eveniet in vulputate velit esse molestie consequat, dolore eu feugiat nulla facilisis at seds eros sed et accumsan et iusto odio dignissim. Temporibus autem quibusdam et aut officiis. It contains a series of real Latin words. This ancient dummy text is also incomprehensible, but it imitates the rhythm of most European languages in Latin script.</div>
                            <blockquote>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don&apos;t look even slightly believable.</blockquote>
                            <div className="two-column">
                                <div className="row">
                                    <div className="col-lg-5 col-md-6 col-sm-12 image-column">
                                        <figure className="image-box"><Image src="/assets/images/resource/blog-5.jpg" alt="Image" width={286} height={286} priority /></figure>
                                    </div>
                                    <div className="col-lg-7 col-md-6 col-sm-12 text-column">
                                        <div className="text">
                                            <p>The advantage of its Latin origin and the relative meaninglessness of Lorum Ipsum is that the text does not attract attention to itself or distract the viewer&apos;s attention from the layout. but it imitates the rhythm of most European languages in Latin script.</p>
                                            <p>Lorum Ipsum is that the text does not attract attention to itself or distract the viewer&apos;s layout.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lower-box clearfix">
                            <div className="left-content pull-left">
                                <figure className="admin-image"><Image src="/assets/images/resource/admin-1.png" alt="Image" width={50} height={50} priority /></figure>
                                <span className="admin-name">by Jhon Kenedy</span>
                            </div>
                            <ul className="right-content pull-right">
                                <li><Link href="/blog-single">30 &nbsp;<i className="far fa-comments"></i></Link></li>
                                <li className="share">
                                    <a href="#"><i className="fas fa-share-alt"></i></a>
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
                <div className="author-box">
                    <div className="author-inner">
                        <figure className="author-thumb"><Image src="/assets/images/resource/author.jpg" alt="Image" width={130} height={130} priority /></figure>
                        <div className="inner">
                            <h4>About The Theodore</h4>
                            <div className="text">
                                Dynamically innovate resource and<br />leveling customer service for state of the art customer service.
                            </div>
                            <ul className="social-links clearfix">
                                <li><Link href="/blog-single"><i className="fab fa-facebook-f"></i></Link></li>
                                <li><Link href="/blog-single"><i className="fab fa-google-plus-g"></i></Link></li>
                                <li><Link href="/blog-single"><i className="fab fa-twitter"></i></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="comments-area">
                    <div className="sec-title"><h2>Comments (03)</h2></div>
                    <div className="comment-box">
                        <div className="comment">
                            <figure className="author-thumb"><Image src="/assets/images/resource/comment-1.png" alt="Image" width={75} height={75} priority /></figure>
                            <div className="comment-inner">
                                <div className="comment-info">
                                    <h5 className="name">Rayan Collins</h5>
                                    <span className="date">October 6, 2019</span>
                                </div>
                                <div className="text">It&apos;s no secret that the digital industry is booming. From exciting startups to global brands, companies are reaching out.</div>
                                <div className="replay-btn"><Link href="/blog-single">Reply</Link></div>
                            </div>
                        </div>
                        <div className="comment replay-comment">
                            <figure className="author-thumb"><Image src="/assets/images/resource/comment-2.png" alt="Image" width={75} height={75} priority /></figure>
                            <div className="comment-inner">
                                <div className="comment-info">
                                    <h5 className="name">Liam Irvines</h5>
                                    <span className="date">October 5, 2019</span>
                                </div>
                                <div className="text">It&apos;s no secret that the digital industry is booming. From exciting startups to global brands, companies are reaching out.</div>
                                <div className="replay-btn"><Link href="/blog-single">Reply</Link></div>
                            </div>
                        </div>
                        <div className="comment">
                            <figure className="author-thumb"><Image src="/assets/images/resource/comment-3.png" alt="Image" width={75} height={75} priority /></figure>
                            <div className="comment-inner">
                                <div className="comment-info">
                                    <h5 className="name">Rayan Collins</h5>
                                    <span className="date">October 4, 2019</span>
                                </div>
                                <div className="text">It&apos;s no secret that the digital industry is booming. From exciting startups to global brands, companies are reaching out.</div>
                                <div className="replay-btn"><Link href="/blog-single">Reply</Link></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="comments-form-area">
                    <div className="sec-title"><h2>Leave Reply Comments</h2></div>
                    <form action="/blog-single" method="post" className="comment-form default-form">
                        <div className="row">
                            <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                <textarea name="message" placeholder="Comment"></textarea>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                <input type="text" name="name" placeholder="Name" required />
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                <input type="email" name="email" placeholder="Mail Address" required />
                            </div>
                            <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                <input type="text" name="website" placeholder="Webstie (optional)" />
                            </div>
                            <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                <button type="submit" className="theme-btn-two">Post now</button>
                            </div>
                        </div>
                    </form>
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
