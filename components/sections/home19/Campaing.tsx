import Link from "next/link";
import Image from "next/image";

export default function Campaing() {

  return (
    <section className="campaing-section">
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div id="content_block_50">
                        <div className="content-box">
                            <h5>Re-engage past donors.</h5>
                            <h2>Campaing Monitor enables us to communicate</h2>
                            <div className="text">Rekindle relationships with lapsed donors. Remind them of your mission and the importance. The Asthma Foundation reaches out to past donors and inviting them to contribute again.</div>
                            <ul className="list-item clearfix">
                                <li>Let them drink pure</li>
                                <li>Ensure them medicare</li>
                                <li>create opportunity of education</li>
                            </ul>
                            <div className="btn-box"><Link href="/home-charity" className="theme-btn">Learn More<i className="fas fa-angle-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                    <div id="image_block_45">
                        <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-39.png" alt="Image" width={654} height={543} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
