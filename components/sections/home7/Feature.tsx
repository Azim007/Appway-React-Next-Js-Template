import Link from "next/link";
import Image from "next/image";

export default function Feature() {
  return (
    <section className="feature-style-seven">
        <div className="pattern-bg1" style={{ backgroundImage: "url(assets/images/icons/shap-10.png)" }}></div>
        <div className="pattern-bg2" style={{ backgroundImage: "url(assets/images/icons/shap-11.png)" }}></div>
        <div className="container">
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <div id="image_block_19">
                            <div className="image-box">
                                <figure className="image clearfix wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-7.png" alt="Image" width={738} height={507} priority /></figure>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div id="content_block_19">
                            <div className="content-box wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms"><i className="far fa-comments"></i></div>
                                <div className="sec-title"><h2>Manage Conversations Leads & Customers at Scale</h2></div>
                                <div className="text">That cheeky bugger down the pub squiffy arse spiffing cup of char on your bike mate, quaint I Jeffrey I don&apos;t want no agro you mug zonked Richard, barney bobby matie boy David a the full monty. Don&apos;t get shirty with me faff about cheesed off cheeky bubble.!</div>
                                <div className="btn-box"><Link href="/email-marketing" className="theme-btn">See More<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div id="content_block_19">
                            <div className="content-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms"><i className="far fa-paper-plane"></i></div>
                                <div className="sec-title"><h2>Send Targeted Messages to the Right people at the Right time.</h2></div>
                                <div className="text">That cheeky bugger down the pub squiffy arse spiffing cup of char on your bike mate, quaint I Jeffrey I don&apos;t want no agro you mug zonked Richard, barney bobby matie boy David a the full monty. Don&apos;t get shirty with me faff about cheesed off cheeky bubble.!</div>
                                <div className="btn-box"><Link href="/email-marketing" className="theme-btn">See More<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <div id="image_block_20">
                            <div className="image-box">
                                <figure className="image clearfix wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/illustration-8.png" alt="Image" width={582} height={613} priority /></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
