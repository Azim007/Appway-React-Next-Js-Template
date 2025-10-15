import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-section">
        <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/banner-1.png)" }}></div>
        <div className="pattern-bg" style={{ backgroundImage: "url(assets/images/icons/vactor-1.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Profect App For Boost Your Business</h1>
                        <div className="text">The collapse of the online-advertising market in 2001 made marketing on the Internet seem even less compelling.</div>
                        <div className="btn-box"><Link href="/">Get App Now</Link></div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box float-bob-y clearfix">
                        <figure className="image image-1 wow fadeInUp" data-wow-delay="900ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-1.png" alt="Image" width={478} height={753} priority /></figure>
                        <figure className="image image-2 wow fadeInUp" data-wow-delay="1500ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-2.png" alt="Image" width={477} height={753} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
