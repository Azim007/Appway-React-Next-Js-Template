
import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-five">
        <div className="image-layer" style={{ backgroundImage: "url(/assets/images/icons/banner-bg-4.png)" }}></div>
        <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/icons/pattern-6.png)" }}></div>
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/anim-icon-4.png" alt="Icon" width={33} height={33} priority /></div>
            <div className="icon icon-2 rotate-me"><Image src="/assets/images/icons/anim-icon-6.png" alt="Icon" width={40} height={40} priority /></div>
            <div className="icon icon-3 rotate-me"><Image src="/assets/images/icons/anim-icon-5.png" alt="Icon" width={45} height={45} priority /></div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Modern apps for your Intelligent</h1>
                        <div className="text">Why I say old chap that is spiffing off his nut arse pear shaped plastered Jeffrey bodge barney some dodgy.!!</div>
                        <div className="btn-box"><Link href="/app-showcase" className="theme-btn-two">Get Started<i className="fas fa-angle-double-right"></i></Link></div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                    <div className="image-box clearfix">
                        <div className="icon-box">
                            <div className="icon icon-1"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={73} height={73} priority /></div>
                            <div className="icon icon-2"><Image src="/assets/images/icons/icon-24.png" alt="Icon" width={77} height={68} priority /></div>
                            <div className="icon icon-3"><Image src="/assets/images/icons/icon-25.png" alt="Icon" width={83} height={83} priority /></div>
                            <div className="icon icon-4"><Image src="/assets/images/icons/icon-26.png" alt="Icon" width={61} height={61} priority /></div>
                            <div className="icon icon-5"><Image src="/assets/images/icons/icon-27.png" alt="Icon" width={80} height={68} priority /></div>
                        </div>
                        <figure className="image image-1 wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-7.png" alt="Image" width={526} height={680} priority /></figure>
                        <figure className="image image-2 wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-8.png" alt="Image" width={526} height={681} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
