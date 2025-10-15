
import Link from "next/link";
import Image from "next/image";

export default function News() {
  return (
    <section className="news-section home-10">
      <div className="container">
        <div className="sec-title center">
          <h2>News & Events</h2>
          <p>
            Trusted by more than 9,000 businesses in 140 countries.
            <br />
            all of our resources are free
          </p>
        </div>

        <div className="row">
          {/* News 1 */}
          <div className="col-lg-4 col-md-6 col-sm-12 news-column">
            <div
              className="news-block-one wow flipInY animated"
              data-wow-delay="00ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <figure className="image-box">
                  <Link href="/blog-single">
                    <Image
                      src="/assets/images/resource/news-4.jpg"
                      alt="News 1"
                      width={370}
                      height={270}
                    />
                  </Link>
                </figure>
                <div className="lower-content">
                  <div className="post-date">
                    <i className="fas fa-calendar-alt"></i> January 11, 2019
                  </div>
                  <h3>
                    <Link href="/blog-single">
                      Design your apps in your own way Business Strategies
                    </Link>
                  </h3>
                  <div className="link-btn">
                    <Link href="/blog-single">Read More</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* News 2 */}
          <div className="col-lg-4 col-md-6 col-sm-12 news-column">
            <div
              className="news-block-one wow flipInY animated"
              data-wow-delay="300ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <figure className="image-box">
                  <Link href="/blog-single">
                    <Image
                      src="/assets/images/resource/news-5.jpg"
                      alt="News 2"
                      width={370}
                      height={270}
                    />
                  </Link>
                </figure>
                <div className="lower-content">
                  <div className="post-date">
                    <i className="fas fa-calendar-alt"></i> January 10, 2019
                  </div>
                  <h3>
                    <Link href="/blog-single">
                      We support our user every time and upgrade our app.
                    </Link>
                  </h3>
                  <div className="link-btn">
                    <Link href="/blog-single">Read More</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* News 3 */}
          <div className="col-lg-4 col-md-6 col-sm-12 news-column">
            <div
              className="news-block-one wow flipInY animated"
              data-wow-delay="600ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <figure className="image-box">
                  <Link href="/blog-single">
                    <Image
                      src="/assets/images/resource/news-6.jpg"
                      alt="News 3"
                      width={370}
                      height={270}
                    />
                  </Link>
                </figure>
                <div className="lower-content">
                  <div className="post-date">
                    <i className="fas fa-calendar-alt"></i> January 09, 2019
                  </div>
                  <h3>
                    <Link href="/blog-single">
                      We developed the app for our customer to make it easy to
                      use.
                    </Link>
                  </h3>
                  <div className="link-btn">
                    <Link href="/blog-single">Read More</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
