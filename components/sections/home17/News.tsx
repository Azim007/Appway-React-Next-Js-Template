import Link from "next/link";
import Image from "next/image";

export default function News() {

  return (
    <section className="news-style-two">
        <div className="container">
            <div className="sec-title center"><h2>News & Events</h2></div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-12 news-block">
                        <div className="news-block-two wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box"><Link href="/blog-single"><Image src="/assets/images/resource/news-7.jpg" alt="Image" width={500} height={320} priority /></Link></figure>
                                <div className="lower-content">
                                    <div className="post-date"><i className="fas fa-calendar-alt"></i>January 11, 2019</div>
                                    <h3><Link href="/blog-single">Built for drivers, with drivers on your place.</Link></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 news-block">
                        <div className="news-block-two wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box"><Link href="/blog-single"><Image src="/assets/images/resource/news-8.jpg" alt="Image" width={500} height={320} priority /></Link></figure>
                                <div className="lower-content">
                                    <div className="post-date"><i className="fas fa-calendar-alt"></i>January 10, 2019</div>
                                    <h3><Link href="/blog-single">We Provied Greate service for our customer</Link></h3>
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
