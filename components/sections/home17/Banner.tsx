import Link from "next/link";
import Image from "next/image";

export default function Banner() {

  return (
    <section className="banner-style-17">
        <div className="image-shap wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/shap-9.png)" }}></div>
        <div className="anim-icons">
            <div className="icon icon-1"></div>
        </div>
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-14.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Get to where you need to be. <span>It&apos;s in your grasp.</span></h1>
                        <div className="mail-box">
                            <form action="/ride-sharing" method="post">
                                <div className="form-group">
                                    <input type="email" name="email" placeholder="Enter Your Email" required />
                                    <button type="submit">Start Today</button>
                                </div>
                            </form>
                        </div>
                        <div className="text">We&apos;ll send you a text with a link to download the app.</div>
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
                <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                    <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <figure className="image clearfix float-bob-y"><Image src="/assets/images/resource/illustration-34.png" alt="Image" width={913} height={763} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
