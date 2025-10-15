import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Feature() {
  return (
    <section className="feature-style-eight">
        <div className="pattern-bg">
            <div className="pattern-1 wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/bg-shap-2.png)" }}></div>
            <div className="pattern-2 wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/bg-shap-3.png)" }}></div>
        </div>
        <div className="container">
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                        <div id="image_block_22">
                            <div className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <Tilt>
                                    <figure className="image clearfix"><Image src="/assets/images/resource/illustration-11.png" alt="Image" width={623} height={614} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_21">
                            <div className="content-box wow fadeInRight" data-wow-delay="500ms" data-wow-duration="1500ms">
                                <div className="icon-box wow zoomIn animated" data-wow-delay="300ms" data-wow-duration="1500ms"><i className="flaticon-user"></i></div>
                                <div className="sec-title"><h2>Register Free</h2></div>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium autem dolorem eaque est eum fugit harum maiores minima nisi nobis, possimus, quas qui quo ratione sequi suscipit vel vero voluptas?</div>
                                <div className="btn-box"><Link href="/payment-processing" className="theme-btn">Sign up free<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_21">
                            <div className="content-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="icon-box wow zoomIn animated" data-wow-delay="600ms" data-wow-duration="1500ms"><i className="flaticon-user-1"></i></div>
                                <div className="sec-title"><h2>Configure Your Sourcing</h2></div>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium autem dolorem eaque est eum fugit harum maiores minima nisi nobis, possimus, quas qui quo ratione sequi suscipit vel vero voluptas?</div>
                                <div className="btn-box"><Link href="/payment-processing" className="theme-btn">See More<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                        <div id="image_block_22">
                            <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <Tilt>
                                    <figure className="image clearfix"><Image src="/assets/images/resource/illustration-12.png" alt="Image" width={615} height={537} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                        <div id="image_block_22">
                            <div className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <Tilt>
                                    <figure className="image clearfix"><Image src="/assets/images/resource/illustration-13.png" alt="Image" width={659} height={615} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_21">
                            <div className="content-box wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <div className="icon-box wow zoomIn" data-wow-delay="600ms" data-wow-duration="1500ms"><i className="flaticon-shield"></i></div>
                                <div className="sec-title"><h2>Start Receiving Payments</h2></div>
                                <div className="text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium autem dolorem eaque est eum fugit harum maiores minima nisi nobis, possimus, quas qui quo ratione sequi suscipit vel vero voluptas?</div>
                                <div className="btn-box"><Link href="/payment-processing" className="theme-btn">Learn  More<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
