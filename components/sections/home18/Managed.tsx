import Link from "next/link";
import Image from "next/image";
export default function Managed() {

  return (
    <section className="managed-wordpress">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/layer-image-5.png)" }}></div>
        <div className="container">
            <div className="row">
                <div className="col-lg-7 col-md-12 col-sm-12 image-column wow slideInLeft animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                    <div id="image_block_42">
                        <figure className="image-box"><Image src="/assets/images/resource/vactor-image-10.png" alt="Image" width={618} height={509} priority /></figure>
                    </div>
                </div>
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div id="content_block_45">
                        <div className="content-box">
                            <div className="sec-title"><h2>Managed Wordpress Hosting on all plans</h2></div>
                            <div className="text">Spiffing pukka show off show off pick your nose and blow off easy peasy buggered hotpot Harry, pardon me blatant.!</div>
                            <div className="btn-box"><Link href="/web-hosting">Product Docs</Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
