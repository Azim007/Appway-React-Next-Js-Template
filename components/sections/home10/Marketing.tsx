import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Marketing() {
  return (
    <section className="marketing-benefits">
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                    <div id="content_block_27">
                        <div className="content-box">
                            <div className="sec-title"><h2>Focus on Learning Approach Makting Benefits Higher</h2></div>
                            <div className="text">Our core values both transcend our success and are responsible for it. We are driven, focused, and empowered to produce at a high quality in everything we do, and these core values exemplify how we strive to be our best.</div>
                            <ul className="list-item clearfix">
                                <li>Endless customization options</li>
                                <li>Set your own prices (zero transaction fees)</li>
                                <li>Your business should be as unique</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                    <div id="image_block_26">
                        <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/shap-30.png)" }}></div>
                            <Tilt>
                                <figure className="image"><Image src="/assets/images/resource/illustration-18.png" alt="Image" width={470} height={508} priority /></figure>
                            </Tilt>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
