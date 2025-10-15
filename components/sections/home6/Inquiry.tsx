
import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Inquiry() {
  return (
    <section className="project-inquiry">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-7.png)" }}></div>
        <div className="container">
            <div className="image-inner">
                <div className="image-box clearfix">
                    <figure className="image image-1 wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-21.jpg" alt="Image" width={870} height={630} priority /></figure>
                    <figure className="image image-2 wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-11.png" alt="Image" width={395} height={645} priority /></figure>
                </div>
            </div>
            <div className="content-inner">
                <div className="row">
                    <div className="col-lg-4 col-md-12 col-sm-12 content-column">
                        <div className="content-box">
                            <div className="top-content">
                                <div className="sec-title"><h2>Project Inquiry</h2></div>
                                <div className="text">Cumque adipisci anim quisque provident posuere blandit accumsan delectus quam quos interdum sociosqu.</div>
                                <div className="btn-box"><Link href="/hr-management" className="theme-btn">See More<i className="fas fa-angle-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <Tilt className="single-item">
                                    <div className="inner-box">
                                        <div className="icon-box"><i className="flaticon-hiring"></i></div>
                                        <h3><Link href="/hr-management">Hiring</Link></h3>
                                        <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate id augue commodo scelerisque.</div>
                                    </div>
                                </Tilt>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-12 col-sm-12 inner-column">
                        <div className="inner-content">
                            <div className="row">
                                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                    <Tilt className="single-item">
                                        <div className="inner-box">
                                            <div className="icon-box"><i className="flaticon-analysis"></i></div>
                                            <h3><Link href="/hr-management">Analysis</Link></h3>
                                            <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate id augue commodo scelerisque.</div>
                                        </div>
                                    </Tilt>
                                    <Tilt className="single-item">
                                        <div className="inner-box">
                                            <div className="icon-box"><i className="flaticon-onboarding"></i></div>
                                            <h3><Link href="/hr-management">Onboarding</Link></h3>
                                            <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate id augue commodo scelerisque.</div>
                                        </div>
                                    </Tilt>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                    <Tilt className="single-item">
                                        <div className="inner-box">
                                            <div className="icon-box"><i className="flaticon-document"></i></div>
                                            <h3><Link href="/hr-management">Compensation</Link></h3>
                                            <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate id augue commodo scelerisque.</div>
                                        </div>
                                    </Tilt>
                                    <Tilt className="single-item">
                                        <div className="inner-box">
                                            <div className="icon-box"><i className="flaticon-museum"></i></div>
                                            <h3><Link href="/hr-management">Culture</Link></h3>
                                            <div className="text">Pellentesque at libero sed tellus fringilla volutpat. Nullam vulputate id augue commodo scelerisque.</div>
                                        </div>
                                    </Tilt>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
