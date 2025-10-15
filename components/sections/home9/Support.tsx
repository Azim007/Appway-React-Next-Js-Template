import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Support() {
  return (
    <section className="support-section">
        <div className="container">
            <div className="sec-title center">
                <h5>POWER YOUR STRATEGIES</h5>
                <h2>The appway is a support your<br />business agency</h2>
            </div>
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                        <div id="content_block_24">
                            <div className="content-box wow fadeInLeft" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <h2>first we efficiency to unlock more opportunities</h2>
                                <div className="text">appway provides IT and security with complete control over your user&apos;s interactions. By using granular policies, Better Cloud only targets the specific events that are a security threat rather than applying blanket rules to every situation - creating a secure and frictionless environment for your users</div>
                                <div className="btn-box"><Link href="/startup" className="theme-btn">Read More<i className="fas fa-arrow-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 offset-lg-1 image-column">
                        <div id="image_block_23">
                            <Tilt className="image-box">
                                <figure className="image wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/support-1.png" alt="Image" width={165} height={175} priority /></figure>
                            </Tilt>
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-box">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                        <div id="image_block_23">
                            <Tilt className="image-box">
                                <figure className="image clearfix wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/support-2.png" alt="Image" width={165} height={175} priority /></figure>
                            </Tilt>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                        <div id="content_block_24">
                            <div className="content-box wow fadeInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                                <h2>instant data to keep everyone in the know</h2>
                                <div className="text">appway provides IT and security with complete control over your user&apos;s interactions. By using granular policies, Better Cloud only targets the specific events that are a security threat rather than applying blanket rules to every situation - creating a secure and frictionless environment for your users</div>
                                <div className="btn-box"><Link href="/startup" className="theme-btn">Read More<i className="fas fa-arrow-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
