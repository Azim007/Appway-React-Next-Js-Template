import Image from "next/image";
import Link from "next/link";

export default function Download() {
  return (
    <section className="download-apps">
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-4.png" alt="Image" width={33} height={33} priority /></div>
            <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-5.png" alt="Image" width={45} height={45} priority /></div>
            <div className="icon icon-3"><Image src="/assets/images/icons/anim-icon-4.png" alt="Image" width={33} height={33} priority /></div>
            <div className="icon icon-4 rotate-me"><Image src="/assets/images/icons/anim-icon-6.png" alt="Image" width={40} height={40} priority /></div>
        </div>
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_16">
                        <div className="image-box">
                            <div className="bg-layer  wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(/assets/images/icons/image-shap-6.png)" }}></div>
                            <figure className="image image-1 wow slideInLeft" data-wow-delay="300ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-9.png" alt="Image" width={545} height={730} priority /></figure>
                            <figure className="image image-2 wow slideInLeft" data-wow-delay="600ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-10.png" alt="Image" width={333} height={688} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_16">
                        <div className="content-box wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="sec-title"><h2>Get The App Now!</h2></div>
                            <div className="text">Have you ever heard the expression,<br />&quot;Do not count your chickens before they hatch?&quot;  Maybe an older, wiser individual</div>
                            <div className="download-btn">
                                <Link href="/app-showcase" className="app-store-btn">
                                    <i className="fab fa-apple"></i>
                                    <span>Download on the</span>
                                    App Store
                                </Link>
                                <Link href="/app-showcase" className="google-play-btn">
                                    <i className="fab fa-android"></i>
                                    <span>Get on it</span>
                                    Google Play
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
