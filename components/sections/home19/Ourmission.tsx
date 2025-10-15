import Link from "next/link";

export default function Ourmission() {

  return (
    <section className="ourmission-section">
        <div className="container">
            <div className="sec-title center">
                <h2>They Care, Do You?</h2>
                <p>Here is how you can get involved and make a change.<br />Many children and poor people are at high risk of severe malnutrition</p>
            </div>
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-1.png)" }}></div>
                                <i className="flaticon-help"></i>
                            </div>
                            <h3><Link href="/home-charity">Make a Donation</Link></h3>
                            <div className="text">Default text for Box Content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-2.png)" }}></div>
                                <i className="flaticon-charity"></i>
                            </div>
                            <h3><Link href="/home-charity">Become A Volunteer</Link></h3>
                            <div className="text">Default text for Box Content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-3.png)" }}></div>
                                <i className="flaticon-house"></i>
                            </div>
                            <h3><Link href="/home-charity">Shelter for Homeless</Link></h3>
                            <div className="text">Default text for Box Content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                    <div className="single-item wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-4.png)" }}></div>
                                <i className="flaticon-world"></i>
                            </div>
                            <h3><Link href="/home-charity">Make World Happier</Link></h3>
                            <div className="text">Default text for Box Content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
