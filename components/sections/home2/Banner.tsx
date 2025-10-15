import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-two">
        <div className="anim-icons">
            <div className="icon icon-1"></div>
            <div className="icon icon-2"></div>
            <div className="icon icon-3"></div>
        </div>
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/banner-bg.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-7 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h3>E-Commerce Solution</h3>
                        <h1>Give yourself the best chance of success with Appway</h1>
                        <div className="text">Appway is designed with your customers in mind. Provide email and live chat with a personal touch, and deliver help content right where your customers need it, all in one place, all for one low price.</div>
                        <div className="btn-box"><Link href="/e-commerce" className="theme-btn-two">Get Start</Link></div>
                    </div>
                </div>
                <div className="col-lg-5 col-md-12 col-sm-12 image-column">
                    <div className="image-box">
                        <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/shap-4.png)" }}></div>
                        <figure className="image image-1 float-bob-x"><Image src="/assets/images/resource/cradit-card.png" alt="Card Image" width={306} height={413} priority /></figure>
                        <figure className="image image-2 float-bob-y"><Image src="/assets/images/resource/shop-bag.png" alt="Bag Image" width={141} height={192} priority /></figure>
                        <figure className="image image-3"><Image src="/assets/images/resource/phone-12.png" alt="Phone Image" width={437} height={836} priority /></figure>
                        <figure className="image image-4 float-bob-y"><Image src="/assets/images/resource/doller-card.png" alt="Doller Image" width={214} height={396} priority /></figure>
                        <figure className="image image-5"><Image src="/assets/images/resource/check-image.png" alt="Check Image" width={72} height={69} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
