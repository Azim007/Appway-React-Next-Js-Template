import Link from "next/link";
import Image from "next/image";

export default function Streamline() {
  return (
    <section className="streamline-section">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_33">
                        <div className="content-box">
                            <h2>Streamline your design workflow and unify your team.</h2>
                            <div className="text">From conception to presentation with one online solution.</div>
                            <Link href="/prototype-wireframing">Get Started</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_33">
                        <div className="image-box wow slideInRight" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <figure className="image clearfix"><Image src="/assets/images/resource/illustration-19.png" alt="Image" width={165} height={175} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
