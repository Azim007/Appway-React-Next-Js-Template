import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Rider() {

  return (
    <section className="rider-section">
        <div className="container">
            <div className="sec-title center">
                <h2>Pursue Your Own Path</h2>
                <p>You will have the city at your fingertips<br />with some simple touches!</p>
            </div>
            <div className="inner-content">
                <div className="inner-box">
                    <div className="row align-items-center">
                        <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                            <div id="image_block_39">
                                <Tilt>
                                    <figure className="image-box wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/rider-1.png" alt="Image" width={628} height={602} priority /></figure>
                                </Tilt>
                            </div>
                        </div>
                        <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                            <div id="content_block_42">
                                <div className="content-box wow fadeInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                                    <h2>Rider</h2>
                                    <span>Ride at any time.</span>
                                    <div className="text">
                                        <p>Find Riders around your with Appway now!</p>
                                        <p>All the Riders have been verified by us. Not  random people with car that we don&apos;t know.</p>
                                    </div>
                                    <div className="btn-box clearfix">
                                        <Link href="/ride-sharing" className="theme-btn-two">Learn More</Link>
                                        <Link href="/ride-sharing" className="theme-btn">Sign Up For Ride<i className="fas fa-angle-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inner-box">
                    <div className="row align-items-center">
                        <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                            <div id="content_block_42">
                                <div className="content-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <h2>Driver</h2>
                                    <span>Drive when you want.</span>
                                    <div className="text">
                                        <p>Find Riders around your with Appway now!</p>
                                        <p>All the Riders have been verified by us. Not  random people with car that we don&apos;t know.</p>
                                    </div>
                                    <div className="btn-box clearfix">
                                        <Link href="/ride-sharing" className="theme-btn-two">Learn More</Link>
                                        <Link href="/ride-sharing" className="theme-btn">Sign Up For Ride<i className="fas fa-angle-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                            <div id="image_block_39">
                                <figure className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/rider-2.png" alt="Image" width={567} height={425} priority /></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
