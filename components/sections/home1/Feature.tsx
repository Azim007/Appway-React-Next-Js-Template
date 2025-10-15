import Link from "next/link";
import Image from "next/image";

export default function Feature() {
  return (
    <section className="feature-section">
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 image-column">
                    <div id="iamge_block_01">
                        <div className="image-box float-bob-y">
                            <figure className="image wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/phone-3.png" alt="Image" width={394} height={814} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 content-column">
                    <div id="content_block_01">
                        <div className="content-box">
                            <div className="sec-title">
                                <h2>Amazing Features</h2>
                                <p>Cumque adipisci anim quisque provident posuere blandit accumsan delectus quam quos interdum sociosqu.</p>
                            </div>
                            <div className="inner-box wow fadeInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
                                <div className="row">
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item">
                                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/resource/case-1.png)" }}></div>
                                            <div className="icon-box"><i className="flaticon-app-1"></i></div>
                                            <h5><Link href="/">Unique Design</Link></h5>
                                            <div className="text">Integer quis mollis lacus maecenas in ornare ex sed scelerisque nec elit nec vehicula duis pretium libero</div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/resource/case-1.png)" }}></div>
                                            <div className="icon-box"><i className="flaticon-target"></i></div>
                                            <h5><Link href="/">Easy And New Project</Link></h5>
                                            <div className="text">Integer quis mollis lacus maecenas in ornare ex sed scelerisque nec elit nec vehicula duis pretium libero</div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1500ms">
                                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/resource/case-1.png)" }}></div>
                                            <div className="icon-box"><i className="flaticon-shipping"></i></div>
                                            <h5><Link href="/">Track Anything</Link></h5>
                                            <div className="text">Integer quis mollis lacus maecenas in ornare ex sed scelerisque nec elit nec vehicula duis pretium libero</div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item wow fadeInUp" data-wow-delay="900ms" data-wow-duration="1500ms">
                                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/resource/case-1.png)" }}></div>
                                            <div className="icon-box"><i className="flaticon-dashboard"></i></div>
                                            <h5><Link href="/">Unlimited Dashboard</Link></h5>
                                            <div className="text">Integer quis mollis lacus maecenas in ornare ex sed scelerisque nec elit nec vehicula duis pretium libero</div>
                                        </div>
                                    </div>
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
