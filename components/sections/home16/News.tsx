
import Image from "next/image";
import Link from "next/link";

export default function News() {
  const newsItems = [
    {
      id: 1,
      image: "/assets/images/resource/news-4.jpg",
      date: "January 11, 2019",
      title: "Design your apps in your own way Business Strategies",
      link: "/blog-single",
    },
    {
      id: 2,
      image: "/assets/images/resource/news-5.jpg",
      date: "January 10, 2019",
      title: "We support our users every time and upgrade our app.",
      link: "/blog-single",
    },
    {
      id: 3,
      image: "/assets/images/resource/news-6.jpg",
      date: "January 09, 2019",
      title: "We developed the app for our customers to make it easy to use.",
      link: "/blog-single",
    },
  ];

  return (
    <section className="news-section home-16">
      {/* Pattern Background */}
      <div className="pattern-bg">
        <div
          className="pattern-1 wow slideInLeft"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
          style={{
            backgroundImage: "url(/assets/images/icons/pattern-31.png)",
          }}
        ></div>
        <div
          className="pattern-2 wow slideInRight"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
          style={{
            backgroundImage: "url(/assets/images/icons/pattern-32.png)",
          }}
        ></div>
      </div>

      <div className="container">
        <div className="sec-title center">
          <h2>News & Events</h2>
        </div>

        <div className="row">
          {newsItems.map((item, index) => (
            <div
              key={item.id}
              className="col-lg-4 col-md-6 col-sm-12 news-column"
            >
              <div
                className="news-block-one wow flipInY"
                data-wow-delay={`${index * 300}ms`}
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <figure className="image-box">
                    <Link href={item.link}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={370}
                        height={270}
                      />
                    </Link>
                  </figure>

                  <div className="lower-content">
                    <div className="post-date">
                      <i className="fas fa-calendar-alt"></i> {item.date}
                    </div>
                    <h3>
                      <Link href={item.link}>{item.title}</Link>
                    </h3>
                    <div className="link-btn">
                      <Link href={item.link}>Read More</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
