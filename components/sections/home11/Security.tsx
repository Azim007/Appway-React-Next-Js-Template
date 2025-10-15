import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";
export default function Security() {
  return (
    <section className="security-invisible">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_28">
                        <div className="content-box wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="sec-title"><h2>Robust security that&apos;s invisible to your users</h2></div>
                            <div className="text">BetterCloud provides IT and security with complete control over your users interactions. By using granular policies, Better Cloud only targets the specific events that are a security threat - rather than applying blanket rules to every situation - creating a secure and frictionless environment for your users.</div>
                            <div className="btn-box"><Link href="/cloud-saas" className="theme-btn-two">Learn More</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_27">
                        <Tilt className="image-box">
                            <figure className="image clearfix wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms"><Image src="/assets/images/resource/laptop-4.png" alt="Image" width={781} height={599} priority /></figure>
                        </Tilt>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
