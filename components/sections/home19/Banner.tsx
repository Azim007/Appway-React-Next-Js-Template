import Link from "next/link";
import Image from "next/image";

export default function Banner() {

  return (
    <section className="banner-style-19">
        <div className="image-bg" style={{ backgroundImage: "url(assets/images/icons/pattern-35.png)" }}></div>
        <div className="anim-icons">
            <div className="icon icon-1"><Image src="/assets/images/icons/shap-27.png" alt="Image" width={165} height={175} priority /></div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                        <h1>Nonprofits Get Ready For Your Best Year Ever</h1>
                        <div className="text">Raise funds in response to a natural disaster or humanitarian crisis. Make a difference in minutes.</div>
                        <div className="btn-box">
                            <Link href="/home-charity" className="btn-one">Start Fundraising</Link>
                            <Link href="/home-charity" className="btn-two">Our Causes</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                    <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/image-shap-7.png)" }}></div>
                        <figure className="image float-bob-y"><Image src="/assets/images/resource/illustration-37.png" alt="Image" width={165} height={175} priority /></figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
