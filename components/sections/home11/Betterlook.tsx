import Image from "next/image";
import Link from "next/link";
export default function Betterlook() {
  return (
    <section className="betterlook-section">
        <div className="pattern-bg1" style={{ backgroundImage: "url(/assets/images/icons/pattern-13.png)" }}></div>
        <div className="pattern-bg2" style={{ backgroundImage: "url(/assets/images/icons/pattern-14.png)" }}></div>
        <div className="anim-icons">
            <div className="icon icon-1"></div>
            <div className="icon icon-2"></div>
        </div>
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_31">
                        <div className="content-box">
                            <div className="sec-title"><h2>Get a Better look</h2></div>
                            <div className="text">Discover the SaaS operations management platform trusted by thousands of IT professionals.</div>
                            <div className="btn-box"><Link href="/cloud-saas" className="theme-btn-two">Request Damo</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column paroller">
                    <div id="image_block_30">
                        <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <figure className="image clearfix"><Image src="/assets/images/resource/laptop-5.png" alt="Image" width={979} height={720} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
