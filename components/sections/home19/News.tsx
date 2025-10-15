import Link from "next/link";
import Image from "next/image";

export default function News() {

  return (
    <section className="news-style-three">
        <div className="container">
            <div className="sec-title center">
                <h2>Blog & News Updates</h2>
                <p>People around the world are raising money for what they are passionate about.<br />Get The Latest PayBear Updates <a href="#">Join us on Community</a></p>
            </div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-12 news-block">
                        <div className="news-block-three wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box"><Link href="/blog-single"><Image src="/assets/images/resource/news-9.jpg" alt="Image" width={540} height={370} priority /></Link></figure>
                                <div className="lower-content">
                                    <h3><Link href="/blog-single">Uganda Embraces South Sudanese Refugees, For Now</Link></h3>
                                    <div className="text">72 million children around the world are not enrolled in school. Concern Worldwide focuses on providing basic education to those…</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 news-block">
                        <div className="news-block-three wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <figure className="image-box"><Link href="/blog-single"><Image src="/assets/images/resource/news-10.jpg" alt="Image" width={540} height={370} priority /></Link></figure>
                                <div className="lower-content">
                                    <h3><Link href="/blog-single">BRITs Week 2019 together with O2 is here</Link></h3>
                                    <div className="text">72 million children around the world are not enrolled in school. Concern Worldwide focuses on providing basic education to those…</div>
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
