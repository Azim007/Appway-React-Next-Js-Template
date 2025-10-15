import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-eight">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg-7.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Modern Commerce. Simplified.</h1>
                        <div className="text">The all-in-one monetization platform that maximizes your revenues and makes global digital sales easier.</div>
                        <div className="btn-box">
                            <Link href="/payment-processing" className="btn-one">Sign Up for Free</Link>
                            <Link href="/payment-processing" className="btn-two">Find Out More<i className="fas fa-angle-double-right"></i></Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                    <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <figure className="image-1 clearfix"><Image src="/assets/images/resource/illustration-10.png" alt="Image" width={869} height={662} priority /></figure>
                        <figure className="image-2 float-bob-x"><Image src="/assets/images/resource/men-1.png" alt="Image" width={248} height={369} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
