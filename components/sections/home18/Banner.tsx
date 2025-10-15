import Link from "next/link";
import Image from "next/image";

export default function Banner() {

  return (
    <section className="banner-style-18">
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-15.png" alt="Image" width={27} height={27} priority /></div>
            <div className="icon icon-2 float-bob-y"><Image src="/assets/images/icons/anim-icon-16.png" alt="Image" width={11} height={70} priority /></div>
            <div className="icon icon-3 float-bob-y"><Image src="/assets/images/icons/anim-icon-16.png" alt="Image" width={11} height={70} priority /></div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Best Web Hosting For Your Website</h1>
                        <div className="text">Get Best Speed For Your Website. Don&apos;t Loose More Clients.</div>
                        <div className="btn-box"><Link href="/web-hosting">Start Now</Link></div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box js-tilt">
                        <figure className="image"><Image src="/assets/images/resource/vactor-image-9.png" alt="Image" width={570} height={568} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
