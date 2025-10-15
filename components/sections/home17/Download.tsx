import Link from "next/link";
import Image from "next/image";

export default function Download() {

  return (
    <section className="download-apps home-17">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/layer-image-4.png)" }}></div>
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 image-column wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                    <div id="default_image_block">
                        <figure className="image-box js-tilt"><Image src="/assets/images/resource/illustration-36.png" alt="Image" width={512} height={501} priority /></figure>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_16">
                        <div className="content-box wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="sec-title"><h2>Get The App Now!</h2></div>
                            <div className="text">Have you ever heard the expression,<br />“Do not count your chickens before they hatch?”  Maybe an older, wiser individual</div>
                            <div className="download-btn">
                                <Link href="/ride-sharing" className="app-store-btn">
                                    <i className="fab fa-apple"></i>
                                    <span>Download on the</span>
                                    App Store
                                </Link>
                                <Link href="/ride-sharing" className="google-play-btn">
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
