import Image from "next/image";
import Link from "next/link";

export default function Feature_Three() {
  return (
    <section className="feature-style-three">
        <div className="container">
            <div className="inner-container">
                <div className="inner-box">
                    <div className="row">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_02">
                                <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <div className="sec-title"><h2>Mobile Applications Redefined</h2></div>
                                    <div className="text">
                                        <p>On the other hand we denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                                    </div>
                                    <div className="btn-box"><Link href="/" className="theme-btn">Learn More<i className="fas fa-angle-right"></i></Link></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div id="iamge_block_02">
                                <div className="image-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/image-shap-1.png)" }}></div>
                                    <figure className="image image-1 wow slideInRight" data-wow-delay="300ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-1.jpg" alt="Image" width={364} height={638} priority /></figure>
                                    <figure className="image image-2 wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-2.jpg" alt="Image" width={316} height={518} priority /></figure>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inner-box">
                    <div className="row">
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div id="iamge_block_03">
                                <div className="image-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/image-shap-2.png)" }}></div>
                                    <figure className="image image-1 wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-3.jpg" alt="Image" width={295} height={641} priority /></figure>
                                    <figure className="image image-2 wow slideInLeft" data-wow-delay="300ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/dashbord-4.jpg" alt="Image" width={260} height={541} priority /></figure>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div id="content_block_03">
                                <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                                    <div className="sec-title"><h2>Easy access to business information</h2></div>
                                    <div className="text">
                                        <p>On the other hand we denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
                                    </div>
                                    <div className="btn-box"><Link href="/" className="theme-btn">Learn More<i className="fas fa-angle-right"></i></Link></div>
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
