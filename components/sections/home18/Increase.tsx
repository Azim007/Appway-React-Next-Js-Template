import Link from "next/link";
import Image from "next/image";
export default function Increase() {

  return (
    <section className="increase-website">
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_44">
                        <div className="content-box">
                            <h2>Increase Your Website Growth with high Performance servers</h2>
                            <div className="text">For Enhanced performance we use LiteSpeed Web Server, HTTP/2, PHP7. We make your website faster, which will help you to increase search ranking!.</div>
                            <div className="btn-box"><Link href="/web-hosting" className="theme-btn">How it works<i className="fas fa-angle-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_41">
                        <div className="image-box paroller">
                            <figure className="image image-1"><Image src="/assets/images/resource/laptop-6.png" alt="Image" width={921} height={635} priority /></figure>
                            <figure className="image image-2"><Image src="/assets/images/resource/dashbord-23.jpg" alt="Image" width={197} height={214} priority /></figure>
                            <figure className="image image-3"><Image src="/assets/images/resource/dashbord-24.jpg" alt="Image" width={197} height={108} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
