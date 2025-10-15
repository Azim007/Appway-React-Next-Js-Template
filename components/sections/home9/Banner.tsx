import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-eight banner-style-nine">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-8.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>We delivering tools for you need to succeed</h1>
                        <div className="text">Why I say old chap that is spiffing off his nut arse pear shaped plastered Jeffrey bodge barney some dodgy.!!</div>
                        <div className="btn-box">
                            <Link href="/startup" className="btn-one">Try Now Free</Link>
                            <Link href="/startup" className="btn-two">Find Out More<i className="fas fa-angle-double-right"></i></Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div className="image-box">
                        <figure className="image clearfix wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/laptop-3.png" alt="Image" width={812} height={483} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
